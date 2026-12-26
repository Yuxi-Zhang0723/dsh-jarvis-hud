"""No external models, audio devices, installation or internet required."""

import base64
import importlib.util
import io
import json
import os
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("voice_pack", ROOT / "scripts" / "voice_pack.py")
pack = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pack)


class PackTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory(prefix="Jarvis 本机 ")
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        self.private = self.root / "private"
        self.private.mkdir()
        (self.root / "config").mkdir()
        self.catalog = self.root / "config" / "phrases.json"
        self.catalog.write_bytes((ROOT / "config" / "phrases.json").read_bytes())
        self.lines = json.loads(self.catalog.read_text(encoding="utf-8"))
        self.destination = self.private / "demo.jvpack"
        self.config = self.private / "voice.local.json"
        self.cfg = json.loads((ROOT / "config" / "voice.example.json").read_text(encoding="utf-8"))
        self.cfg["modelPath"] = "fixture.onnx"
        self.configuration()
        (self.private / "fixture.onnx").write_bytes(b"not a model")
        self.metadata = self.private / "fixture.onnx.json"
        self.metadata.write_text("{}", encoding="utf-8")
        (self.private / "other.pth").write_bytes(b"not a checkpoint")
        (self.private / "other.json").write_text("{}", encoding="utf-8")
        (self.private / "english.local.json").write_text(json.dumps({
            "engine": "coqui", "modelPath": "other.pth", "configPath": "other.json",
        }), encoding="utf-8")

        def render(_text, wav):
            wav.setparams((1, 2, 22050, 0, "NONE", "unused"))
            wav.writeframes(b"\x00\x00\x01\x00" * 8)

        self.piper = Mock()
        self.piper.load.return_value.synthesize_wav.side_effect = render
        self.coqui = Mock()
        self.coqui.return_value.synthesizer.output_sample_rate = 16000
        self.coqui.return_value.tts.return_value = [-1.5, 0, 0.5, 1.5]
        engines = {
            "piper_tts": SimpleNamespace(PiperVoice=self.piper),
            "TTS": SimpleNamespace(),
            "TTS.api": SimpleNamespace(TTS=self.coqui),
        }
        for change in (patch.object(pack, "ROOT", self.root), patch.dict(sys.modules, engines)):
            change.start()
            self.addCleanup(change.stop)

    def configuration(self, **fields):
        self.config.write_text(json.dumps({**self.cfg, **fields}), encoding="utf-8")

    def invoke(self, *extra, stdin=None):
        args = ["--config", "private/voice.local.json", *extra]
        if stdin is None:
            args += ["--output", "private/demo.jvpack"]
        else:
            args.append("--stdin")
        return pack.run(pack.arguments(args), io.BytesIO(stdin or b""))

    def verify_wave(self, audio, rate):
        n = len(audio)
        self.assertGreater(n, 44)
        self.assertLessEqual(n, 1024 * 1024)
        self.assertLessEqual(n - 44, rate * 16)
        header = struct.unpack("<4sI8sIHHIIHH4sI", audio[:44])
        self.assertEqual(header, (b"RIFF", n - 8, b"WAVEfmt ", 16, 1, 1, rate, rate * 2,
                                  2, 16, b"data", n - 44))

    def test_local_pack_matches_both_clients(self):
        self.invoke("--other-config", "private/english.local.json")
        obj = json.loads(self.destination.read_text(encoding="utf-8"))
        self.assertEqual(set(obj), {"version", "clips"})
        self.assertEqual(obj["version"], 1)
        self.assertEqual(set(obj["clips"]), set(sum(self.lines.values(), [])))
        self.piper.load.assert_called_once_with(str(self.private / "fixture.onnx"),
                                                config_path=str(self.metadata))
        self.coqui.assert_called_once_with(
            model_path=str(self.private / "other.pth"), config_path=str(self.private / "other.json"),
            progress_bar=False,
        )
        for phrase, encoded in obj["clips"].items():
            wav = base64.b64decode(encoded, validate=True)
            if phrase in self.lines["zh-CN"]:
                self.verify_wave(wav, 22050)
            else:
                self.verify_wave(wav, 16000)
                self.assertEqual(struct.unpack("<4h", wav[44:]), (-32768, 0, 16384, 32767))
        if os.name == "posix":
            self.assertFalse(self.destination.stat().st_mode & 0o077)

    def test_legacy_import_and_single_language(self):
        self.configuration(engine="piper")
        with patch.dict(sys.modules, {"piper_tts": None, "piper": SimpleNamespace(PiperVoice=self.piper)}):
            self.invoke("--language", "en-GB")
        clips = json.loads(self.destination.read_text(encoding="utf-8"))["clips"]
        self.assertEqual(set(clips), set(self.lines["en-GB"]))
        self.coqui.assert_not_called()

    def test_stdin_binary_only_and_no_disk_audio(self):
        before = set(self.private.iterdir())
        wav = self.invoke(stdin="我在。\r\n".encode())
        self.verify_wave(wav, 22050)
        self.assertEqual(set(self.private.iterdir()), before)
        self.assertEqual(self.piper.load.return_value.synthesize_wav.call_args.args[0], "我在。")
        for invalid in (b"", b"one\ntwo", b"x"*1025, b"<script>run", b"https://example.invalid/audio"):
            with self.assertRaises(pack.Invalid):
                self.invoke(stdin=invalid)
        self.piper.load.assert_called_once()

    def test_platform_paths_and_bom(self):
        folder = self.private / "本机 模型"
        folder.mkdir()
        model = folder / "voice.onnx"
        model.write_bytes(b"fixture")
        config = folder / "model.json"
        config.write_text("{}", encoding="utf-8-sig")
        local = dict(self.cfg, modelPath=str(model), configPath="本机 模型/model.json")
        self.config.write_text(json.dumps(local, ensure_ascii=False), encoding="utf-8-sig")
        self.invoke()
        self.piper.load.assert_called_once_with(str(model), config_path=str(config))
        for name in ("private/demo.JVPACK", r"\\remote\share\demo.jvpack"):
            with self.assertRaises(pack.Invalid):
                pack.local(name, self.root, {".jvpack"}, private=True, output=True)
        if os.name == "nt":
            for path in ("C:demo.onnx", "NUL.onnx", r"\folder\model.onnx", "space. /demo.onnx"):
                with self.assertRaises(pack.Invalid):
                    pack.local(path, self.root, {".onnx"})

    def test_windows_and_unix_binary_stdio(self):
        # Test a real subprocess, replacing only the synthesizer. The fixture
        # includes a newline and DOS EOF in the PCM stream, plus native noise.
        result = subprocess.run(
            [sys.executable, "-I", "-B", str(Path(__file__).resolve()), "--binary-fixture"],
            input="本地测试。\r\n".encode("utf-8"), capture_output=True, timeout=15, check=True,
        )
        self.assertEqual(result.stderr, b"")
        self.verify_wave(result.stdout, 16000)
        self.assertEqual(result.stdout[44:], bytes([10, 26, 13, 10]))

    def test_no_implicit_fetch_for_pinyin(self):
        self.metadata.write_text('{"phoneme_type":"pinyin"}', encoding="utf-8")
        with self.assertRaises(pack.Invalid):
            self.invoke()
        self.piper.load.assert_not_called()
        directory = self.private / "g2pW"
        directory.mkdir()
        (directory / "g2pw.onnx").write_bytes(b"fixture")
        self.invoke()
        self.assertEqual(self.piper.load.call_args.kwargs["download_dir"], str(self.private))

    def test_no_urls_scripts_speakers_or_external_configs(self):
        for fields in (
            {"apiKey": "fixture"}, {"apiBase": "https://example.invalid"},
            {"speaker": "someone"}, {"voiceId": "user"}, {"speaker_wav": "x.wav"},
            {"modelPath": "https://example.invalid/a.onnx"},
            {"modelPath": "//remote/share/a.onnx"}, {"modelPath": "../x.onnx"},
            {"modelPath": "voice;command.onnx"}, {"engine": "other"}, {"exec": "command"},
            {"engine": "coqui", "modelPath": "other.pth", "configPath": "https://example.invalid"},
        ):
            self.configuration(**fields)
            with self.subTest(fields=fields), self.assertRaises(pack.Invalid):
                self.invoke()
        for path in ("config/phrases.json", "../voice.json", "private/../voice.json"):
            with self.assertRaises(pack.Invalid):
                pack.open_voice(path)
        self.configuration()
        self.metadata.write_text('{"data":{"path":"s3://example.invalid/model"}}', encoding="utf-8")
        with self.assertRaises(pack.Invalid):
            self.invoke()
        self.piper.load.assert_not_called()
        self.coqui.assert_not_called()
        self.assertFalse(self.destination.exists())

    def test_no_overwrite_or_path_escape(self):
        for name in ("public.jvpack", "private/demo.wav", "private/../outside.jvpack"):
            with self.assertRaises(pack.Invalid):
                pack.local(name, self.root, {".jvpack"}, private=True, output=True)
        self.destination.write_bytes(b"preserve")
        with self.assertRaises(pack.Invalid):
            self.invoke()
        self.assertEqual(self.destination.read_bytes(), b"preserve")
        self.piper.load.assert_not_called()

    def test_limits_and_offline_guard(self):
        for rate, pcm in ((7999, b"00"), (48001, b"00"), (16000, b""),
                          (16000, b"0"), (8000, bytes(128002)), (48000, bytes(1048578))):
            with self.assertRaises(pack.Invalid):
                pack.canonical(rate, pcm)
        self.verify_wave(pack.canonical(48000, bytes(48000*16)), 48000)
        for event in ("urllib.Request", "socket.connect", "socket.getaddrinfo", "http.client.connect",
                      "subprocess.Popen", "os.system", "os.exec"):
            with self.assertRaises(PermissionError):
                pack.offline_guard(event, ())
        for limit in (64, 610):
            with patch.object(pack, "MAX_PACK", limit), self.assertRaises(pack.Invalid):
                self.invoke()
        self.assertFalse(self.destination.exists())

    def test_invalid_audio_is_never_published(self):
        self.configuration(engine="coqui", modelPath="other.pth", configPath="other.json")
        self.coqui.return_value.tts.return_value = [float("nan")]
        with self.assertRaises(pack.Invalid):
            self.invoke()
        self.assertFalse(self.destination.exists())


def binary_fixture():
    def render(text):
        if text != "本地测试。":
            raise ValueError("UTF-8 mismatch")
        os.write(1, b"mock backend noise")
        return pack.canonical(16000, bytes([10, 26, 13, 10]))

    with patch.object(pack, "open_voice", return_value=render):
        sys.argv = ["voice_pack.py", "--config", "private/voice.local.json", "--stdin"]
        return pack.main()


if __name__ == "__main__":
    if sys.argv[1:] == ["--binary-fixture"]:
        sys.exit(binary_fixture())
    unittest.main()
