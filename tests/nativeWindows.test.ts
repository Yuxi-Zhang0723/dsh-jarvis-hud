import assert from 'node:assert/strict'
import childProcess from 'node:child_process'
import { EventEmitter, getEventListeners } from 'node:events'
import { win32 } from 'node:path'
import { PassThrough } from 'node:stream'
import test, { type TestContext } from 'node:test'
import { windowsSpeech } from '../src/nativeWindows'

const windows = process.platform === 'win32'
const signal = () => new AbortController().signal
const speech = { language: 'en-GB', rate: 1, text: 'Ready.' }

// PCM samples are synthetic and include bytes that must survive a binary pipe.
function wav(pcm = Buffer.from([0, 0, 13, 10, 26, 0]), rate = 16000) {
  const data = Buffer.alloc(pcm.length + 44)
  data.write('RIFF', 0)
  data.writeUInt32LE(data.length - 8, 4)
  data.write('WAVEfmt ', 8)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(rate, 24)
  data.writeUInt32LE(rate * 2, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write('data', 36)
  data.writeUInt32LE(pcm.length, 40)
  pcm.copy(data, 44)
  return data
}
const recording = { language: 'zh-CN', audio: wav().toString('base64') }

class ProcessFixture extends EventEmitter {
  stdin = new PassThrough()
  stdout = new PassThrough()
  exitCode: number | null = null
  signalCode: string | null = null
  killed = false
  input = ''
  constructor(
    readonly file: string,
    readonly args: string[],
    readonly options: childProcess.SpawnOptions,
  ) {
    super()
    this.stdin.on('data', (part) => {
      this.input += part.toString('ascii')
    })
  }
  kill(reason: string) {
    this.killed = true
    this.signalCode = reason
    return true
  }
  complete(bytes: Buffer | string, code = 0) {
    const raw = Buffer.from(bytes)
    this.stdout.emit('data', raw.subarray(0, 3))
    this.stdout.emit('data', raw.subarray(3))
    this.exitCode = code
    this.emit('close', code)
  }
}

function isolate(t: TestContext) {
  // This test file has its own Node process. No real command runs in the fixtures.
  const descriptor = Object.getOwnPropertyDescriptor(process, 'platform')!
  const root = process.env.SystemRoot
  const calls: ProcessFixture[] = []
  t.mock.method(childProcess, 'spawn', (file: string, args: string[], options: childProcess.SpawnOptions) => {
    const proc = new ProcessFixture(file, args, options)
    calls.push(proc)
    return proc
  })
  Object.defineProperty(process, 'platform', { value: 'win32', configurable: true })
  process.env.SystemRoot = 'C:\\Windows'
  t.after(() => {
    Object.defineProperty(process, 'platform', descriptor)
    if (root === undefined) delete process.env.SystemRoot
    else process.env.SystemRoot = root
  })
  return calls
}

test('Windows speech only probes after an explicit, valid status request', async (t) => {
  const calls = isolate(t)
  const input = signal()
  assert.equal(calls.length, 0)
  const pending = windowsSpeech('status', {}, input)
  const proc = calls[0]
  assert.equal(proc.input, '')
  assert.match(proc.args.at(-1)!, /InstalledRecognizers/)
  assert.match(proc.args.at(-1)!, /TwoLetterISOLanguageName/)
  assert.doesNotMatch(proc.args.at(-1)!, /SetInputTo|\.Speak\(/)
  proc.complete(JSON.stringify({ asr: ['zh-CN', 'zh-CN', 'xx'], tts: ['other', 'en-GB'] }))
  const response = await pending
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  assert.deepEqual(await response.json(), { asr: ['zh-CN'], tts: ['en-GB'] })
  assert.equal(getEventListeners(input, 'abort').length, 0)
})

test('plain text, language, audio and payload limits are checked before spawning', async (t) => {
  const calls = isolate(t)
  for (const body of [undefined, null, [], 1, { extra: 'x' }, Object.create({ inherited: true })]) {
    assert.equal((await windowsSpeech('status', body, signal())).status, 422)
  }
  for (const change of [
    { text: '' },
    { text: '  ' },
    { text: 'x'.repeat(501) },
    { text: '[[phoneme]]' },
    { text: '\u0000' },
    { text: '\ud800' },
    { text: 42 },
    { rate: NaN },
    { rate: true },
    { rate: -1 },
    { rate: 2.1 },
    { language: 'zh' },
    { command: 'untrusted' },
  ]) {
    assert.equal((await windowsSpeech('tts', { ...speech, ...change }, signal())).status, 422)
  }
  const stereo = wav()
  stereo.writeUInt16LE(2, 22)
  for (const audio of [
    null,
    'not-base64',
    recording.audio + ' ',
    stereo.toString('base64'),
    wav(Buffer.from([1])).toString('base64'),
    wav(undefined, 22050).toString('base64'),
    wav().subarray(0, -2).toString('base64'),
  ]) {
    assert.equal((await windowsSpeech('asr', { ...recording, audio }, signal())).status, 422)
  }
  assert.equal(
    (await windowsSpeech('asr', { ...recording, audio: 'a'.repeat(1_300_000) }, signal())).status,
    413,
  )
  assert.equal((await windowsSpeech('bad' as 'tts', speech, signal())).status, 404)
  assert.equal((await windowsSpeech('tts', speech, AbortSignal.abort())).status, 499)
  process.env.SystemRoot = 'relative'
  assert.equal((await windowsSpeech('status', {}, signal())).status, 503)
  assert.equal(calls.length, 0)
})

test('fixed PowerShell program, reduced environment and stdin-only synthesis normalize RIFF metadata', async (t) => {
  const calls = isolate(t)
  const text = "你好 '中文' 🎙 $env:FIXTURE"
  const pending = windowsSpeech('tts', { text, rate: 1.5, language: 'zh-CN' }, signal())
  const proc = calls[0]
  assert.equal(proc.file, 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe')
  assert.equal(proc.options.shell, false)
  assert.equal(proc.options.windowsHide, true)
  assert.deepEqual(proc.options.stdio, ['pipe', 'pipe', 'ignore'])
  assert.deepEqual(Object.keys(proc.options.env!).sort(), ['PATH', 'SystemRoot', 'WINDIR'])
  assert.deepEqual(proc.args.slice(0, 4), ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command'])
  assert.match(proc.args.at(-1)!, /SetOutputToWaveStream/)
  assert.doesNotMatch(
    proc.args.join(' '),
    /ExecutionPolicy|Bypass|Invoke-Expression|FIXTURE|SetOutputToDefault/i,
  )
  const job = JSON.parse(proc.input)
  assert.deepEqual(job, { language: 'zh-CN', speed: 5, text: Buffer.from(text).toString('base64') })
  assert.ok(!proc.args.join(' ').includes(job.text))
  const raw = wav(undefined, 22050)
  const data = Buffer.concat([raw.subarray(0, 36), Buffer.from('LIST\x05\0\0\0abcde\0'), raw.subarray(36)])
  data.writeUInt32LE(data.length - 8, 4)
  proc.complete(data)
  const response = await pending
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('content-type'), 'audio/wav')
  assert.equal(response.headers.get('content-length'), String(raw.length))
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), raw)
  const next = windowsSpeech('tts', speech, signal())
  assert.deepEqual(calls[1].args, proc.args)
  calls[1].complete(wav())
  assert.equal((await next).status, 200)
})

test('recognition takes only a validated clip, returns UTF-8 or an empty transcript', async (t) => {
  const calls = isolate(t)
  for (const text of ['短句测试。', '']) {
    const pending = windowsSpeech('asr', recording, signal())
    const proc = calls.at(-1)!
    assert.deepEqual(JSON.parse(proc.input), recording)
    assert.ok(!proc.args.join(' ').includes(recording.audio))
    assert.match(proc.args.at(-1)!, /SetInputToWaveStream/)
    assert.doesNotMatch(proc.args.at(-1)!, /SetInputToDefaultAudioDevice/)
    proc.complete(Buffer.from(text).toString('base64'))
    assert.deepEqual(await (await pending).json(), { text })
  }
})

test('abort, timeout and excess output terminate work and release the per-operation slot', async (t) => {
  const calls = isolate(t)
  const controller = new AbortController()
  const pending = windowsSpeech('tts', speech, controller.signal)
  assert.equal((await windowsSpeech('tts', speech, signal())).status, 429)
  assert.equal(calls.length, 1)
  controller.abort()
  assert.equal((await pending).status, 499)
  assert.equal(calls[0].killed, true)
  assert.equal(calls[0].stdin.destroyed, true)
  assert.equal(calls[0].stdout.destroyed, true)
  assert.equal(getEventListeners(controller.signal, 'abort').length, 0)
  calls[0].emit('close', null)
  const large = windowsSpeech('asr', recording, signal())
  calls[1].stdout.emit('data', Buffer.alloc(30000))
  assert.equal((await large).status, 502)
  assert.equal(calls[1].killed, true)
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const timeout = windowsSpeech('tts', speech, signal())
  t.mock.timers.tick(45001)
  assert.equal((await timeout).status, 504)
  assert.equal(calls[2].killed, true)
})

test('bad output and launch failures never forward native logs', async (t) => {
  const calls = isolate(t)
  const invalid = windowsSpeech('tts', speech, signal())
  calls[0].complete('private engine output')
  assert.equal((await invalid).status, 502)
  const failed = windowsSpeech('asr', recording, signal())
  calls[1].emit('error', new Error('private exception'))
  const result = await failed
  assert.equal(result.status, 503)
  assert.deepEqual(await result.json(), { error: 'windows_voice_unavailable' })
  const broken = windowsSpeech('status', {}, signal())
  calls[2].complete('{bad data')
  assert.equal((await broken).status, 502)
})

test('other platforms remain inactive', { skip: windows }, async (t) => {
  const probe = t.mock.method(childProcess, 'spawn', () => {
    throw Error('unexpected process')
  })
  const status = await windowsSpeech('status', {}, signal())
  assert.equal(status.status, 503)
  assert.equal(probe.mock.callCount(), 0)
})

test(
  'real Windows System.Speech status and in-memory round trip when language packs are installed',
  { skip: !windows, timeout: 110000 },
  async (t) => {
    const root = process.env.SystemRoot!
    const probe = childProcess.spawnSync(
      win32.join(root, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe'),
      [
        '-NoLogo',
        '-NonInteractive',
        '-NoProfile',
        '-Command',
        "$ErrorActionPreference='Stop'; Add-Type -AssemblyName System.Speech",
      ],
      {
        shell: false,
        windowsHide: true,
        timeout: 15000,
        stdio: 'ignore',
        env: { SystemRoot: root, WINDIR: root },
      },
    )
    const response = await windowsSpeech('status', {}, signal())
    if (probe.status !== 0 && response.status === 503) {
      t.skip('Windows PowerShell or System.Speech not installed on this image')
      return
    }
    assert.equal(response.status, 200)
    const status = (await response.json()) as { asr: string[]; tts: string[] }
    assert.ok(Array.isArray(status.tts) && Array.isArray(status.asr))
    for (const entry of [...status.tts, ...status.asr]) assert.ok(entry === 'en-GB' || entry === 'zh-CN')
    const language = status.tts.find((lang) => status.asr.includes(lang)) ?? status.tts[0]
    if (!language) {
      t.diagnostic('Status succeeded. No supported offline voice on this image.')
      return
    }
    const text =
      language === 'en-GB'
        ? 'Hello, this is a test of local speech recognition.'
        : '你好，这是本机语音识别测试。'
    const sound = await windowsSpeech('tts', { language, text, rate: 1 }, signal())
    assert.equal(sound.status, 200)
    const audio = Buffer.from(await sound.arrayBuffer())
    const rate = audio.readUInt32LE(24)
    assert.ok(rate >= 8000 && rate <= 48000)
    assert.ok(audio.length > rate)
    assert.deepEqual(audio, wav(audio.subarray(44), rate))
    t.diagnostic('System.Speech generated PCM16 WAV in memory.')
    if (!status.asr.includes(language)) {
      t.diagnostic('No corresponding offline recognizer on this image.')
      return
    }
    const frames = Math.floor((((audio.length - 44) / 2) * 16000) / rate)
    const pcm = Buffer.alloc(frames * 2)
    for (let i = 0; i < frames; i++)
      pcm.writeInt16LE(audio.readInt16LE(44 + 2 * Math.floor((i * rate) / 16000)), 2 * i)
    const recognition = await windowsSpeech('asr', { language, audio: wav(pcm).toString('base64') }, signal())
    assert.equal(recognition.status, 200)
    const answer = (await recognition.json()) as { text: string }
    assert.equal(typeof answer.text, 'string')
    t.diagnostic('System.Speech accepted the synthetic clip. Nonempty transcript = ' + Boolean(answer.text))
  },
)
