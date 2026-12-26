"""Manual loopback voice companion. No installation, model discovery or autostart.

Python 3.10+. The server itself uses only the standard library. Optional Python
ASR engines run in a separate process, without access to the service credentials.
"""

from __future__ import annotations

import argparse
import base64
import binascii
import http.client
import importlib.util
import json
import os
import re
import secrets
import socket
import socketserver
import struct
import subprocess
import sys
import tempfile
import threading
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
HOST, PORT = "127.0.0.1", 17861
WINDOWS = os.name == "nt"
LANGS = {"zh-CN": "zh", "en-GB": "en"}
PATHS = {"/v1/status", "/v1/asr", "/v1/tts", "/v1/remote/asr", "/v1/remote/tts"}
INPUT_LIMIT = 44 + 30 * 16000 * 2
OUTPUT_LIMIT = 8 * 1024 * 1024
TEXT_LIMIT = 16384
LOCAL_TIMEOUT = 45
REMOTE_TIMEOUT = 25
WAVE_HEADER = struct.Struct("<4sI8sIHHIIHH4sI")


class Fault(Exception):
    """Only fixed error codes cross the HTTP boundary."""
    def __init__(self, status, code):
        super().__init__(code)
        self.status, self.code = status, code


def require(condition, status=422, code="invalid_input"):
    if not condition:
        raise Fault(status, code)


def config_check(condition):
    if not condition:
        raise ValueError("Invalid configuration")


def json_bytes(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"),
                      allow_nan=False).encode("utf-8")


def parse_json(data):
    def unique(pairs):
        result = dict(pairs)
        if len(result) != len(pairs):
            raise ValueError("Duplicate keys")
        return result

    def invalid(_value):
        raise ValueError("Invalid number")

    return json.loads(data.decode("utf-8-sig"), object_pairs_hook=unique, parse_constant=invalid)


def read_json(path, limit=65536):
    with path.open("rb") as f:
        data = f.read(limit + 1)
    config_check(len(data) <= limit)
    return parse_json(data)


def local(base, value, extensions=None, *, directory=False):
    """Resolve only explicitly selected local paths, never search a model directory."""
    config_check(type(value) is str and value and value == value.strip()
                 and not value.startswith(("//", "\\\\")))
    name = Path(value)
    config_check(".." not in name.parts and not re.search(r"[:<>|?*\x00-\x1f]", value[len(name.drive):]))
    config_check(not (name.drive or name.root) or name.is_absolute())
    if os.name == "nt":
        for part in name.parts[1 if name.anchor else 0:]:
            reserved = os.path.isreserved(part) if hasattr(os.path, "isreserved") else Path(part).is_reserved()
            config_check(not reserved and not part.endswith((" ", ".")))
    path = base / name
    config_check(not extensions or path.suffix.lower() in extensions)
    config_check(path.resolve(strict=True) == path and not path.is_symlink())
    config_check(path.is_dir() if directory else path.is_file() and path.stat().st_size > 0)
    return path


def executable(base, name, expected):
    path = local(base, name)
    allowed = {word + (".exe" if os.name == "nt" else "") for word in expected}
    config_check(path.name.lower() in allowed and os.access(path, os.X_OK))
    return str(path)


def origin(value):
    if value == "dsh-app://app":
        return value
    # Accept canonical browser origins only. No paths, credentials, wildcard or null.
    config_check(type(value) is str and len(value) <= 255)
    url = urlsplit(value)
    config_check(re.fullmatch(r"https?://[a-z0-9.-]+(?::[1-9][0-9]{0,4})?", value))
    config_check(url.scheme == "https" or url.hostname in ("localhost", HOST))
    config_check(not url.port or url.port != (443 if url.scheme == "https" else 80))
    return value


