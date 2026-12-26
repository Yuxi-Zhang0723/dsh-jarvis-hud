"""Build a private short-response pack or render one UTF-8 line to WAV.

Offline utility, not part of the DSH/browser runtime. No model lookup by name,
speaker selection, reference recording, automatic installer, or remote fallback.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import math
import os
import re
import sys
import wave
from array import array
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LANGUAGES = ("zh-CN", "en-GB")
MAX_CLIP = 1024 * 1024
MAX_PACK = 12 * MAX_CLIP
MAX_SECONDS = 8
FIELDS = {
    "engine", "modelPath", "configPath", "vocoderPath", "vocoderConfigPath",
    "apiBase", "apiKey", "voiceId", "speaker",
}
REMOTE = re.compile(r"://|^(?:[/\\]{2}|(?:file|data|https?|ftp|s3|gs):)", re.I)


class Invalid(ValueError):
    """Fixed diagnostics only. Do not echo input, model paths or backend logs."""


def offline_guard(event, _args):
    # Defense in depth for Python dependencies. Native libraries still require
    # a trusted offline environment, as explained in docs/voice-pack.md.
    if event.startswith(("socket.", "http.client.", "urllib.", "subprocess.")) or event in {
        "os.system", "os.exec", "os.spawn", "os.posix_spawn", "os.startfile",
    }:
        raise PermissionError("Network and child processes are disabled.")


def local(raw, base, extensions, *, private=False, output=False):
    if not isinstance(raw, str) or not raw or raw != raw.strip() or REMOTE.search(raw):
        raise Invalid("请指定本机文件路径。")
    name = Path(raw)
    rest = raw[len(name.drive):]
    if ".." in name.parts or re.search(r"[:<>|?*`$;\x00-\x1f]", rest) or name.suffix.lower() not in extensions:
        raise Invalid("路径或文件扩展名不符合要求。")
    if (name.drive or name.root) and not name.is_absolute():
        raise Invalid("请使用完整的本机路径。")
    if os.name == "nt":
        # os.path.isreserved was introduced in 3.13. On older Python releases
        # check every component instead of only the final filename.
        for part in name.parts[1 if name.anchor else 0:]:
            reserved = os.path.isreserved(part) if hasattr(os.path, "isreserved") else Path(part).is_reserved()
            if reserved or part.endswith((" ", ".")):
                raise Invalid("请勿使用 Windows 设备名或末尾带空格、点号的路径。")
    path = base / name
    if private and not path.is_relative_to(ROOT / "private"):
        raise Invalid("配置和输出文件必须放在项目的 private 目录内。")
    if path.resolve() != path or path.is_symlink():
        raise Invalid("请使用实际文件和目录，不使用链接。")
    if output:
        if name.suffix not in extensions:
            raise Invalid("应答包扩展名须为小写 .jvpack。")
        if not path.parent.is_dir() or path.exists():
            raise Invalid("请先创建输出目录并指定未使用的包名。")
    elif not path.is_file() or not path.stat().st_size:
        raise Invalid("缺少本机模型、配置、短句或配套文件。")
    return path


def read_json(path, limit=65536):
    if path.stat().st_size > limit:
        raise Invalid("配置过大。")
    obj = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(obj, dict):
        raise Invalid("请检查 JSON 对象格式。")
    return obj


def model_config(path):
    obj = read_json(path, 8 * MAX_CLIP)

    def validate(value):
        if isinstance(value, str) and REMOTE.search(value.strip()):
            raise Invalid("模型配置不能包含远程地址。")
        if isinstance(value, list):
            for item in value:
                validate(item)
        if isinstance(value, dict):
            for key, item in value.items():
                if key in {"speaker_wav", "trust_remote_code", "custom_model"} and item:
                    raise Invalid("请使用单音色本机模型。")
                validate(item)

    validate(obj)
    return obj


def open_voice(filename):
    source = local(filename, ROOT, {".json"}, private=True)
    cfg = read_json(source)
    if set(cfg) - FIELDS or cfg.get("speaker") is not None or any(
        cfg.get(name, "") != "" for name in ("apiBase", "apiKey", "voiceId")
    ):
        raise Invalid("本工具不接受自定义脚本、服务地址、密钥或说话人选择。")
    engine = cfg.get("engine")
    if engine not in ("piper", "coqui"):
        raise Invalid("engine 必须为 piper 或 coqui。")
    piper = engine == "piper"
    model = local(cfg.get("modelPath"), source.parent, {".onnx"} if piper else {".pth", ".pt", ".ckpt", ".tar"})
    # Support original Piper configs with an adjacent <model>.onnx.json.
    config = local(cfg.get("configPath") or (str(model) + ".json" if piper else ""),
                   source.parent, {".json"})
    metadata = model_config(config)
    vocoder, vocoder_cfg = cfg.get("vocoderPath"), cfg.get("vocoderConfigPath")
    options = {}
    if vocoder or vocoder_cfg:
        if piper or not (vocoder and vocoder_cfg):
            raise Invalid("仅 Coqui 可使用成对的本机声码器和配置。")
        v = local(vocoder, source.parent, {".pth", ".pt", ".ckpt", ".tar"})
        vc = local(vocoder_cfg, source.parent, {".json"})
        model_config(vc)
        options.update(vocoder_path=str(v), vocoder_config_path=str(vc))

    if piper:
        phonemes = metadata.get("phoneme_type", "espeak")
        if phonemes == "pinyin":
            # Piper otherwise tries to fetch this auxiliary network by itself.
            local("g2pW/g2pw.onnx", model.parent, {".onnx"})
            options["download_dir"] = str(model.parent)
        elif phonemes not in ("espeak", "text"):
            raise Invalid("此 Piper 前端尚未验证离线支持。")
        try:
            from piper_tts import PiperVoice
        except ModuleNotFoundError as error:
            if error.name != "piper_tts":
                raise
            from piper import PiperVoice  # piper-tts before 1.9
        voice = PiperVoice.load(str(model), config_path=str(config), **options)

        def synthesize(text):
            buf = io.BytesIO()
            with wave.open(buf, "wb") as wav:
                voice.synthesize_wav(text, wav)
            buf.seek(0)
            with wave.open(buf, "rb") as wav:
                if wav.getsampwidth() != 2 or wav.getnchannels() != 1 or wav.getcomptype() != "NONE":
                    raise Invalid("Piper 必须输出单声道 PCM16。")
                count = wav.getnframes()
                data = wav.readframes(min(count, MAX_CLIP // 2))
                if len(data) != 2 * count:
                    raise Invalid("音频不完整或过大。")
                return canonical(wav.getframerate(), data)

        return synthesize

    from TTS.api import TTS

    model_api = TTS(model_path=str(model), config_path=str(config), progress_bar=False, **options)

    def synthesize_coqui(text):
        # The local API returns mono floating-point samples. Never write a
        # model-produced WAV header, comments, source paths, or other metadata.
        samples = array("h")
        for sample in model_api.tts(text=text, split_sentences=False):
            x = float(sample)
            if not math.isfinite(x) or len(samples) >= MAX_CLIP // 2:
                raise Invalid("Coqui 音频无效或过大。")
            samples.append(max(-32768, min(32767, round(max(-1.0, min(1.0, x)) * 32768))))
        if sys.byteorder != "little":
            samples.byteswap()
        return canonical(model_api.synthesizer.output_sample_rate, samples.tobytes())

    return synthesize_coqui


def canonical(rate, data):
    if type(rate) is not int or not 8000 <= rate <= 48000:
        raise Invalid("采样率必须在 8000 至 48000 Hz 之间。")
    if not data or len(data) % 2 or len(data) > rate * MAX_SECONDS * 2 or len(data) + 44 > MAX_CLIP:
        raise Invalid("需要非空单声道 PCM16 音频，每条最多 8 秒且不超过 1 MiB。")
    out = io.BytesIO()
    with wave.open(out, "wb") as wav:
        wav.setparams((1, 2, rate, 0, "NONE", "not compressed"))
        wav.writeframes(data)
    return out.getvalue()


def phrase(value):
    if (not isinstance(value, str) or not value or value != value.strip() or len(value) > 240
            or not value.isprintable() or REMOTE.search(value)
            or any(token in value for token in ("<", ">", "[[", "`", "$(", "${"))):
        raise Invalid("请使用一条不含控制符、网址或标记的短句。")
    return value


def run(args, stdin):
    if args.stdin:
        if args.output or args.other_config:
            raise Invalid("--stdin 只允许一个模型，WAV 通过标准输出返回。")
        raw = stdin.read(1025)
        if len(raw) > 1024:
            raise Invalid("输入过长，请先分句。")
        text = phrase(raw.decode("utf-8").removesuffix("\n").removesuffix("\r"))
        return open_voice(args.config)(text)

    destination = local(args.output, ROOT, {".jvpack"}, private=True, output=True)
    catalog = read_json(local("config/phrases.json", ROOT, {".json"}))
    jobs = [(args.language, args.config)]
    if args.other_config:
        jobs.append((next(lang for lang in LANGUAGES if lang != args.language), args.other_config))
    clips = {}
    budget = 0
    for lang, config in jobs:
        lines = catalog.get(lang)
        if not isinstance(lines, list) or not lines:
            raise Invalid("短句清单缺少所选语言。")
        render = open_voice(config)
        for line in lines:
            text = phrase(line)
            if text in clips:
                raise Invalid("短句清单存在重复项。")
            encoded = base64.b64encode(render(text)).decode("ascii")
            budget += len(encoded)
            if budget > MAX_PACK:
                raise Invalid("应答包超过 12 MiB，请分成两种语言。")
            clips[text] = encoded
        del render

    payload = json.dumps({"version": 1, "clips": clips}, ensure_ascii=False, separators=(",", ":")).encode()
    if len(payload) > MAX_PACK:
        raise Invalid("含 JSON 头的应答包超过 12 MiB。")
    fd = os.open(destination, os.O_WRONLY | os.O_CREAT | os.O_EXCL | getattr(os, "O_BINARY", 0), 0o600)
    try:
        with os.fdopen(fd, "wb") as target:
            target.write(payload)
    except BaseException:
        destination.unlink(missing_ok=True)
        raise
    return None


def arguments(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--config", required=True, help="Private JSON path")
    parser.add_argument("--language", choices=LANGUAGES, default="zh-CN")
    parser.add_argument("--other-config", help="Second private model config for the other language")
    parser.add_argument("--output", help="New private/*.jvpack file")
    parser.add_argument("--stdin", action="store_true", help="One UTF-8 line in, one WAV out")
    return parser.parse_args(argv)


def main():
    args = arguments()
    os.environ.update(
        HF_HUB_OFFLINE="1", HF_DATASETS_OFFLINE="1", TRANSFORMERS_OFFLINE="1",
        HF_HUB_DISABLE_TELEMETRY="1", DO_NOT_TRACK="1", CUDA_VISIBLE_DEVICES="",
        TORCH_FORCE_WEIGHTS_ONLY_LOAD="1",
    )
    if os.name == "nt":
        # The adapter uses binary pipes. Never translate sample bytes 0A
        # and 1A to CRLF or EOF in the Windows C runtime.
        import msvcrt
        msvcrt.setmode(0, os.O_BINARY)
        msvcrt.setmode(1, os.O_BINARY)
    sys.addaudithook(offline_guard)
    # Reserve clean binary output, even if a native backend prints diagnostics.
    with os.fdopen(os.dup(1), "wb") as audio, os.fdopen(os.dup(2), "w", encoding="utf-8") as status:
        with open(os.devnull, "wb") as discard:
            os.dup2(discard.fileno(), 1)
            os.dup2(discard.fileno(), 2)
        try:
            wav = run(args, sys.stdin.buffer)
            if wav is not None:
                audio.write(wav)
            else:
                print("本机应答包已生成。", file=status)
            return 0
        except Invalid as error:
            print(error, file=status)
        except ImportError:
            print("缺少本机语音引擎或依赖。", file=status)
        except Exception:
            print("本机合成失败。请检查模型、配置及离线依赖。", file=status)
        return 1


if __name__ == "__main__":
    sys.exit(main())
