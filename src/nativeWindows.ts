/**
 * Windows-only host endpoint. Nothing is probed at import time. The authenticated
 * DSH route owns consent and cancellation. Only fixed PowerShell programs run,
 * with bounded, ASCII-safe JSON on stdin and a single result on stdout.
 */
import childProcess from 'node:child_process'
import { win32 } from 'node:path'

type Operation = 'status' | 'tts' | 'asr'
const languages = ['zh-CN', 'en-GB'] as const
const maxWav = 44 + 30 * 16000 * 2
const maxPlayback = 8 * 1024 * 1024
const active = new Set<Operation>()

const boot = String.raw`
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Speech
`
const readJob = String.raw`
$job = [Console]::In.ReadToEnd() | ConvertFrom-Json
$language = [string]$job.language
if ($language -notin 'zh-CN','en-GB') { throw 'Unsupported language' }
$family = $language.Split('-')[0]
$audio = [System.IO.MemoryStream]::new()
`

// Keep names, device identifiers and the inventory of other languages inside
// System.Speech. An exact locale is preferred, then any voice of that family.
const programs: Record<Operation, string> = {
  status:
    boot +
    String.raw`
$recognizers = @()
$voices = @()
try {
  $recognizers = @([System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() |
    ForEach-Object { $_.Culture.TwoLetterISOLanguageName })
} catch {}
$synth = $null
try {
  $synth = [System.Speech.Synthesis.SpeechSynthesizer]::new()
  $voices = @($synth.GetInstalledVoices() | Where-Object { $_.Enabled } |
    ForEach-Object { $_.VoiceInfo.Culture.TwoLetterISOLanguageName })
} catch {} finally { if ($null -ne $synth) { $synth.Dispose() } }
$available = @{
  asr = @('zh-CN','en-GB' | Where-Object { $recognizers -contains $_.Split('-')[0] })
  tts = @('zh-CN','en-GB' | Where-Object { $voices -contains $_.Split('-')[0] })
}
[Console]::Out.Write(($available | ConvertTo-Json -Compress))
`,
  asr:
    boot +
    readJob +
    String.raw`
$engines = @([System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() |
  Where-Object { $_.Culture.TwoLetterISOLanguageName -eq $family } |
  Sort-Object { $_.Culture.Name -ne $language })
if (!$engines.Count) { throw 'No offline recognizer for this language' }
$engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new($engines[0])
try {
  $bytes = [Convert]::FromBase64String($job.audio)
  $audio.Write($bytes,0,$bytes.Length)
  $audio.Position = 0
  $engine.SetInputToWaveStream($audio)
  $engine.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
  $result = $engine.Recognize([TimeSpan]::FromSeconds(15))
  if ($null -ne $result) {
    [Console]::Out.Write([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($result.Text)))
  }
} finally { $engine.Dispose(); $audio.Dispose() }
`,
  tts:
    boot +
    readJob +
    String.raw`
$engine = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
  $voices = @($engine.GetInstalledVoices() | Where-Object {
    $_.Enabled -and $_.VoiceInfo.Culture.TwoLetterISOLanguageName -eq $family
  } | Sort-Object { $_.VoiceInfo.Culture.Name -ne $language }, { $_.VoiceInfo.Gender -ne 'Male' })
  if (!$voices.Count) { throw 'No offline voice for this language' }
  $engine.SelectVoice($voices[0].VoiceInfo.Name)
  $engine.Rate = [int]$job.speed
  $engine.SetOutputToWaveStream($audio)
  $engine.Speak([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($job.text)))
  $engine.SetOutputToNull()
  $bytes = $audio.ToArray()
  if ($bytes.Length -gt 8388608) { throw 'Waveform too long' }
  $output = [Console]::OpenStandardOutput()
  $output.Write($bytes,0,$bytes.Length)
  $output.Flush()
} finally { $engine.Dispose(); $audio.Dispose() }
`,
}

type Failure = 404 | 413 | 422 | 429 | 499 | 502 | 503 | 504
const errors: Record<Failure, string> = {
  404: 'not_found',
  413: 'too_large',
  422: 'invalid_input',
  429: 'busy',
  499: 'cancelled',
  502: 'engine_failed',
  503: 'windows_voice_unavailable',
  504: 'timeout',
}