def remote_settings(raw, tts):
    expected = {"apiKey", "url", "model"} | ({"voice"} if tts else set())
    config_check(type(raw) is dict and set(raw) <= expected)
    if not any(raw.values()):
        return None
    config_check(set(raw) == expected and all(type(v) is str for v in raw.values()))
    config_check(re.fullmatch(r"https://[a-zA-Z0-9.-]+(?::[1-9][0-9]{0,4})?/[A-Za-z0-9_./~-]+", raw["url"]))
    url = urlsplit(raw["url"])
    config_check(url.hostname and "." in url.hostname and not url.hostname.endswith(".local")
                 and url.hostname.rsplit(".", 1)[-1].isalpha() and ".." not in url.path)
    config_check(re.fullmatch(r"[!-~]{1,2048}", raw["apiKey"]))
    for field in expected - {"apiKey", "url"}:
        config_check(re.fullmatch(r"[a-zA-Z0-9_./:-]{1,128}", raw[field]))
    return {**raw, "host": url.hostname, "port": url.port or 443, "path": url.path}


def local_asr(base, raw):
    config_check(type(raw) is dict and set(raw) <= {"engine", "model", "tokens", "executable"})
    name = raw.get("engine")
    if not name:
        return None
    if name == "windows":
        config_check(WINDOWS)
        return {"engine": name}
    if name == "whisper.cpp":
        return {"engine": name, "model": str(local(base, raw["model"], {".bin"})),
                "executable": executable(base, raw["executable"], {"whisper-cli"})}
    if name == "faster-whisper":
        path = local(base, raw["model"], directory=True)
        # Missing tokenizer.json would otherwise invite a model-hub lookup.
        for filename in ("model.bin", "config.json", "tokenizer.json"):
            local(path, filename)
        return {"engine": name, "model": str(path)}
    config_check(name == "sensevoice")
    return {"engine": name, "model": str(local(base, raw["model"], {".onnx"})),
            "tokens": str(local(base, raw["tokens"], {".txt"}))}


def local_tts(base, raw):
    config_check(type(raw) is dict and set(raw) <= {"engine", "executable", *LANGS})
    if not raw.get("engine"):
        return {}
    if raw["engine"] == "windows":
        config_check(WINDOWS)
        return dict.fromkeys(LANGS, "windows")
    config_check(raw["engine"] == "piper")
    cli = executable(base, raw["executable"], {"piper", "piper-tts"})
    voices = {}
    for lang in LANGS:
        spec = raw.get(lang, {})
        config_check(type(spec) is dict and set(spec) <= {"model", "config"})
        if not any(spec.values()):
            continue
        model = local(base, spec["model"], {".onnx"})
        config = local(base, spec["config"], {".json"})
        data = read_json(config, 8 * 1024 * 1024)
        rate = data["audio"]["sample_rate"]
        config_check(type(rate) is int and 8000 <= rate <= 48000)
        kind = data.get("phoneme_type", "espeak")
        config_check(kind in {"espeak", "text", "pinyin"})
        if kind == "pinyin":
            local(model.parent, "g2pW/g2pw.onnx")
        voices[lang] = (cli, str(model), str(config), rate, kind)
    config_check(voices)
    return voices


class Settings:
    def __init__(self, filename, allow_remote=False):
        # Validate the lexical private boundary before opening a path.
        path = ROOT / filename
        config_check(path.is_relative_to(ROOT / "private") and ".." not in path.parts)
        raw = read_json(local(ROOT, filename, {".json"}))
        config_check(type(raw) is dict and set(raw) <= {
            "origins", "asr", "tts", "remoteAsr", "remoteTts"})
        origins = raw.get("origins", [])
        config_check(type(origins) is list and len(origins) <= 16)
        self.origins = frozenset(origin(item) for item in origins)
        self.asr = local_asr(path.parent, raw.get("asr", {}))
        self.voices = local_tts(path.parent, raw.get("tts", {}))
        self.tts = raw["tts"]["engine"] if self.voices else None
        self.remote_asr = remote_settings(raw.get("remoteAsr", {}), False) if allow_remote else None
        self.remote_tts = remote_settings(raw.get("remoteTts", {}), True) if allow_remote else None

    def status(self):
        return {"asr": self.asr["engine"] if self.asr else None,
                "tts": self.tts,
                "remoteAsr": bool(self.remote_asr), "remoteTts": bool(self.remote_tts)}


