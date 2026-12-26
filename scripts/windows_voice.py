"""Optional, Windows-only local System.Speech engine for the loopback companion.

PowerShell receives fixed program text and no user arguments. Speech payloads
travel on stdin only. It has no default-device input or audio-output binding.
"""

import base64
import json
import os
from pathlib import Path

_BOOT = r"""
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Speech
$job = [Console]::In.ReadToEnd() | ConvertFrom-Json
$language = [string]$job.language
if ($language -notin 'zh-CN','en-GB') { throw 'Unsupported language' }
$family = $language.Split('-')[0]
$audio = [System.IO.MemoryStream]::new()
"""
_RECOGNIZE = r"""
$engines = @([System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() |
  Where-Object { $_.Culture.TwoLetterISOLanguageName -eq $family } |
  Sort-Object { $_.Culture.Name -ne $language })
if (!$engines.Count) { throw 'No offline recognizer for this language' }
$engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new($engines[0])
try {
  $bytes = [Convert]::FromBase64String($job.wav)
  $audio.Write($bytes,0,$bytes.Length)
  $audio.Position = 0
  $engine.SetInputToWaveStream($audio)
  $engine.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
  $result = $engine.Recognize([TimeSpan]::FromSeconds(15))
  if ($null -ne $result) {
    [Console]::Out.Write([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($result.Text)))
  }
} finally { $engine.Dispose(); $audio.Dispose() }
"""
_SYNTHESIZE = r"""
$engine = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
  $voices = @($engine.GetInstalledVoices() | Where-Object {
    $_.Enabled -and $_.VoiceInfo.Culture.TwoLetterISOLanguageName -eq $family
  } | Sort-Object { $_.VoiceInfo.Culture.Name -ne $language }, { $_.VoiceInfo.Gender -ne 'Male' })
  if (!$voices.Count) { throw 'No offline voice for this language' }
  $engine.SelectVoice($voices[0].VoiceInfo.Name)
  $engine.Rate = [int]$job.speed
  $engine.SetOutputToWaveStream($audio)
  $engine.Speak([string]$job.text)
  $engine.SetOutputToNull()
  $bytes = $audio.ToArray()
  $output = [Console]::OpenStandardOutput()
  $output.Write($bytes,0,$bytes.Length)
  $output.Flush()
} finally { $engine.Dispose(); $audio.Dispose() }
"""


def _run(program, args, maximum, run_cli):
    if os.name != "nt" or args["language"] not in ("en-GB", "zh-CN"):
        raise ValueError("Windows local engine unavailable")
    exe = Path(os.environ["SystemRoot"]) / "System32/WindowsPowerShell/v1.0/powershell.exe"
    if not exe.is_absolute() or not exe.is_file():
        raise ValueError("Windows PowerShell unavailable")
    # No interpolation, execution-policy changes, temporary script, network or profile.
    return run_cli(
        [str(exe), "-NoLogo", "-NoProfile", "-NonInteractive", "-Command", _BOOT + program],
        json.dumps(args, ensure_ascii=True, separators=(",", ":")).encode("ascii"),
        maximum,
    )


def recognize(wav: bytes, language: str, run_cli) -> str:
    """Transcribe one supplied clip in memory. No microphone or online ASR."""
    result = _run(_RECOGNIZE, {"language": language, "wav": base64.b64encode(wav).decode("ascii")},
                  65536, run_cli)
    return base64.b64decode(result.strip(), validate=True).decode("utf-8").strip()


def synthesize(text: str, language: str, rate: float, run_cli) -> bytes:
    """System.Speech supports a coarse signed speed rather than an exact multiplier."""
    speed = max(-10, min(10, round((rate - 1) * 10)))
    return _run(_SYNTHESIZE, {"language": language, "text": text, "speed": speed},
                8 * 1024 * 1024, run_cli)