function reply(body: object, status = 200) {
  const audio = Buffer.isBuffer(body)
  const bytes = audio ? Uint8Array.from(body) : new TextEncoder().encode(JSON.stringify(body))
  return new Response(bytes, {
    status,
    headers: {
      'Content-Type': audio ? 'audio/wav' : 'application/json; charset=utf-8',
      'Content-Length': String(bytes.byteLength),
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

function fail(code: Failure) {
  return reply({ error: errors[code] }, code)
}

function fields(value: unknown, keys: string[]): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  if (![null, Object.prototype].includes(Object.getPrototypeOf(value))) return false
  return (
    Reflect.ownKeys(value).length === keys.length &&
    keys.every((key) => {
      const d = Object.getOwnPropertyDescriptor(value, key)
      return d && d.enumerable && 'value' in d
    })
  )
}

/** Emit a standard 44-byte PCM16 header, with no ancillary metadata. */
function header(length: number, rate: number) {
  const block = Buffer.alloc(44)
  block.write('RIFF', 0)
  block.writeUInt32LE(length + 36, 4)
  block.write('WAVEfmt ', 8)
  block.writeUInt32LE(16, 16)
  block.writeUInt16LE(1, 20)
  block.writeUInt16LE(1, 22)
  block.writeUInt32LE(rate, 24)
  block.writeUInt32LE(rate * 2, 28)
  block.writeUInt16LE(2, 32)
  block.writeUInt16LE(16, 34)
  block.write('data', 36)
  block.writeUInt32LE(length, 40)
  return block
}

function prepare(path: Operation, body: unknown): string | Failure {
  if (path === 'status') return fields(body, []) ? '' : 422
  if (!fields(body, path === 'asr' ? ['audio', 'language'] : ['text', 'language', 'rate'])) return 422
  const { language, audio, text, rate } = body
  if (language !== 'zh-CN' && language !== 'en-GB') return 422
  if (path === 'asr') {
    if (typeof audio !== 'string') return 422
    if (audio.length > Math.ceil(maxWav / 3) * 4) return 413
    const wav = Buffer.from(audio, 'base64')
    if (wav.length > maxWav) return 413
    if (
      wav.length <= 44 ||
      wav.length % 2 ||
      wav.toString('base64') !== audio ||
      !header(wav.length - 44, 16000).equals(wav.subarray(0, 44))
    )
      return 422
    return JSON.stringify({ language, audio })
  }
  if (
    typeof rate !== 'number' ||
    !Number.isFinite(rate) ||
    rate < 0.5 ||
    rate > 2 ||
    typeof text !== 'string' ||
    text.length > 1000 ||
    [...text].length > 500
  )
    return 422
  const plain = text.replace(/\s+/gu, ' ').trim()
  if (!plain || /\p{C}|\[\[|\]\]/u.test(plain)) return 422
  return JSON.stringify({
    language,
    text: Buffer.from(plain, 'utf8').toString('base64'),
    speed: Math.round((rate - 1) * 10),
  })
}

// Windows may insert additional RIFF chunks or a longer WAVEFORMATEX. Validate
// the declared sizes and copy only the mono PCM payload into the response.
function playback(data: Buffer): Response {
  if (
    data.length < 46 ||
    data.toString('latin1', 0, 4) !== 'RIFF' ||
    data.toString('latin1', 8, 12) !== 'WAVE' ||
    data.readUInt32LE(4) !== data.length - 8
  )
    return fail(502)
  let rate = 0
  for (let offset = 12; offset + 8 <= Math.min(65536, data.length); ) {
    const id = data.toString('latin1', offset, offset + 4)
    const n = data.readUInt32LE(offset + 4)
    offset += 8
    if (offset + n > data.length) return fail(502)
    if (id === 'fmt ') {
      if (rate || n < 16) return fail(502)
      rate = data.readUInt32LE(offset + 4)
      if (
        rate < 8000 ||
        rate > 48000 ||
        data.readUInt16LE(offset) !== 1 ||
        data.readUInt16LE(offset + 2) !== 1 ||
        data.readUInt32LE(offset + 8) !== rate * 2 ||
        data.readUInt16LE(offset + 12) !== 2 ||
        data.readUInt16LE(offset + 14) !== 16
      )
        return fail(502)
    } else if (id === 'data') {
      if (!rate || !n || n % 2 || n > rate * 180) return fail(502)
      return reply(Buffer.concat([header(n, rate), data.subarray(offset, offset + n)]))
    }
    offset += n + (n % 2)
  }
  return fail(502)
}

function decode(path: Operation, data: Buffer): Response {
  if (path === 'tts') return playback(data)
  const output = new TextDecoder('utf-8', { fatal: true }).decode(data).trim()
  if (path === 'status') {
    const result: unknown = JSON.parse(output)
    if (!fields(result, ['asr', 'tts'])) return fail(502)
    const { asr, tts } = result
    if (!Array.isArray(asr) || !Array.isArray(tts)) return fail(502)
    return reply({
      asr: languages.filter((x) => asr.includes(x)),
      tts: languages.filter((x) => tts.includes(x)),
    })
  }
  const bytes = Buffer.from(output, 'base64')
  if (bytes.length > 16384 || bytes.toString('base64') !== output) return fail(502)
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes).replace(/\s+/gu, ' ').trim()
  return text.length > 8192 || /\p{C}/u.test(text) ? fail(502) : reply({ text })
}

function run(path: Operation, input: string, root: string, signal: AbortSignal): Promise<Response> {
  const directory = win32.join(root, 'System32', 'WindowsPowerShell', 'v1.0')
  // .NET / Windows PowerShell can block during a cold start with an empty
  // profile or temp directory. Allow only the local OS path variables needed
  // for startup. No environment dumps or user module search paths.
  const env: NodeJS.ProcessEnv = {
    SystemRoot: root,
    WINDIR: root,
    SystemDrive: root.slice(0, 2),
    PATH: [directory, win32.join(root, 'System32')].join(';'),
    PATHEXT: '.COM;.EXE;.BAT;.CMD',
    PSModulePath: win32.join(directory, 'Modules'),
    ComSpec: win32.join(root, 'System32', 'cmd.exe'),
  }
  for (const key of [
    'TEMP',
    'TMP',
    'USERPROFILE',
    'APPDATA',
    'LOCALAPPDATA',
    'ProgramData',
    'ProgramFiles',
  ]) {
    const value = process.env[key]
    if (value && /^[a-z]:\\/i.test(value) && !/[;\x00-\x1f]/.test(value)) env[key] = value
  }
  // Do not inherit provider keys, environment hooks, user PATH or the DSH cwd.
  const proc = childProcess.spawn(
    win32.join(directory, 'powershell.exe'),
    ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', programs[path]],
    {
      shell: false,
      windowsHide: true,
      cwd: directory,
      stdio: ['pipe', 'pipe', 'pipe'],
      env,
    },
  )
  return new Promise((resolve) => {
    const max = path === 'status' ? 1024 : path === 'asr' ? 22000 : maxPlayback
    const chunks: Buffer[] = []
    let size = 0,
      settled = false
    const abort = () => finish(499)
    const timer = setTimeout(() => finish(504), path === 'status' ? 25000 : 45000)
    function finish(code?: Failure) {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal.removeEventListener('abort', abort)
      if (code) {
        if (proc.exitCode === null && proc.signalCode === null && !proc.killed) {
          try {
            proc.kill('SIGKILL')
          } catch {
            /* already gone */
          }
        }
        proc.stdin.destroy()
        proc.stdout.destroy()
        resolve(fail(code))
      } else {
        try {
          resolve(decode(path, Buffer.concat(chunks, size)))
        } catch {
          resolve(fail(502))
        }
      }
      chunks.length = 0
    }
    // Windows PowerShell expects usable standard handles. Drain diagnostics
    // without collecting them, even when the parent has no visible console.
    proc.stderr?.on('error', () => finish(503)).resume()
    proc.on('error', () => finish(503))
    proc.stdin.on('error', () => finish(503))
    proc.stdout.on('error', () => finish(502))
    proc.stdout.on('data', (chunk: Buffer) => {
      if (settled) return
      size += chunk.length
      if (size > max) finish(502)
      else chunks.push(chunk)
    })
    proc.once('close', (code) => finish(code === 0 ? undefined : 503))
    signal.addEventListener('abort', abort, { once: true })
    if (signal.aborted) abort()
    else {
      try {
        proc.stdin.end(input, 'ascii')
      } catch {
        finish(503)
      }
    }
  })
}

export async function windowsSpeech(path: Operation, body: unknown, signal: AbortSignal): Promise<Response> {
  if (path !== 'status' && path !== 'asr' && path !== 'tts') return fail(404)
  if (signal.aborted) return fail(499)
  if (active.has(path)) return fail(429)
  let input: string | Failure
  try {
    input = prepare(path, body)
  } catch {
    return fail(422)
  }
  if (typeof input === 'number') return fail(input)
  const root = process.env.SystemRoot
  if (
    process.platform !== 'win32' ||
    !root ||
    !/^[a-z]:\\/i.test(root) ||
    /[\x00-\x1f;<>:"|?*/]/.test(root.slice(2)) ||
    root.split('\\').includes('..')
  )
    return fail(503)
  active.add(path)
  try {
    return await run(path, input, root, signal)
  } catch {
    return fail(503)
  } finally {
    active.delete(path)
  }
}
