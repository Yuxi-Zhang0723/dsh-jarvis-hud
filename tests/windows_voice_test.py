"""Exercise a real installed Windows offline voice, never a microphone."""
import base64
import importlib.util
import io
import json
from pathlib import Path
import os
import subprocess
import shutil
import tempfile
import struct
import unittest
import wave
from unittest.mock import patch

source = Path(__file__).resolve().parents[1] / "scripts/windows_voice.py"
spec = importlib.util.spec_from_file_location("windows_voice", source)
local = importlib.util.module_from_spec(spec)
spec.loader.exec_module(local)


def run_cli(cmd, payload, limit):
    result = subprocess.run(cmd, input=payload, capture_output=True, check=True, timeout=40)
    if len(result.stdout) > limit:
        raise ValueError()
    return result.stdout


class LocalWindows(unittest.TestCase):
    def test_uses_data_not_command_arguments(self):
        seen = []
        def fake(program, args, maximum, runner):
            seen.append((program, args))
            return b"RIFF" if "speed" in args else base64.b64encode("模拟".encode())
        with patch.object(local, "_run", fake):
            sample = "你好 $env:EXAMPLE '测试' 🛰"
            self.assertEqual(local.synthesize(sample, "zh-CN", .9, None), b"RIFF")
            self.assertEqual(local.recognize(b"demo", "zh-CN", None), "模拟")
        self.assertNotIn(sample, seen[0][0])
        self.assertEqual(seen[0][1]["text"], sample)
        self.assertEqual(seen[1][1]["wav"], "ZGVtbw==")

    @unittest.skipUnless(os.name == "nt", "Windows only")
    def test_real_installed_voice(self):
        # Hosted server images may ship without desktop speech features.
        command = [str(Path(os.environ["SystemRoot"]) / "System32/WindowsPowerShell/v1.0/powershell.exe"),
                   "-NoProfile", "-NonInteractive", "-Command",
                   """$ErrorActionPreference='Stop'
                   Add-Type -AssemblyName System.Speech
                   $s=[System.Speech.Synthesis.SpeechSynthesizer]::new()
                   [Console]::Out.Write((@{voice=@($s.GetInstalledVoices()|Where-Object {$_.Enabled}|ForEach-Object {$_.VoiceInfo.Culture.TwoLetterISOLanguageName}); asr=@([System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers()|ForEach-Object {$_.Culture.TwoLetterISOLanguageName})}|ConvertTo-Json -Compress))"""]
        caps = subprocess.run(command, capture_output=True, timeout=30)
        if caps.returncode:
            self.skipTest("System.Speech not available on this runner")
        features = json.loads(caps.stdout)
        if "en" not in features["voice"]:
            self.skipTest("No offline English voice installed")
        result = local.synthesize("All systems ready.", "en-GB", .95, run_cli)
        with wave.open(io.BytesIO(result)) as audio:
            self.assertEqual(audio.getnchannels(), 1)
            self.assertGreater(audio.getnframes(), 5000)
        print("PASS real Windows speech synthesis to memory")
        if "en" in features["asr"]:
            self.assertIsInstance(local.recognize(result, "en-GB", run_cli), str)
            print("PASS real Windows recognizer accepted synthesized WAV")
        else:
            print("No English dictation engine on runner")

        # Exercise the same isolation, fixed template, path handling and WAV
        # normalization used by start-windows.cmd. No microphone or saved WAV.
        companion = importlib.util.spec_from_file_location("companion", source.with_name("local_voice.py"))
        app = importlib.util.module_from_spec(companion)
        companion.loader.exec_module(app)
        with tempfile.TemporaryDirectory(prefix="HUD 测试 ") as folder:
            app.ROOT = Path(folder).resolve()
            templates = app.ROOT / "config"
            templates.mkdir()
            shutil.copyfile(source.parents[1] / "config/local-voice.windows.json",
                            templates / "local-voice.windows.json")
            settings = app.Settings(app.windows_config())
            self.assertEqual(app.dispatch(settings, "/v1/status", {}),
                             {"asr": "windows", "tts": "windows", "remoteTts": False, "remoteAsr": False})
            data = app.dispatch(settings, "/v1/tts",
                                {"text": "Hello, this is a test of local speech recognition.",
                                 "rate": .95, "language": "en-GB"})
            with wave.open(io.BytesIO(data)) as stream:
                self.assertEqual((stream.getnchannels(), stream.getsampwidth()), (1, 2))
                frames, rate = stream.getnframes(), stream.getframerate()
                self.assertGreater(frames, rate)
                pcm = stream.readframes(frames)
            print("PASS Windows companion isolated synthesis")
            if "en" in features["asr"]:
                # Simple nearest-sample resampling suffices for this format test.
                samples = struct.unpack("<%dh" % frames, pcm)
                clip = b"".join(struct.pack("<h", samples[i * rate // 16000])
                                for i in range(frames * 16000 // rate))
                audio = base64.b64encode(app.canonical(clip, 16000)).decode("ascii")
                answer = app.dispatch(settings, "/v1/asr", {"audio": audio, "language": "en-GB"})
                self.assertIsInstance(answer["text"], str)
                print("PASS Windows companion isolated recognition, nonempty:", bool(answer["text"]))
            self.assertEqual([f.name for f in (app.ROOT / "private").iterdir()], ["local-voice.json"])


if __name__ == "__main__":
    unittest.main()
