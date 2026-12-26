"""Loopback only. Model, device and remote-provider tests use synthetic fixtures."""

import base64
import http.client
import importlib.util
import io
import json
import os
from pathlib import Path
import socket
import sys
import tempfile
import threading
import unittest
from types import SimpleNamespace
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("local_voice", ROOT / "scripts/local_voice.py")
voice = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice)
ORIGIN = "dsh-app://app"
WAVE = voice.canonical(b"\x00\x00\n\x1a" * 32, 16000)
ASR = {"language": "zh-CN", "audio": base64.b64encode(WAVE).decode()}
TTS = {"language": "en-GB", "text": "Local test.", "rate": 1.25}
REMOTE = {"url": "https://speech.example.invalid/v1/audio/transcriptions",
          "model": "test", "apiKey": "synthetic"}
SPEECH = dict(REMOTE, voice="generic", url="https://tts.example.invalid/v1/audio/speech")


class Base(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory(prefix="语音 Test ")
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        self.private = self.root / "private"
        self.private.mkdir()
        self.path = self.private / "local-voice.json"
        for item in (patch.object(voice, "ROOT", self.root), patch.object(voice, "PORT", 0)):
            item.start()
            self.addCleanup(item.stop)

    def load(self, raw, remote=False):
        self.path.write_text(json.dumps(raw), encoding="utf-8-sig")
        return voice.Settings("private/local-voice.json", remote)

    def error(self, status, func, *args):
        with self.assertRaises(voice.Fault) as result:
            func(*args)
        self.assertEqual(result.exception.status, status)


class ProtocolTests(Base):
    def setUp(self):
        super().setUp()
        config = self.load({"origins": [ORIGIN, "https://chatgpt.com", "http://127.0.0.1:3000"]})
        self.server = voice.VoiceServer(config)
        self.host, self.port = self.server.server_address
        thread = threading.Thread(target=self.server.serve_forever, args=(0.01,))
        thread.start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(thread.join)
        self.addCleanup(self.server.shutdown)
        self.headers = {"Authorization": "Bearer " + self.server.token, "Content-Type": "application/json",
                        "Origin": ORIGIN}

    def submit(self, path="/v1/status", body=b"{}", headers=None, method="POST"):
        conn = http.client.HTTPConnection(self.host, self.port, timeout=3)
        try:
            conn.request(method, path, body=body, headers=self.headers if headers is None else headers)
            with conn.getresponse() as response:
                return response.status, response.headers, response.read()
        finally:
            conn.close()

    def test_status_and_no_origin_background(self):
        self.assertEqual(self.host, "127.0.0.1")
        self.assertEqual(len(self.server.token), 43)
        with voice.VoiceServer(self.server.settings) as second:
            self.assertNotEqual(second.token, self.server.token)
        for origin in (ORIGIN, "https://chatgpt.com", "http://127.0.0.1:3000", None):
            headers = self.headers.copy()
            if origin:
                headers["Origin"] = origin
            else:
                del headers["Origin"]
            code, response, body = self.submit(headers=headers)
            self.assertEqual((code, response["Access-Control-Allow-Origin"]), (200, origin))
            self.assertEqual(response["Cache-Control"], "no-store")
            self.assertEqual(json.loads(body), {"asr": None, "tts": None, "remoteAsr": False,
                                                "remoteTts": False})

    def test_reject_unknown_origins_hosts_and_missing_token(self):
        for value in ("null", "", "dsh-app://other", "https://chatgpt.com.evil.invalid"):
            code, head, _ = self.submit(headers=dict(self.headers, Origin=value))
            self.assertEqual(code, 403)
            self.assertIsNone(head["Access-Control-Allow-Origin"])
        for changes, expected in (({"Host": "localhost"}, 403), ({"Authorization": "bad"}, 401),
                                  ({"Content-Type": "text/plain"}, 415), ({"Content-Length": "9000"}, 413)):
            self.assertEqual(self.submit(headers={**self.headers, **changes})[0], expected)
        self.assertEqual(self.submit(headers={})[0], 401)
        self.assertEqual(self.submit("/v1/status?token=no")[0], 404)
        self.assertEqual(self.submit(method="GET")[0], 405)
        for bad in (b"{", b'{"a":1,"a":2}', b'{"rate":NaN}'):
            self.assertEqual(self.submit(body=bad)[0], 400)

    def test_strict_preflight_and_private_network(self):
        preflight = {"Origin": ORIGIN, "Access-Control-Request-Method": "POST",
                     "Access-Control-Request-Headers": "content-type,authorization",
                     "Access-Control-Request-Private-Network": "true"}
        code, head, body = self.submit(headers=preflight, method="OPTIONS")
        self.assertEqual((code, body), (204, b""))
        self.assertEqual(head["Access-Control-Allow-Private-Network"], "true")
        self.assertEqual(head["Access-Control-Allow-Origin"], ORIGIN)
        self.assertIsNone(head["Access-Control-Allow-Credentials"])
        for key, value in (("Origin", "null"), ("Access-Control-Request-Method", "DELETE"),
                           ("Access-Control-Request-Headers", "authorization,unexpected")):
            self.assertEqual(self.submit(headers={**preflight, key: value}, method="OPTIONS")[0], 403)

    def test_duplicate_or_chunked_headers(self):
        for extra in ("Authorization: anything", "Host: other", "Transfer-Encoding: chunked"):
            with socket.create_connection(self.server.server_address, timeout=2) as conn:
                conn.sendall((f"POST /v1/status HTTP/1.1\r\nHost: {self.host}:{self.port}\r\n"
                              f"Authorization: none\r\n{extra}\r\n\r\n").encode("ascii"))
                self.assertTrue(conn.recv(4096).startswith(b"HTTP/1.1 400"))

    def test_audio_and_non_leaking_failure(self):
        with patch.object(voice, "recognize", return_value={"text": "离线"}):
            code, _, data = self.submit("/v1/asr", voice.json_bytes(ASR))
            self.assertEqual((code, json.loads(data)), (200, {"text": "离线"}))
        with patch.object(voice, "synthesize", return_value=WAVE):
            code, head, data = self.submit("/v1/tts", voice.json_bytes(TTS))
            self.assertEqual((code, head["Content-Type"], data), (200, "audio/wav", WAVE))
        for error, expected in ((ValueError("private example"), 502), (TimeoutError(), 504)):
            with patch.object(voice, "synthesize", side_effect=error):
                status, _, data = self.submit("/v1/tts", voice.json_bytes(TTS))
                self.assertEqual(status, expected)
                self.assertNotIn(b"private", data)
        with self.server.slots["tts"]:
            self.assertEqual(self.submit("/v1/tts", voice.json_bytes(TTS))[0], 429)
            self.assertEqual(self.submit()[0], 200)


class EngineTests(Base):
    def test_windows_first_start_preserves_existing_configuration(self):
        config = self.root / "config"
        config.mkdir()
        source = config / "local-voice.windows.json"
        source.write_bytes((ROOT / "config" / source.name).read_bytes())
        with patch.object(voice, "WINDOWS", True):
            self.assertEqual(voice.windows_config(), "private/local-voice.json")
            self.assertEqual(json.loads(self.path.read_bytes()), json.loads(source.read_bytes()))
            self.path.write_bytes(b'{"origins":[]}')
            voice.windows_config()
            self.assertEqual(self.path.read_bytes(), b'{"origins":[]}')
            self.path.unlink()
            source.write_bytes(b'{"origins":["https://example.org"]}')
            with self.assertRaises(ValueError):
                voice.windows_config()
            self.assertFalse(self.path.exists())

    def test_templates_and_config_limits(self):
        sample = json.loads((ROOT / "config/local-voice.example.json").read_text())
        settings = self.load(sample, True)
        self.assertEqual(settings.origins, {ORIGIN})
        self.assertFalse(any(settings.status().values()))
        for invalid in ("*", "null", "http://external.invalid", "https://a.test/",
                        "https://user@a.test", "dsh-app://x", "https://a.test:99999"):
            with self.assertRaises(ValueError):
                self.load({"origins": [invalid]})
        for invalid in ("../settings.json", "settings.json", "private/../settings.json"):
            with self.assertRaises(ValueError):
                voice.Settings(invalid)
        for name in ("https://foo/x.bin", "//example/path/x.bin", "../x.bin"):
            with self.assertRaises(ValueError):
                self.load({"asr": {"engine": "whisper.cpp", "model": name}})

    def test_windows_system_engine_arguments_and_audio(self):
        sample = json.loads((ROOT / "config/local-voice.windows.json").read_text())
        with patch.object(voice, "WINDOWS", True):
            settings = self.load(sample)
        self.assertEqual((settings.status()["asr"], settings.status()["tts"]), ("windows", "windows"))
        with patch.object(voice, "windows_engine", side_effect=["测试", WAVE]) as run:
            self.assertEqual(voice.dispatch(settings, "/v1/asr", ASR)["text"], "测试")
            self.assertEqual(voice.dispatch(settings, "/v1/tts", TTS), WAVE)
            self.assertEqual(run.call_args_list[0].args, ("recognize", WAVE, "zh-CN"))
            self.assertEqual(run.call_args_list[1].args, ("synthesize", TTS["text"], "en-GB", 1.25))
        with patch.object(voice, "WINDOWS", False), self.assertRaises(ValueError):
            self.load(sample)

    def test_canonical_audio_plain_text_and_limits(self):
        settings = self.load({})
        for invalid in ("bad", " ", "!!!", "A" * 200, base64.b64encode(WAVE[:-2]).decode(),
                        base64.b64encode(voice.canonical(b"xx", 22050)).decode()):
            self.error(422, voice.input_audio, invalid)
        self.error(413, voice.input_audio, "A" * 1300000)
        for body in (dict(TTS, text=""), dict(TTS, text="x" * 501), dict(TTS, rate=True),
                     dict(TTS, text="[[phonemes]]"), dict(TTS, rate=2.1), dict(TTS, language="en"),
                     dict(TTS, apiKey="x"), dict(TTS, url="https://example.invalid")):
            self.error(422, voice.dispatch, settings, "/v1/tts", body)
        self.error(502, voice.canonical, bytes(16000 * 91 * 2), 16000)
        self.error(502, voice.normalize_wave, WAVE[:60])
        self.error(503, voice.dispatch, settings, "/v1/asr", ASR)
        self.error(503, voice.dispatch, settings, "/v1/tts", TTS)

    def fixture(self, name, content=b"fixture"):
        path = self.private / name
        path.write_bytes(content)
        path.chmod(0o700)
        return str(path)

    def test_cli_paths_stdin_and_no_audio_files(self):
        suffix = ".exe" if os.name == "nt" else ""
        whisper = self.fixture("whisper-cli" + suffix)
        piper = self.fixture("piper-tts" + suffix)
        cfg = {"asr": {"engine": "whisper.cpp", "executable": whisper,
                       "model": self.fixture("tiny.bin")},
               "tts": {"engine": "piper", "executable": piper,
                       "en-GB": {"model": self.fixture("voice.onnx"),
                                 "config": self.fixture("voice.json", b'{"audio":{"sample_rate":16000}}')}}}
        settings = self.load(cfg)
        before = set(self.private.iterdir())
        with patch.object(voice, "run_cli", side_effect=["测试".encode(), WAVE[44:]]) as run:
            self.assertEqual(voice.dispatch(settings, "/v1/asr", ASR), {"text": "测试"})
            self.assertEqual(voice.dispatch(settings, "/v1/tts", TTS), WAVE)
            (args, payload, _), (other, text, _) = [call.args for call in run.call_args_list]
            self.assertEqual((args[0], args[-1], payload), (whisper, "-", WAVE))
            self.assertEqual(args[args.index("-of") + 1], "unused")
            self.assertEqual((other[0], text), (piper, b"Local test.\n"))
            self.assertIn("0.800000", other)
            self.assertNotIn(TTS["text"], " ".join(other))
        self.assertEqual(set(self.private.iterdir()), before)
        cfg["tts"]["executable"] = self.fixture("other.cmd")
        with self.assertRaises(ValueError):
            self.load(cfg)

    def test_python_asr_isolation(self):
        for name in ("model.bin", "tokenizer.json", "config.json", "model.onnx", "tokens.txt"):
            self.fixture(name)
        for item in ({"engine": "faster-whisper", "model": str(self.private)},
                     {"engine": "sensevoice", "model": "model.onnx", "tokens": "tokens.txt"}):
            settings = self.load({"asr": item, "remoteAsr": REMOTE}, True)
            with patch.object(voice, "run_cli", return_value=b"OK") as run:
                self.assertEqual(voice.dispatch(settings, "/v1/asr", ASR), {"text": "OK"})
                args, payload, _ = run.call_args.args
                self.assertIn("-I", args)
                self.assertNotIn(b"synthetic", payload)
                self.assertTrue(payload.endswith(WAVE[44:]))
        for event in ("urllib.Request", "socket.connect", "socket.getaddrinfo", "subprocess.Popen"):
            with self.assertRaises(PermissionError):
                voice.offline_guard(event, ())

    def test_python_asr_calls_local_cpu_adapters(self):
        numpy = Mock()
        numpy.frombuffer.return_value.astype.return_value = 16384
        faster = Mock()
        faster.WhisperModel.return_value.transcribe.return_value = (
            [SimpleNamespace(text="本"), SimpleNamespace(text="机")], None)
        sherpa = Mock()
        factory = sherpa.OfflineRecognizer.from_sense_voice
        stream = factory.return_value.create_stream.return_value
        stream.result.text = "sample"
        with patch.dict(sys.modules, {"numpy": numpy, "faster_whisper": faster, "sherpa_onnx": sherpa}):
            spec = {"engine": "faster-whisper", "model": "tiny"}
            self.assertEqual(voice.recognize_python(spec, "zh", WAVE[44:]), "本机")
            self.assertTrue(faster.WhisperModel.call_args.kwargs["local_files_only"])
            spec = {"engine": "sensevoice", "model": "offline.onnx", "tokens": "tokens.txt"}
            self.assertEqual(voice.recognize_python(spec, "en", WAVE[44:]), "sample")
            self.assertEqual(factory.call_args.kwargs["language"], "en")
            self.assertEqual(factory.call_args.kwargs["provider"], "cpu")
            stream.accept_waveform.assert_called_once_with(16000, 0.5)
            factory.return_value.decode_stream.assert_called_once_with(stream)

    def test_bounded_process_output_timeout_and_cleanup(self):
        # No speech engine is executed here. The child process echoes arbitrary bytes.
        args = [sys.executable, "-I", "-B", "-c"]
        data = b"\n\x1a" * 100000
        before = set(self.private.iterdir())
        echo = args + ["import sys; sys.stdout.buffer.write(sys.stdin.buffer.read())"]
        self.assertEqual(voice.run_cli(echo, data, len(data)), data)
        self.error(502, voice.run_cli, echo, data, 50)
        with patch.object(voice, "LOCAL_TIMEOUT", 0.1):
            self.error(504, voice.run_cli, args + ["import time; time.sleep(15)"], b"", 1)
        self.assertEqual(set(self.private.iterdir()), before)
        with patch.dict(os.environ, {"TEST_API_KEY": "synthetic", "HTTPS_PROXY": "unset"}):
            self.assertFalse({"TEST_API_KEY", "HTTPS_PROXY"} & voice.isolated_env("temp").keys())

    def test_remote_gates_and_https_only(self):
        for url in ("http://example.org/asr", "https://user@host.tld/asr", "https://localhost/asr",
                    "https://example.org/asr?key=x", "https://example.org/a\nother"):
            with self.assertRaises(ValueError):
                self.load({"remoteAsr": dict(REMOTE, url=url)}, True)
        with patch.object(voice.http.client, "HTTPSConnection") as request:
            off = self.load({"remoteAsr": REMOTE, "remoteTts": SPEECH})
            self.assertFalse(off.status()["remoteAsr"] or off.status()["remoteTts"])
            self.error(503, voice.dispatch, off, "/v1/remote/asr", ASR)
            self.error(503, voice.dispatch, off, "/v1/remote/tts", TTS)
            on = self.load({"remoteAsr": REMOTE}, True)
            self.assertTrue(on.status()["remoteAsr"])
            self.assertFalse(on.status()["remoteTts"])
            self.error(503, voice.dispatch, on, "/v1/asr", ASR)
            self.error(503, voice.dispatch, on, "/v1/remote/tts", TTS)
            request.assert_not_called()

    def test_remote_multipart_wav_and_no_redirects(self):
        settings = self.load({"remoteAsr": REMOTE, "remoteTts": SPEECH}, True)
        with patch.object(voice.http.client, "HTTPSConnection") as make:
            connection = make.return_value
            reply = connection.getresponse.return_value.__enter__.return_value
            reply.status = 200
            reply.getheader.side_effect = lambda name, *_: {"Content-Type": "application/json"}.get(name)
            reply.read.return_value = b'{"text":"test"}'
            self.assertEqual(voice.dispatch(settings, "/v1/remote/asr", ASR), {"text": "test"})
            request = connection.request.call_args
            self.assertEqual(request.args, ("POST", "/v1/audio/transcriptions"))
            self.assertIn(WAVE, request.kwargs["body"])
            self.assertIn(b'name="language"\r\n\r\nzh', request.kwargs["body"])
            self.assertNotIn(b"synthetic", request.kwargs["body"])
            reply.getheader.side_effect = lambda name, *_: {"Content-Type": "audio/wav"}.get(name)
            reply.read.return_value = WAVE
            self.assertEqual(voice.dispatch(settings, "/v1/remote/tts", TTS), WAVE)
            body = json.loads(connection.request.call_args.kwargs["body"])
            self.assertEqual(body, {"model": "test", "voice": "generic", "input": TTS["text"],
                                    "speed": 1.25, "response_format": "wav"})
            reply.status = 307
            self.error(502, voice.dispatch, settings, "/v1/remote/tts", TTS)
            self.assertEqual(connection.request.call_count, 3)
            reply.status = 200
            with patch.object(voice, "OUTPUT_LIMIT", 65):
                self.error(502, voice.dispatch, settings, "/v1/remote/tts", TTS)
            self.assertEqual(connection.close.call_count, 4)

    def test_console_only_and_no_default_token(self):
        with patch.object(voice.sys, "argv", ["app", "--config", "private/local-voice.json"]), \
             patch.object(voice.sys, "stdout", io.StringIO()) as console, \
             patch.object(voice.sys, "stderr", io.StringIO()) as err:
            self.assertEqual(voice.main(), 2)
            self.assertFalse(console.getvalue())
            self.assertNotIn("Bearer", err.getvalue())


if __name__ == "__main__":
    unittest.main()