def canonical(data, rate):
    n = len(data)
    require(8000 <= rate <= 48000 and 0 < n <= min(OUTPUT_LIMIT - 44, rate * 180)
            and n % 2 == 0, 502, "bad_audio")
    return WAVE_HEADER.pack(b"RIFF", n + 36, b"WAVEfmt ", 16, 1, 1, rate,
                            rate * 2, 2, 16, b"data", n) + data


def input_audio(value):
    require(type(value) is str and value.isascii())
    require(len(value) <= 4 * ((INPUT_LIMIT + 2) // 3), 413, "too_large")
    try:
        data = base64.b64decode(value, validate=True)
    except binascii.Error:
        raise Fault(422, "bad_audio") from None
    n = len(data) - 44
    require(len(data) <= INPUT_LIMIT, 413, "too_large")
    require(n > 0 and n % 2 == 0 and WAVE_HEADER.unpack_from(data) == (
        b"RIFF", n + 36, b"WAVEfmt ", 16, 1, 1, 16000, 32000, 2, 16, b"data", n
    ), 422, "bad_audio")
    return data


def speech_text(body):
    text, rate = body["text"], body["rate"]
    require(type(rate) in (int, float) and 0.5 <= rate <= 2)
    require(type(text) is str and 1 <= len(text) <= 500 and text.strip())
    # Plain text only. Piper treats double brackets as raw phoneme instructions.
    require(all(c.isprintable() or c.isspace() for c in text) and "[[" not in text and "]]" not in text)
    return " ".join(text.split()), rate


def transcript(value):
    require(type(value) is str and len(value.encode("utf-8")) <= TEXT_LIMIT
            and all(c.isprintable() or c.isspace() for c in value), 502, "bad_transcript")
    return {"text": " ".join(value.split())}


def isolated_env(work):
    env = {key: value for key, value in os.environ.items() if key.upper() in
           {"PATH", "PATHEXT", "SYSTEMROOT", "WINDIR", "SYSTEMDRIVE", "LANG", "LC_ALL"}}
    for key in ("TMP", "TMPDIR", "TEMP", "HOME", "USERPROFILE", "APPDATA", "LOCALAPPDATA",
                "XDG_CACHE_HOME", "XDG_CONFIG_HOME", "HF_HOME"):
        env[key] = work
    env.update(HF_HUB_OFFLINE="1", TRANSFORMERS_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1",
               DO_NOT_TRACK="1", PYTHONUTF8="1", PYTHONNOUSERSITE="1", PYTHONDONTWRITEBYTECODE="1",
               OMP_NUM_THREADS="2", OPENBLAS_NUM_THREADS="1", CUDA_VISIBLE_DEVICES="")
    return env


def run_cli(command, payload, limit):
    """Bound stdout before buffering, drain it while writing input, and reap on all exits."""
    with tempfile.TemporaryDirectory(prefix="jarvis-voice-", dir=ROOT / "private") as work, subprocess.Popen(
        command, shell=False, cwd=work, env=isolated_env(work),
        stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    ) as proc:
        expired = threading.Event()

        def timeout():
            expired.set()
            proc.kill()

        def write():
            try:
                with proc.stdin:
                    proc.stdin.write(payload)
            except OSError:
                pass

        timer = threading.Timer(LOCAL_TIMEOUT, timeout)
        writer = threading.Thread(target=write, daemon=True)
        timer.start()
        writer.start()
        try:
            result = proc.stdout.read(limit + 1)
            require(len(result) <= limit, 502, "output_limit")
            code = proc.wait()
            require(not expired.is_set(), 504, "timeout")
            require(code == 0, 502, "engine_failed")
            return result
        finally:
            timer.cancel()
            if proc.poll() is None:
                proc.kill()
            writer.join(timeout=1)


def offline_guard(event, _args):
    if event.startswith(("socket.connect", "socket.getaddrinfo", "socket.gethost", "socket.bind",
                         "http.client.", "urllib.", "subprocess.", "os.system", "os.spawn", "os.exec")):
        raise PermissionError("Offline only")


def recognize_python(spec, language, pcm):
    import numpy as np
    samples = np.frombuffer(pcm, dtype="<i2").astype(np.float32) / 32768.0
    if spec["engine"] == "faster-whisper":
        from faster_whisper import WhisperModel
        recognizer = WhisperModel(spec["model"], device="cpu", cpu_threads=2,
                                  compute_type="int8", local_files_only=True)
        segments, _ = recognizer.transcribe(samples, language=language, beam_size=1,
                                           vad_filter=False, condition_on_previous_text=False)
        return "".join(part.text for part in segments)
    import sherpa_onnx
    recognizer = sherpa_onnx.OfflineRecognizer.from_sense_voice(
        model=spec["model"], tokens=spec["tokens"], language=language, provider="cpu",
        sample_rate=16000, num_threads=2, use_itn=True, debug=False)
    stream = recognizer.create_stream()
    stream.accept_waveform(16000, samples)
    recognizer.decode_stream(stream)
    return stream.result.text


def worker():
    # One isolated process per utterance. Only local model paths, language and
    # PCM arrive here. No token, origin, provider key, filename or cached audio.
    if WINDOWS:
        import msvcrt
        msvcrt.setmode(0, os.O_BINARY)
        msvcrt.setmode(1, os.O_BINARY)
    sys.addaudithook(offline_guard)
    with os.fdopen(os.dup(1), "wb") as sink, open(os.devnull, "wb") as discard:
        os.dup2(discard.fileno(), 1)
        spec, language = parse_json(sys.stdin.buffer.readline(32768))
        config_check(spec["engine"] in ("faster-whisper", "sensevoice") and language in LANGS.values())
        spec = local_asr(ROOT, spec)
        pcm = sys.stdin.buffer.read(INPUT_LIMIT)
        config_check(0 < len(pcm) <= INPUT_LIMIT - 44 and not len(pcm) % 2)
        result = recognize_python(spec, language, pcm)
        sink.write(transcript(result)["text"].encode("utf-8"))


def windows_engine(operation, *args):
    # With python -I the script directory isn't importable. Load only the
    # companion's sibling module, never a module named by the private config.
    try:
        path = Path(__file__).resolve().with_name("windows_voice.py")
        spec = importlib.util.spec_from_file_location("windows_voice", path)
        plugin = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(plugin)
        return getattr(plugin, operation)(*args, run_cli)
    except Fault as error:
        if error.status == 504:
            raise
    except Exception:
        pass
    raise Fault(503, "windows_voice_unavailable")


def recognize(spec, language, wav):
    require(spec, 503, "not_configured")
    if spec["engine"] == "windows":
        return transcript(windows_engine("recognize", wav, language))
    lang = LANGS[language]
    if spec["engine"] == "whisper.cpp":
        # When stdin also becomes the *output basename*, whisper.cpp 1.8
        # disables its regular stdout callback. Set an unused basename, with
        # no output formats enabled. This avoids "CON" on Windows and disk I/O.
        args = [spec["executable"], "-m", spec["model"], "-l", lang,
                "-np", "-nt", "-of", "unused", "-f", "-"]
        raw = run_cli(args, wav, TEXT_LIMIT)
    else:
        args = [sys.executable, "-I", "-B", str(Path(__file__).resolve()), "--offline-worker"]
        raw = run_cli(args, json_bytes([spec, lang]) + b"\n" + wav[44:], TEXT_LIMIT)
    return transcript(raw.decode("utf-8-sig"))


def synthesize(voice, text, rate):
    require(voice, 503, "not_configured")
    cli, model, config, sample_rate, kind = voice
    args = [cli, "-m", model, "-c", config, "--output-raw", "--length-scale", f"{1 / rate:.6f}"]
    if kind == "pinyin":
        directory = Path(model).parent
        # Never let Piper silently download the Chinese resources.
        local(directory, "g2pW/g2pw.onnx")
        args.extend(["--extra-models-dir", str(directory)])
    pcm = run_cli(args, (text + "\n").encode("utf-8"), min(OUTPUT_LIMIT - 44, sample_rate * 180))
    return canonical(pcm, sample_rate)


def normalize_wave(data):
    """Extract just PCM. Some speech APIs return streaming RIFF sizes of 0xffffffff."""
    require(data[:4] == b"RIFF" and data[8:12] == b"WAVE", 502, "bad_audio")
    offset, rate = 12, None
    while offset + 8 <= min(len(data), 65536):
        tag, size = struct.unpack_from("<4sI", data, offset)
        offset += 8
        if tag == b"fmt ":
            require(size >= 16 and offset + size <= len(data), 502, "bad_audio")
            codec, channels, rate, speed, align, bits = struct.unpack_from("<HHIIHH", data, offset)
            require((codec, channels, speed, align, bits) == (1, 1, 2 * rate, 2, 16), 502, "bad_audio")
        elif tag == b"data":
            if size == 0xFFFFFFFF:
                size = len(data) - offset
            require(rate and offset + size <= len(data), 502, "bad_audio")
            return canonical(data[offset:offset + size], rate)
        offset += size + (size & 1)
    raise Fault(502, "bad_audio")


def remote_request(endpoint, content_type, body, *, audio):
    # HTTPSConnection neither consults HTTP proxy variables nor follows Location.
    # There is one configured destination per operation, never one from the client.
    limit = OUTPUT_LIMIT if audio else 65536
    conn = http.client.HTTPSConnection(endpoint["host"], endpoint["port"], timeout=REMOTE_TIMEOUT)
    timer = None
    expired = threading.Event()
    try:
        conn.connect()
        sock = conn.sock

        def deadline():
            expired.set()
            try:
                sock.shutdown(socket.SHUT_RDWR)
            except OSError:
                pass

        # A peer trickling one byte at a time must not keep an inference slot.
        timer = threading.Timer(REMOTE_TIMEOUT, deadline)
        timer.start()
        conn.request("POST", endpoint["path"], body=body, headers={
            "Authorization": "Bearer " + endpoint["apiKey"],
            "Content-Type": content_type, "Connection": "close",
            "Accept": "audio/wav" if audio else "application/json"})
        with conn.getresponse() as response:
            require(response.status == 200 and not response.getheader("Content-Encoding"),
                    502, "provider_failed")
            mime = response.getheader("Content-Type", "").split(";")[0].strip().lower()
            allowed = {"audio/wav", "audio/x-wav", "application/octet-stream"} if audio else {"application/json"}
            require(mime in allowed, 502, "provider_failed")
            raw = response.read(limit + 1)
            require(len(raw) <= limit, 502, "output_limit")
            if audio:
                return normalize_wave(raw)
            return transcript(parse_json(raw)["text"])
    finally:
        if timer is not None:
            timer.cancel()
        conn.close()
        if expired.is_set():
            raise Fault(504, "timeout")


def remote_recognize(endpoint, lang, wav):
    require(endpoint, 503, "not_configured")
    boundary = secrets.token_hex(32)
    parts = []
    for field, value in (("model", endpoint["model"]), ("language", lang), ("response_format", "json")):
        parts.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{field}"\r\n\r\n{value}\r\n'.encode())
    parts.append((f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="audio.wav"\r\n'
                  'Content-Type: audio/wav\r\n\r\n').encode())
    parts.extend([wav, f"\r\n--{boundary}--\r\n".encode()])
    return remote_request(endpoint, "multipart/form-data; boundary=" + boundary, b"".join(parts), audio=False)


def remote_synthesize(endpoint, text, rate):
    require(endpoint, 503, "not_configured")
    data = {"model": endpoint["model"], "voice": endpoint["voice"],
            "input": text, "speed": rate, "response_format": "wav"}
    return remote_request(endpoint, "application/json", json_bytes(data), audio=True)


def dispatch(settings, path, body):
    require(type(body) is dict)
    if path == "/v1/status":
        require(not body)
        return settings.status()
    language = body.get("language")
    require(type(language) is str and language in LANGS)
    if path in {"/v1/asr", "/v1/remote/asr"}:
        require(set(body) == {"audio", "language"})
        audio = input_audio(body["audio"])
        if path == "/v1/remote/asr":
            return remote_recognize(settings.remote_asr, LANGS[language], audio)
        return recognize(settings.asr, language, audio)
    require(path in {"/v1/tts", "/v1/remote/tts"}, 404, "not_found")
    require(set(body) == {"text", "language", "rate"})
    text, speed = speech_text(body)
    if path == "/v1/remote/tts":
        return remote_synthesize(settings.remote_tts, text, speed)
    if settings.tts == "windows":
        return normalize_wave(windows_engine("synthesize", text, language, speed))
    return synthesize(settings.voices.get(language), text, speed)


class VoiceHandler(socketserver.StreamRequestHandler):
    """Single HTTP/1.x request per socket. No proxying, chunking, paths or query strings."""
    timeout = 6

    def handle(self):
        self.cors = None
        self.pna = False
        timer = threading.Timer(10, self.stop_reading)
        timer.start()
        try:
            request = self.read_request()
            timer.cancel()
            if request is None:
                self.reply(204, None)
                return
            path, body = request
            if path == "/v1/status":
                result = dispatch(self.server.settings, path, body)
            else:
                lock = self.server.slots[path.rsplit("/", 1)[-1]]
                require(lock.acquire(blocking=False), 429, "busy")
                try:
                    result = dispatch(self.server.settings, path, body)
                finally:
                    lock.release()
            self.reply(200, result)
        except Fault as error:
            self.reply(error.status, {"error": error.code})
        except TimeoutError:
            self.reply(504, {"error": "timeout"})
        except Exception:
            self.reply(502, {"error": "engine_failed"})
        finally:
            timer.cancel()

    def stop_reading(self):
        try:
            self.request.shutdown(socket.SHUT_RD)
        except OSError:
            pass

    def read_request(self):
        request = self.rfile.readline(2049)
        found = re.fullmatch(rb"([A-Z]+) (/[!-~]*) HTTP/1\.[01]\r\n", request)
        require(found, 400, "bad_request")
        method, path = (part.decode("ascii") for part in found.groups())
        require(method in ("OPTIONS", "POST"), 405, "method")
        require(path in PATHS, 404, "not_found")
        headers = {}
        budget = 16384
        while True:
            line = self.rfile.readline(4097)
            budget -= len(line)
            require(budget >= 0 and len(line) <= 4096, 431, "headers_too_large")
            if line == b"\r\n":
                break
            header = re.fullmatch(rb"([A-Za-z0-9_-]+):[ \t]*([\x20-\x7e]*)\r\n", line)
            require(header, 400, "bad_request")
            name, value = (part.decode("ascii") for part in header.groups())
            name = name.lower()
            require(name not in headers, 400, "duplicate_header")
            headers[name] = value.strip()
        require(headers.get("host") == f"{HOST}:{self.server.server_address[1]}", 403, "host_denied")
        require(not {"transfer-encoding", "content-encoding", "expect"} & headers.keys(),
                400, "bad_request")
        if "origin" in headers:
            require(headers["origin"] in self.server.settings.origins, 403, "origin_denied")
            self.cors = headers["origin"]
        if method == "OPTIONS":
            require(self.cors and headers.get("access-control-request-method") == "POST",
                    403, "preflight_denied")
            names = {key.strip().lower() for key in headers.get("access-control-request-headers", "").split(",")}
            require(names <= {"authorization", "content-type"} and "authorization" in names,
                    403, "preflight_denied")
            self.pna = headers.get("access-control-request-private-network") == "true"
            return None
        require(secrets.compare_digest(headers.get("authorization", ""), "Bearer " + self.server.token),
                401, "unauthorized")
        require(re.fullmatch(r"application/json(?:;\s*charset=utf-8)?", headers.get("content-type", ""), re.I),
                415, "content_type")
        length = headers.get("content-length", "")
        require(re.fullmatch("[0-9]{1,9}", length), 411, "length_required")
        limit = 1284096 if path.endswith("/asr") else 8192 if path.endswith("/tts") else 256
        require(0 < int(length) <= limit, 413, "too_large")
        data = self.rfile.read(int(length))
        require(len(data) == int(length), 400, "incomplete_body")
        try:
            return path, parse_json(data)
        except (ValueError, RecursionError):
            raise Fault(400, "invalid_json") from None

    def reply(self, status, result):
        from http import HTTPStatus
        is_audio = type(result) is bytes
        data = result if is_audio else b"" if result is None else json_bytes(result)
        lines = [f"HTTP/1.1 {status} {HTTPStatus(status).phrase}", "Connection: close",
                 "Cache-Control: no-store", "X-Content-Type-Options: nosniff", "Vary: Origin"]
        if status != 204:
            lines.append("Content-Type: " + ("audio/wav" if is_audio else "application/json; charset=utf-8"))
            lines.append(f"Content-Length: {len(data)}")
        if self.cors:
            lines.append("Access-Control-Allow-Origin: " + self.cors)
            if status == 204:
                lines.extend(["Access-Control-Allow-Methods: POST",
                              "Access-Control-Allow-Headers: Authorization, Content-Type",
                              "Access-Control-Max-Age: 60"])
                if self.pna:
                    lines.append("Access-Control-Allow-Private-Network: true")
        self.wfile.write(("\r\n".join(lines) + "\r\n\r\n").encode("ascii"))
        if data:
            self.wfile.write(data)


class VoiceServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    request_queue_size = 6
    daemon_threads = False
    allow_reuse_address = os.name == "posix"

    def __init__(self, settings):
        self.settings = settings
        self.token = secrets.token_urlsafe(32)
        self.clients = threading.BoundedSemaphore(6)
        self.slots = {"asr": threading.Lock(), "tts": threading.Lock()}
        super().__init__((HOST, PORT), VoiceHandler)

    def server_bind(self):
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()

    def process_request(self, request, client_address):
        if not self.clients.acquire(blocking=False):
            self.shutdown_request(request)
            return
        try:
            super().process_request(request, client_address)
        except BaseException:
            self.clients.release()
            raise

    def process_request_thread(self, request, client_address):
        try:
            super().process_request_thread(request, client_address)
        finally:
            self.clients.release()

    def handle_error(self, request, client_address):
        # Neither parser errors nor disconnected clients should emit private logs.
        pass


def windows_config():
    """The Windows launcher initializes a local-only template exactly once."""
    config_check(WINDOWS)
    private = ROOT / "private"
    private.mkdir(exist_ok=True, mode=0o700)
    config_check(private.is_dir() and not private.is_symlink() and private.resolve() == private)
    path = private / "local-voice.json"
    if not path.exists():
        source = local(ROOT, "config/local-voice.windows.json", {".json"})
        raw = read_json(source)
        config_check(raw == {"asr": {"engine": "windows"}, "tts": {"engine": "windows"},
                             "origins": ["dsh-app://app"]})
        with path.open("x", encoding="utf-8") as target:
            json.dump(raw, target, indent=2)
            target.write("\n")
    return "private/local-voice.json"


def main():
    parser = argparse.ArgumentParser(allow_abbrev=False)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--config", help="A JSON file inside private/")
    source.add_argument("--windows", action="store_true", help="Initialize Windows system speech defaults")
    parser.add_argument("--allow-remote", action="store_true", help="Enable configured HTTPS speech APIs")
    args = parser.parse_args()
    if not sys.stdout.isatty():
        print("Start in a private interactive terminal. Do not redirect the token.", file=sys.stderr)
        return 2
    try:
        config_check(not (args.windows and args.allow_remote))
        settings = Settings(windows_config() if args.windows else args.config, args.allow_remote)
    except Exception:
        print("Invalid private configuration, executable or model path.", file=sys.stderr)
        return 2
    try:
        with VoiceServer(settings) as server:
            print(f"Voice companion http://{HOST}:{PORT}  (Ctrl+C to stop)")
            print("Configured engines:", json.dumps(settings.status()))
            print("Temporary token:", server.token, flush=True)
            server.serve_forever(poll_interval=0.25)
    except KeyboardInterrupt:
        pass
    except OSError:
        print("Could not open the fixed loopback port.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    if sys.argv[1:] == ["--offline-worker"]:
        worker()
    else:
        sys.exit(main())
