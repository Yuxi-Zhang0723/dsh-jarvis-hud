import { test, type TestContext } from 'node:test'
import assert from 'node:assert/strict'
import { VoiceController, idleVoice, type VoiceAction, type VoiceOptions } from './index'
import { InterruptionGate, VoiceActivity } from './microphone'
import {
  afterWakeWord,
  chooseVoice,
  confidentWake,
  phrases,
  prepareRecognition,
  skinCommand,
  voiceCommand,
  type Recognition,
} from './speech'
import { defaults, type Settings } from '../settings'

class FakeASR implements Recognition {
  static last: FakeASR
  static status = 'available'
  static installed = 0
  static async install(options: { langs: string[]; processLocally: true }) {
    assert.equal(options.processLocally, true)
    this.installed++
    return true
  }
  static async available(options: { langs: string[]; processLocally: true }) {
    assert.equal(options.processLocally, true)
    return this.status
  }
  lang = ''
  processLocally = false
  continuous = false
  interimResults = false
  onresult: Recognition['onresult'] = null
  onerror: Recognition['onerror'] = null
  onend: Recognition['onend'] = null
  aborted = false
  finalized = 0
  stop() {
    this.finalized++
  }
  track?: MediaStreamTrack
  start(track: MediaStreamTrack) {
    this.track = track
    FakeASR.last = this
  }
  abort() {
    this.aborted = true
  }
  say(transcript: string, isFinal = true, confidence = 0.99) {
    const results = [{ isFinal, 0: { transcript, confidence } }] as unknown as SpeechRecognitionResultList
    this.onresult?.({ resultIndex: 0, results })
  }
}

test('ASR requires a real local flag, local pack and no cloud wake', async () => {
  const missing = {
    webkitSpeechRecognition: class extends FakeASR {
      constructor() {
        super()
        Reflect.deleteProperty(this, 'processLocally')
      }
    },
  }
  assert.equal(await prepareRecognition(missing, 'zh-CN', false, false), undefined)
  assert.equal(await prepareRecognition(missing, 'en-GB', true, true), undefined)
  assert.equal((await prepareRecognition(missing, 'en-GB', false, true))?.local, false)
  const unready = {
    SpeechRecognition: class extends FakeASR {
      static status = 'downloadable'
    },
  }
  assert.equal(await prepareRecognition(unready, 'zh-CN', true, true), undefined)
  assert.equal(await prepareRecognition(unready, 'zh-CN', false, false), undefined)
  const ok = await prepareRecognition({ SpeechRecognition: FakeASR }, 'en-GB', true, true)
  assert.equal(ok?.local, true)
  assert.equal(ok?.recognizer.processLocally, true)
  assert.equal(ok?.recognizer.continuous, true)
})

test('Web Speech voice selection never silently falls back to the default service', () => {
  const remote = { name: 'Daniel', lang: 'en-GB', localService: false }
  const british = { ...remote, localService: true }
  const american = { name: 'Alice', lang: 'en-US', localService: true }
  assert.equal(chooseVoice([remote], 'en-GB', false), undefined)
  assert.equal(chooseVoice([remote], 'en-GB', true), remote)
  assert.equal(chooseVoice([remote, american], 'en-GB', true), american)
  assert.equal(chooseVoice([remote, american, british], 'en-GB', false), british)
  assert.equal(chooseVoice([remote, american, british], 'zh-CN', true), undefined)
  const text = '汉'.repeat(139) + '🌐' + 'a'.repeat(20)
  assert.equal([...phrases(text)].join(''), text)
})

test('wake matching is anchored and only complete UI commands are consumed', () => {
  assert.equal(afterWakeWord('hi, Jarvis'), undefined)
  assert.equal(afterWakeWord('jarvis2'), undefined)
  assert.equal(afterWakeWord('Jarvis!'), '')
  assert.equal(afterWakeWord('贾维斯，关闭 HUD。'), '关闭 HUD。')
  assert.deepEqual(skinCommand('关闭 HUD。'), { hud: false })
  assert.deepEqual(skinCommand('Turn on the reactor!'), { reactor: true })
  assert.deepEqual(skinCommand('开启发光效果'), { glow: true })
  assert.equal(skinCommand('为什么需要关闭 HUD？'), undefined)
  assert.equal(skinCommand('disable constructor'), undefined)
})

class FakePlayback extends EventTarget {
  stoppedAt?: number
  stop(time: number) {
    this.stoppedAt = time
  }
  disconnected = false
  static last?: FakePlayback
  onended: (() => void) | null = null
  connect(node: AudioNode) {
    return node
  }
  start() {
    FakePlayback.last = this
  }
  disconnect() {
    this.disconnected = true
  }
}

class FakeAudio {
  static ramp?: [number, number]
  async decodeAudioData() {
    return {}
  }
  createBufferSource() {
    return new FakePlayback()
  }

  static amplitude = 0
  static chirps = 0
  static closed = 0
  state = 'running'
  currentTime = 0
  async resume() {}
  async close() {
    FakeAudio.closed++
  }
  createMediaStreamSource() {
    return { connect() {}, disconnect() {} }
  }
  createAnalyser() {
    return {
      fftSize: 0,
      disconnect() {},
      getByteTimeDomainData(out: Uint8Array) {
        out.fill(128 + FakeAudio.amplitude)
      },
    }
  }
  createOscillator() {
    return {
      frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
      connect(node: AudioNode) {
        return node
      },
      disconnect() {},
      start() {
        FakeAudio.chirps++
      },
      stop() {},
    }
  }
  createGain() {
    return {
      connect() {},
      disconnect() {},
      gain: {
        setValueAtTime() {},
        linearRampToValueAtTime(value: number, time: number) {
          FakeAudio.ramp = [value, time]
        },
        exponentialRampToValueAtTime() {},
      },
    }
  }
}

function scope(t: TestContext, overrides: Partial<Settings> = {}, options: Partial<VoiceOptions> = {}) {
  const actions: VoiceAction[] = []
  const settings = { ...defaults, voice: true, pause: 0, pauseEn: 0, ...overrides }
  const sent: string[] = []
  const fallbacks: string[] = []
  const lines: SpeechSynthesisUtterance[] = []
  const requests: MediaStreamConstraints[] = []
  FakePlayback.last = undefined
  FakeAudio.ramp = undefined
  FakeAudio.amplitude = FakeAudio.chirps = FakeAudio.closed = 0
  const flags = { stopped: false, scans: 0, requests: 0, spoken: 0, cancelled: 0 }
  const state = { current: idleVoice }
  const track = {
    stop: () => {
      flags.stopped = true
    },
    readyState: 'live',
  }
  const stream = { getTracks: () => [track], getAudioTracks: () => [track] }
  const doc = Object.assign(new EventTarget(), { hidden: false, hasFocus: () => true })
  const synth = Object.assign(new EventTarget(), {
    getVoices: () => [{ lang: 'zh-CN', name: 'Local', localService: true }],
    speak: (line: SpeechSynthesisUtterance) => {
      lines.push(line)
      flags.spoken++
    },
    cancel: () => {
      flags.cancelled++
    },
  })
  const win = Object.assign(new EventTarget(), {
    isSecureContext: true,
    SpeechRecognition: FakeASR,
    speechSynthesis: synth,
    SpeechSynthesisUtterance: class {
      constructor(public text: string) {}
    },
  })
  const mediaDevices = Object.assign(new EventTarget(), {
    getUserMedia: async (constraints: MediaStreamConstraints) => {
      requests.push(constraints)
      flags.requests++
      return stream
    },
  })
  const globals = {
    document: doc,
    navigator: { mediaDevices },
    window: win,
    AudioContext: FakeAudio,
    SpeechSynthesisUtterance: win.SpeechSynthesisUtterance,
  }
  t.after(() => {
    controller.dispose()
    // Each fixture represents its own browser page. Drain any output fades.
    win.dispatchEvent(new Event('pagehide'))
  })
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  const controller = new VoiceController({
    command: (action) => actions.push(action),
    settings: () => settings,
    fallback: (message) => fallbacks.push(message),
    send: (text) => {
      sent.push(text)
      return true
    },
    patch: (patch) => Object.assign(settings, patch),
    scan: () => flags.scans++,
    update: (next) => {
      state.current = next
    },
    ...options,
  })
  return {
    actions,
    controller,
    settings,
    sent,
    flags,
    state,
    win,
    doc,
    mediaDevices,
    stream,
    fallbacks,
    lines,
    requests,
  }
}

test('wake ignores non-keywords and interim text, then releases audio before confirmation', async (t) => {
  const { controller, state, flags, sent } = scope(t)
  await controller.start(true)
  const recognition = FakeASR.last
  recognition.say('hello')
  recognition.say('Jarvis', false)
  assert.equal(state.current.phase, 'wake')
  recognition.say('Jarvis')
  assert.equal(flags.scans, 1)
  recognition.say('你好')
  assert.equal(state.current.phase, 'confirm')
  assert.equal(state.current.draft, '你好')
  assert.equal(flags.stopped, true)
  assert.deepEqual(sent, [])
  await Promise.all([controller.confirm(), controller.confirm()])
  assert.deepEqual(sent, ['你好'])
  assert.equal(state.current.draft, '')
})

test('auto-send is single-shot and does not submit skin controls', async (t) => {
  const { controller, settings, sent } = scope(t, { autoSend: true })
  await controller.start()
  FakeASR.last.say('关闭 HUD')
  assert.equal(settings.hud, false)
  assert.deepEqual(sent, [])
  await controller.start()
  FakeASR.last.say('天气如何')
  FakeASR.last.say('再来一次')
  assert.deepEqual(sent, ['天气如何'])
})

test('blur, preferences changes and disposal invalidate outstanding work', async (t) => {
  const { controller, settings, win, state, sent } = scope(t)
  await controller.start()
  FakeASR.last.say('a draft')
  win.dispatchEvent(new Event('blur'))
  assert.equal(state.current.draft, '')
  await controller.confirm()
  assert.deepEqual(sent, [])
  await controller.start(true)
  settings.cloudAsr = true
  controller.sync()
  assert.equal(FakeASR.last.aborted, true)
  await controller.start()
  controller.dispose()
  FakeASR.last.say('should not send')
  assert.equal(FakeASR.last.aborted, true)
  assert.deepEqual(sent, [])
})

test('late microphone permission cannot leave a live track after cancellation', async (t) => {
  const { controller, mediaDevices, stream, flags } = scope(t)
  let grant!: () => void
  const waiting = new Promise<void>((resolve) => {
    grant = resolve
  })
  mediaDevices.getUserMedia = async () => {
    flags.requests++
    await waiting
    return stream
  }
  const task = controller.start()
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(flags.requests, 1)
  controller.dispose()
  grant()
  await task
  assert.equal(flags.stopped, true)
})

test('TTS stops wake listening, marks synthetic wave, and cleans up once', async (t) => {
  const { controller, settings, state, flags } = scope(t)
  controller.reply('关闭 HUD')
  assert.equal(flags.spoken, 0)
  settings.autoRead = true
  controller.sync()
  await controller.start(true)
  controller.reply('关闭 HUD')
  assert.equal(flags.stopped, true)
  assert.equal(settings.hud, true)
  assert.equal(flags.spoken, 1)
  assert.equal(state.current.wave, 'simulated')
  controller.stop()
  controller.stop()
  assert.equal(flags.cancelled, 1)
})

test('no silent language installation or microphone access from the install action', async (t) => {
  const { controller, flags } = scope(t)
  assert.equal(FakeASR.installed, 0)
  await controller.installLanguage()
  assert.equal(FakeASR.installed, 1)
  assert.equal(flags.requests, 0)
})

test('voice disabled and unsupported local pack never request microphone access', async (t) => {
  const { controller, flags, settings, win } = scope(t, { voice: false })
  await controller.start()
  assert.equal(flags.requests, 0)
  settings.voice = true
  controller.sync()
  win.SpeechRecognition = class extends FakeASR {
    static status = 'unavailable'
  }
  await controller.start()
  assert.equal(flags.requests, 0)
  settings.cloudAsr = true
  controller.sync()
  await controller.start(true)
  assert.equal(flags.requests, 0)
  await controller.start(false)
  assert.equal(flags.requests, 1)
})

test('never use system synthesis as an implicit fallback for a missing local bridge', (t) => {
  const { controller, state, flags } = scope(t, { tts: 'bridge', cloudTts: true })
  controller.preview()
  assert.equal(state.current.phase, 'error')
  assert.equal(flags.spoken, 0)
})

test('a late voiceschanged event cannot resume playback after cancellation', (t) => {
  const { controller, win, flags } = scope(t)
  const synth = win.speechSynthesis
  const previous = synth.getVoices
  synth.getVoices = () => []
  controller.preview()
  controller.stop()
  synth.getVoices = previous
  synth.dispatchEvent(new Event('voiceschanged'))
  assert.equal(flags.spoken, 0)
  synth.getVoices = () => []
  controller.preview()
  synth.getVoices = previous
  synth.dispatchEvent(new Event('voiceschanged'))
  assert.equal(flags.spoken, 1)
})

test('a reply arriving before prompt acknowledgement plays once and survives late acknowledgement', async (t) => {
  const { controller, flags, state, sent } = scope(t, { autoRead: true })
  await controller.start()
  FakeASR.last.say('short question')
  const ack = controller.confirm()
  assert.equal(state.current.phase, 'sending')
  controller.reply('quick response')
  await ack
  assert.equal(state.current.phase, 'speaking')
  assert.equal(flags.spoken, 1)
  assert.deepEqual(sent, ['short question'])
})

test('a manually selected cloud voice never overrides the local-only gate', (t) => {
  const { controller, flags, state, win } = scope(t, { systemVoice: 'chosen' })
  win.speechSynthesis.getVoices = () => [
    { voiceURI: 'chosen', lang: 'zh-CN', name: 'Remote', localService: false },
  ]
  controller.preview()
  assert.equal(flags.spoken, 0)
  assert.equal(state.current.phase, 'error')
})

test('wake threshold is bounded and rejects absent or invalid confidence', async (t) => {
  assert.equal(confidentWake(0.35, 1), true)
  assert.equal(confidentWake(0.34, 1), false)
  assert.equal(confidentWake(0.94, 0), false)
  assert.equal(confidentWake(0.95, 0), true)
  for (const invalid of [0, -1, NaN, 1.01, Infinity, undefined])
    assert.equal(confidentWake(invalid, 1), false)
  const { controller, state, flags } = scope(t, { wakeSensitivity: 0.5, sound: false })
  await controller.start(true)
  FakeASR.last.say('Jarvis', true, 0.64)
  assert.equal(state.current.phase, 'wake')
  assert.equal(flags.scans, 0)
  FakeASR.last.say('Jarvis', true, 0.65)
  assert.equal(state.current.phase, 'listening')
  assert.equal(flags.scans, 1)
  assert.equal(FakeAudio.chirps, 0)
})

test('a microphone denial triggers fallback without trying the cloud', async (t) => {
  const { controller, mediaDevices, fallbacks, state, flags } = scope(t, { cloudAsr: true })
  mediaDevices.getUserMedia = async () => {
    throw new DOMException('denied', 'NotAllowedError')
  }
  await controller.start(true)
  assert.equal(fallbacks.length, 1)
  assert.equal(state.current.phase, 'error')
  assert.equal(FakeAudio.closed, 1)
  assert.equal(flags.spoken, 0)
})

test('the recognizer receives only the plugin track and a denied service stops all tracks', async (t) => {
  const { controller, requests, stream, flags, fallbacks } = scope(t, { noiseSuppression: true })
  await controller.start()
  assert.equal(FakeASR.last.track, stream.getAudioTracks()[0])
  assert.deepEqual(requests, [
    { audio: { echoCancellation: true, autoGainControl: false, noiseSuppression: true }, video: false },
  ])
  FakeASR.last.onerror?.({ error: 'not-allowed' })
  assert.equal(fallbacks.length, 1)
  assert.equal(flags.stopped, true)
  assert.equal(FakeASR.last.aborted, true)
})

test('an unsupported audio track never triggers a zero-argument recognition retry', async (t) => {
  const { controller, win, flags, state } = scope(t, { cloudAsr: true })
  let attempts = 0
  win.SpeechRecognition = class extends FakeASR {
    start(track: MediaStreamTrack) {
      assert.ok(track)
      attempts++
      throw new DOMException('invalid input', 'InvalidStateError')
    }
  }
  await controller.start()
  assert.equal(attempts, 1)
  assert.equal(flags.stopped, true)
  assert.equal(state.current.phase, 'error')
})

test('scan cues have a bounded lifetime, honor sound and never request a microphone', (t) => {
  const { controller, flags, settings } = scope(t, { sound: false, voice: false })
  controller.scanTone()
  assert.equal(FakeAudio.chirps, 0)
  settings.sound = true
  controller.sync()
  controller.scanTone()
  controller.scanTone()
  assert.equal(FakeAudio.chirps, 1)
  controller.dispose()
  assert.equal(FakeAudio.closed, 1)
  assert.equal(flags.requests, 0)
})

test('RMS gate rejects impulses, silence and non-finite data', () => {
  const gate = new InterruptionGate()
  for (const rms of [0.9, 0.1, NaN, 0, 0.01, 0.4, 0.5, 0.6, 0.5]) assert.equal(gate.push(rms), false)
  assert.equal(gate.push(0.2), true)
})

function beginLine(line: SpeechSynthesisUtterance) {
  line.onstart?.({} as SpeechSynthesisEvent)
}

test('playback without interruption permission never requests a microphone', (t) => {
  const { controller, flags, lines } = scope(t, { bargeIn: false })
  controller.preview()
  beginLine(lines[0])
  assert.equal(flags.requests, 0)
  controller.stop()
})

test('local RMS interrupts playback and stops its track without sending a transcript', async (t) => {
  const { controller, lines, flags, state, sent } = scope(t, { bargeIn: true, cloudAsr: true })
  controller.preview()
  assert.equal(flags.requests, 0)
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(state.current.wave, 'live')
  assert.equal(flags.requests, 1)
  FakeAudio.amplitude = 48
  const wave = new Uint8Array(16)
  controller.samples(wave)
  assert.ok(wave.every((byte) => byte === 176))
  for (let i = 0; i < 20 && !flags.stopped; i++) await new Promise((resolve) => setTimeout(resolve, 35))
  assert.equal(flags.stopped, true)
  assert.equal(FakeAudio.closed, 1)
  assert.equal(flags.cancelled, 1)
  assert.equal(state.current.phase, 'idle')
  assert.deepEqual(sent, [])
})

test('a playback monitor releases on blur or disposal and cannot re-arm', async (t) => {
  const { controller, win, flags, lines } = scope(t, { bargeIn: true })
  controller.preview()
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  win.dispatchEvent(new Event('blur'))
  assert.equal(flags.stopped, true)
  assert.equal(FakeAudio.closed, 1)
  beginLine(lines[0])
  controller.dispose()
  assert.equal(flags.requests, 1)
  assert.equal(flags.cancelled, 1)
})

test('end of playback cannot leave a pending interruption permission grant live', async (t) => {
  const { controller, settings, mediaDevices, stream, flags, lines, state } = scope(t, { bargeIn: true })
  let grant!: () => void
  const waiting = new Promise<void>((resolve) => {
    grant = resolve
  })
  mediaDevices.getUserMedia = async () => {
    await waiting
    return stream
  }
  controller.preview()
  beginLine(lines[0])
  lines[0].onend?.({} as SpeechSynthesisEvent)
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(state.current.phase, 'idle')
  grant()
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(flags.stopped, true)
  assert.equal(settings.bargeIn, true)
  assert.equal(flags.cancelled, 0)
})

test('interruption permission denial also calls the host fallback', async (t) => {
  const { controller, mediaDevices, fallbacks, lines, flags } = scope(t, { bargeIn: true })
  mediaDevices.getUserMedia = async () => {
    throw new DOMException('denied', 'NotAllowedError')
  }
  controller.preview()
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(fallbacks.length, 1)
  assert.equal(flags.cancelled, 1)
})

test('collapsed controls cannot trigger a background interruption microphone', (t) => {
  const { controller, lines, flags } = scope(t, { bargeIn: true, collapsed: true })
  controller.preview()
  beginLine(lines[0])
  assert.equal(flags.requests, 0)
})

test('pausing a monitored utterance stops its microphone without a second prompt', async (t) => {
  const { controller, lines, flags, state } = scope(t, { bargeIn: true })
  controller.preview()
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  lines[0].onpause?.({} as SpeechSynthesisEvent)
  assert.equal(flags.stopped, true)
  assert.equal(flags.requests, 1)
  assert.equal(state.current.phase, 'idle')
})

test('only a local microphone is sampled for a live waveform and stale samples clear on stop', async (t) => {
  const { controller, state } = scope(t, { bargeIn: false })
  FakeAudio.amplitude = 10
  const out = new Uint8Array(16)
  await controller.start()
  assert.equal(state.current.wave, 'live')
  controller.samples(out)
  assert.ok(out.every((byte) => byte === 138))
  controller.stop()
  controller.samples(out)
  assert.ok(out.every((byte) => byte === 128))
  controller.preview()
  assert.equal(state.current.wave, 'simulated')
  controller.samples(out)
  assert.ok(out.some((byte) => byte !== 138))
})

test('disabling interruption or voice stops an active monitor', async (t) => {
  const { controller, settings, lines, flags, state } = scope(t, { bargeIn: true })
  controller.preview()
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  settings.bargeIn = false
  controller.sync()
  assert.equal(flags.stopped, true)
  assert.equal(state.current.phase, 'idle')
  assert.equal(flags.cancelled, 1)
})

const streaming = { autoRead: true, streamRead: true }

async function endLine(line: SpeechSynthesisUtterance) {
  line.onend?.({} as SpeechSynthesisEvent)
  await new Promise((resolve) => setImmediate(resolve))
}

test('stream emits complete sentences, serializes playback and uses the final tail only once', async (t) => {
  const { controller, lines, state, flags } = scope(t, streaming)
  controller.beginStream()
  controller.stream('这是一')
  assert.equal(lines.length, 0)
  controller.stream('句。下一句。候选')
  assert.deepEqual(
    lines.map((line) => line.text),
    ['这是一句。'],
  )
  controller.finish('这是一句。下一句。最终版本')
  controller.finish('这是一句。下一句。最终版本')
  await endLine(lines[0])
  assert.equal(lines[1].text, '下一句。')
  await endLine(lines[1])
  assert.equal(lines[2].text, '最终版本')
  await endLine(lines[2])
  assert.equal(state.current.phase, 'idle')
  assert.equal(flags.cancelled, 0)
  assert.equal(lines.length, 3)
})

test('stream finishes a short unpunctuated reply and never starts a second copy', async (t) => {
  const { controller, lines, state } = scope(t, streaming)
  controller.stream('partial')
  controller.finish('partial phrase')
  await endLine(lines[0])
  controller.finish('partial phrase')
  assert.deepEqual(
    lines.map((line) => line.text),
    ['partial phrase'],
  )
  assert.equal(state.current.phase, 'idle')
  controller.stream('Next.')
  await endLine(lines[1])
  assert.equal(state.current.wave, 'none')
  controller.finish('Next.')
  assert.equal(state.current.phase, 'idle')
  assert.equal(lines.length, 2)
})

test('a revised spoken prefix or empty final immediately cancels the old voice', (t) => {
  const { controller, lines, flags } = scope(t, streaming)
  controller.beginStream()
  controller.stream('One. Two.')
  controller.finish('Different.')
  assert.equal(flags.cancelled, 1)
  controller.stream('late.')
  controller.beginStream()
  controller.stream('Three.')
  controller.finish('')
  assert.equal(flags.cancelled, 2)
  assert.deepEqual(
    lines.map((line) => line.text),
    ['One.', 'Three.'],
  )
})

test('manual stop, blur and explicit cancellation discard all queued and late deltas', async (t) => {
  const { controller, lines, win, flags } = scope(t, streaming)
  for (const stop of [
    controller.stop,
    () => win.dispatchEvent(new Event('blur')),
    () => controller.cancelStream(),
  ]) {
    controller.beginStream()
    controller.stream('Start. Do not speak.')
    const old = lines.at(-1)!
    stop()
    controller.stream('Late.')
    controller.finish('Start. Do not speak. Late.')
    await endLine(old)
  }
  assert.deepEqual(
    lines.map((line) => line.text),
    ['Start.', 'Start.', 'Start.'],
  )
  assert.equal(flags.cancelled, 3)
})

test('stream consent is independent from completed-reply and cloud permissions', (t) => {
  const { controller, lines, settings, flags } = scope(t, { autoRead: true })
  controller.beginStream()
  controller.stream('No streaming.')
  controller.finish('No streaming.')
  assert.equal(lines.length, 0)
  controller.reply('Completed only.')
  assert.equal(lines[0].text, 'Completed only.')
  settings.streamRead = true
  controller.sync()
  controller.beginStream()
  controller.stream('Granted. Extra.')
  settings.streamRead = false
  controller.sync()
  assert.equal(flags.cancelled, 2)
  controller.finish('Granted. Extra.')
  assert.deepEqual(
    lines.map((line) => line.text),
    ['Completed only.', 'Granted.'],
  )
})

test('cancelling an old stream cannot abort a new microphone or pending confirmation', async (t) => {
  const { controller, state, lines, sent } = scope(t, streaming)
  controller.beginStream()
  controller.stream('Playing.')
  await controller.start()
  controller.cancelStream()
  assert.equal(state.current.phase, 'listening')
  FakeASR.last.say('new text')
  controller.stream('late.')
  controller.finish('Playing. late.')
  assert.equal(state.current.phase, 'confirm')
  assert.equal(lines.length, 1)
  assert.equal(sent.length, 0)
})

test('stream gap releases its interruption mic, a subsequent segment can play once', async (t) => {
  const { controller, flags, lines, state } = scope(t, { ...streaming, bargeIn: true })
  controller.beginStream()
  controller.stream('Part one.')
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(state.current.wave, 'live')
  await endLine(lines[0])
  assert.equal(flags.stopped, true)
  assert.equal(state.current.wave, 'none')
  controller.stream(' Part two.')
  controller.finish('Part one. Part two.')
  await endLine(lines[1])
  assert.equal(lines.length, 2)
  assert.equal(state.current.phase, 'idle')
})

test('stream never plays an out-of-bounds tail or a cancelled bridge response', async (t) => {
  let resolve!: (blob: Blob) => void
  let signal: AbortSignal | undefined
  const { controller, state, flags } = scope(
    t,
    { ...streaming, tts: 'bridge' },
    {
      bridge: async (_text, options) => {
        signal = options.signal
        return new Promise((r) => {
          resolve = r
        })
      },
    },
  )
  controller.beginStream()
  controller.stream('First sentence.')
  controller.stream('x'.repeat(65536))
  assert.equal(signal?.aborted, true)
  resolve(new Blob(['fake']))
  await new Promise((r) => setImmediate(r))
  assert.equal(state.current.phase, 'idle')
  assert.equal(flags.spoken, 0)
})

test('VAD needs sustained speech before the configured period of silence', () => {
  const detector = new VoiceActivity(0.08, 600)
  assert.equal(detector.push(0, 1000), false)
  assert.equal(detector.push(0.3, 1040), false)
  assert.equal(detector.push(0, 2000), false)
  for (const now of [2040, 2080, 2120]) assert.equal(detector.push(0.09, now), false)
  assert.equal(detector.push(0.06, 2719), false)
  assert.equal(detector.push(0.06, 2720), true)
})

test('VAD releases the input after speech, preserving a late final ASR result', async (t) => {
  const { controller, state, flags } = scope(t, {
    sound: false,
    vad: true,
    vadSilence: 400,
    vadThreshold: 0.05,
  })
  await controller.start()
  const recognition = FakeASR.last
  FakeAudio.amplitude = 30
  await new Promise((resolve) => setTimeout(resolve, 200))
  FakeAudio.amplitude = 0
  for (let i = 0; i < 30 && !flags.stopped; i++) await new Promise((resolve) => setTimeout(resolve, 30))
  assert.equal(flags.stopped, true)
  assert.equal(recognition.finalized, 1)
  recognition.say('synthetic')
  assert.equal(state.current.draft, 'synthetic')
  assert.equal(state.current.phase, 'confirm')
})

async function interrupt(lines: SpeechSynthesisUtterance[], flags: { cancelled: number }) {
  beginLine(lines.at(-1)!)
  FakeAudio.amplitude = 48
  for (let i = 0; i < 30 && !flags.cancelled; i++) await new Promise((resolve) => setTimeout(resolve, 30))
  FakeAudio.amplitude = 0
  assert.equal(flags.cancelled, 1)
}

test('an interruption can receive one local command but never automatically submit it', async (t) => {
  const { controller, state, lines, flags, sent } = scope(t, {
    ...streaming,
    bargeIn: true,
    listenAfterBreak: true,
    autoSend: true,
    cloudAsr: true,
    sound: true,
  })
  controller.beginStream()
  controller.stream('Partial. Pending.')
  await interrupt(lines, flags)
  for (let i = 0; i < 20 && state.current.phase !== 'listening'; i++)
    await new Promise((r) => setTimeout(r, 20))
  assert.equal(state.current.phase, 'listening')
  assert.equal(FakeAudio.chirps, 1)
  assert.equal(FakeASR.last.processLocally, true)
  controller.stream('Another delta.')
  FakeASR.last.say('review this')
  controller.finish('Partial. Pending. Another delta.')
  assert.equal(lines.length, 1)
  assert.equal(sent.length, 0)
  assert.equal(state.current.phase, 'confirm')
  await controller.confirm()
  assert.deepEqual(sent, ['review this'])
})

test('an unavailable local pack cannot send interruption audio to a cloud recognizer', async (t) => {
  const { controller, state, win, flags, lines } = scope(t, {
    bargeIn: true,
    listenAfterBreak: true,
    cloudAsr: true,
    sound: false,
  })
  win.SpeechRecognition = class extends FakeASR {
    static status = 'unavailable'
  }
  controller.preview()
  await interrupt(lines, flags)
  assert.equal(flags.requests, 1)
  assert.equal(state.current.phase, 'error')
  assert.match(state.current.message, /已打断/)
})

test('UI voice commands always route to host callbacks rather than transcription submission', async (t) => {
  const { controller, sent, actions } = scope(t, { autoSend: true })
  for (const command of [
    '向上滚动',
    'Scroll down.',
    '回到顶部',
    '滚动到底部',
    '发送上屏草稿',
    '清空当前会话',
  ]) {
    await controller.start()
    FakeASR.last.say(command)
  }
  assert.deepEqual(actions, ['scrollUp', 'scrollDown', 'top', 'bottom', 'sendDraft', 'clear'])
  assert.equal(voiceCommand('请解释清空当前会话是什么意思'), undefined)
  assert.equal(voiceCommand('send the draft'), 'sendDraft')
  assert.deepEqual(sent, [])
})

test('web mode ignores auto-send and fills the composer only after confirmation', async (t) => {
  const { controller, state, sent } = scope(t, { autoSend: true }, { web: true })
  await controller.start()
  FakeASR.last.say('test web draft')
  assert.equal(state.current.phase, 'confirm')
  assert.match(state.current.message, /填入网页输入框/)
  assert.deepEqual(sent, [])
  await controller.confirm()
  assert.deepEqual(sent, ['test web draft'])
  assert.match(state.current.message, /尚未发送/)
})

test('a false interruption cannot execute even a local action before confirmation', async (t) => {
  let interrupted = 0
  const { controller, lines, flags, settings, state, sent, actions } = scope(
    t,
    {
      bargeIn: true,
      listenAfterBreak: true,
      sound: false,
      autoSend: true,
    },
    {
      interrupted: () => {
        interrupted++
      },
    },
  )
  controller.preview()
  await interrupt(lines, flags)
  FakeASR.last.say('关闭 HUD')
  assert.equal(interrupted, 1)
  assert.equal(state.current.reviewAction, true)
  assert.equal(settings.hud, true)
  assert.deepEqual(sent, [])
  assert.deepEqual(actions, [])
  await controller.confirm()
  assert.equal(settings.hud, false)
  assert.deepEqual(sent, [])
})

test('a pending post-interruption host action cannot survive blur', async (t) => {
  const { controller, lines, flags, state, sent, actions, win } = scope(t, {
    bargeIn: true,
    listenAfterBreak: true,
    sound: false,
    autoSend: true,
  })
  controller.preview()
  await interrupt(lines, flags)
  FakeASR.last.say('清空当前会话')
  assert.equal(state.current.reviewAction, true)
  assert.deepEqual(actions, [])
  win.dispatchEvent(new Event('blur'))
  await controller.confirm()
  assert.deepEqual(actions, [])
  assert.deepEqual(sent, [])
})

test('web mode cannot invoke an external bridge even if one was injected', (t) => {
  let bridgeCalls = 0
  const { controller, state } = scope(
    t,
    { tts: 'bridge' },
    {
      web: true,
      bridge: async () => {
        bridgeCalls++
        return new Blob(['fake'])
      },
    },
  )
  controller.preview()
  assert.equal(bridgeCalls, 0)
  assert.equal(state.current.phase, 'error')
})

test('streaming never stacks microphone prompts or keeps a late grant', async (t) => {
  const { controller, mediaDevices, stream, flags, lines } = scope(t, { ...streaming, bargeIn: true })
  let resolve!: () => void
  const permission = new Promise<void>((grant) => {
    resolve = grant
  })
  mediaDevices.getUserMedia = async () => {
    flags.requests++
    await permission
    return stream
  }
  controller.beginStream()
  controller.stream('One. Two.')
  beginLine(lines[0])
  await endLine(lines[0])
  beginLine(lines[1])
  assert.equal(flags.requests, 1)
  resolve()
  await new Promise((r) => setImmediate(r))
  assert.equal(flags.stopped, true)
  controller.stop()
  assert.equal(flags.requests, 1)
})

test('switching languages respects each local voice, rate, pitch and a shared volume cap', async (t) => {
  const { controller, win, lines, flags } = scope(
    t,
    { ...streaming, rate: 0.75, rateEn: 1.15, pitch: 0.8, pitchEn: 1.05, systemVoice: 'a' },
    {
      voiceFor: (language) => (language === 'en-GB' ? 'c' : undefined),
    },
  )
  win.speechSynthesis.getVoices = () => [
    { lang: 'zh-CN', localService: true, name: 'A', voiceURI: 'a' },
    { lang: 'en-GB', localService: true, name: 'Daniel', voiceURI: 'b' },
    { lang: 'en-GB', localService: true, name: 'Chris', voiceURI: 'c' },
  ]
  controller.beginStream()
  controller.stream('早上好。Good morning.')
  controller.finish('早上好。Good morning.')
  await endLine(lines[0])
  assert.deepEqual(
    lines.map((l) => [l.lang, l.rate, l.pitch, l.voice?.name]),
    [
      ['zh-CN', 0.75, 0.8, 'A'],
      ['en-GB', 1.15, 1.05, 'Chris'],
    ],
  )
  assert.equal(flags.requests, 0)
  await endLine(lines[1])
})

test('a language switch cannot silently select an alternate cloud voice', async (t) => {
  const { controller, win, lines } = scope(
    t,
    { autoRead: true, cloudTts: true },
    { voiceFor: () => 'remote' },
  )
  win.speechSynthesis.getVoices = () => [
    { lang: 'zh-CN', localService: true, name: 'Local', voiceURI: 'local' },
    { lang: 'en-GB', localService: false, name: 'Cloud', voiceURI: 'remote' },
  ]
  controller.reply('你好。Thank you.')
  await endLine(lines[0])
  assert.equal(lines[1].voice?.localService, true)
})

test('bilingual pause is applied between phrases, cancelled on blur and never holds microphone tracks', async (t) => {
  const { controller, lines, flags, state, win } = scope(t, { ...streaming, bargeIn: true, pause: 120 })
  controller.beginStream()
  controller.stream('第一句。第二句。')
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  await endLine(lines[0])
  assert.equal(lines.length, 1)
  assert.equal(flags.stopped, true)
  assert.equal(state.current.wave, 'none')
  win.dispatchEvent(new Event('blur'))
  await new Promise((resolve) => setTimeout(resolve, 150))
  assert.equal(lines.length, 1)
  assert.equal(flags.requests, 1)
})

test('completed replies also honor language-specific punctuation delays', async (t) => {
  const { controller, lines } = scope(t, { autoRead: true, pauseEn: 75 })
  controller.reply('First. Second.')
  await endLine(lines[0])
  assert.equal(lines.length, 1)
  for (let i = 0; i < 10 && lines.length < 2; i++) await new Promise((resolve) => setTimeout(resolve, 20))
  assert.equal(lines[1].text, 'Second.')
  await endLine(lines[1])
})

test('mute stops speech, stays latched across stream tail and leaves dictation and cues available', async (t) => {
  const { controller, settings, flags, lines, state } = scope(t, { ...streaming, sound: true })
  controller.beginStream()
  controller.stream('First. More.')
  settings.muted = true
  controller.sync()
  assert.equal(flags.cancelled, 1)
  controller.preview()
  controller.reply('Late.')
  controller.confirmTone()
  assert.equal(FakeAudio.chirps, 1)
  await controller.start()
  assert.equal(state.current.phase, 'listening')
  settings.muted = false
  controller.sync()
  assert.equal(FakeASR.last.aborted, false)
  FakeASR.last.say('示例文本')
  controller.finish('First. More.')
  assert.equal(lines.length, 1)
  assert.equal(state.current.draft, '示例文本')
})

test('spoken wake acknowledgement closes the old microphone and re-arms one local instruction only', async (t) => {
  const events: string[] = []
  const { controller, flags, state, lines, sent } = scope(
    t,
    { localReply: true, sound: false, bargeIn: true, cloudAsr: true },
    { event: (k) => events.push(k) },
  )
  await controller.start(true)
  const previous = FakeASR.last
  previous.say('Jarvis')
  assert.equal(previous.aborted, true)
  assert.equal(flags.stopped, true)
  assert.equal(lines[0].text, '我在。')
  beginLine(lines[0])
  assert.equal(flags.requests, 1)
  await endLine(lines[0])
  assert.equal(flags.requests, 2)
  assert.notEqual(FakeASR.last, previous)
  assert.equal(FakeASR.last.processLocally, true)
  assert.equal(FakeASR.last.continuous, false)
  assert.equal(state.current.phase, 'listening')
  FakeASR.last.say('普通听写')
  assert.equal(state.current.phase, 'confirm')
  assert.deepEqual(sent, [])
  assert.deepEqual(events, ['wake', 'speak', 'command'])
})

test('a cancelled acknowledgement cannot re-arm its microphone or accept a stale callback', async (t) => {
  const { controller, win, flags, lines } = scope(t, { localReply: true, sound: false })
  await controller.start(true)
  FakeASR.last.say('Jarvis')
  const ended = lines[0].onend!
  win.dispatchEvent(new Event('blur'))
  ended.call(lines[0], {} as SpeechSynthesisEvent)
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(flags.requests, 1)
  assert.equal(flags.cancelled, 1)
})

test('a missing local pack after wake speech cannot redirect to cloud ASR', async (t) => {
  const { controller, win, flags, lines, state } = scope(t, {
    localReply: true,
    sound: false,
    cloudAsr: true,
  })
  await controller.start(true)
  FakeASR.last.say('贾维斯')
  win.SpeechRecognition = class extends FakeASR {
    static status = 'unavailable'
  }
  await endLine(lines[0])
  assert.equal(flags.requests, 1)
  assert.equal(state.current.phase, 'error')
})

test('one-breath wake and UI actions do not add another microphone prompt', async (t) => {
  const { controller, flags, settings, lines } = scope(t, { localReply: true, sound: false, autoSend: true })
  await controller.start(true)
  FakeASR.last.say('Jarvis，关闭 HUD')
  assert.equal(settings.hud, false)
  assert.equal(lines[0].text, '已调整显示设置。')
  await endLine(lines[0])
  assert.equal(flags.requests, 1)
})

test('local replies bypass remote system voices even with manual cloud opt-in', async (t) => {
  const { controller, flags, sent, win, state } = scope(t, {
    localReply: true,
    cloudTts: true,
    autoSend: true,
    sound: false,
  })
  win.speechSynthesis.getVoices = () => [{ lang: 'zh-CN', localService: false, name: 'Remote' }]
  await controller.start()
  FakeASR.last.say('报告状态')
  assert.equal(flags.spoken, 0)
  assert.deepEqual(sent, [])
  assert.equal(state.current.phase, 'error')
  await controller.start()
  assert.equal(state.current.phase, 'listening')
})

test('simulation reports and controls stay local, with no transcript in event payloads', async (t) => {
  const events: unknown[][] = []
  const { controller, state, flags, sent, settings } = scope(
    t,
    { effects: false, autoSend: true, sound: false, volume: 0.95 },
    { event: (...args) => events.push(args) },
  )
  for (const text of ['报告状态', '扫描进度', '调高音量', '调低音量', '静音', '取消静音', '开始扫描']) {
    await controller.start()
    FakeASR.last.say(text)
    if (text === '报告状态' || text === '扫描进度')
      assert.match(state.current.message, /模拟扫描进度百分之64/)
    if (text === '调高音量') assert.equal(settings.volume, 1)
    if (text === '调低音量') assert.equal(settings.volume, 0.9)
    if (text === '静音') assert.equal(settings.muted, true)
    if (text === '取消静音') assert.equal(settings.muted, false)
  }
  assert.deepEqual(sent, [])
  assert.equal(flags.spoken, 0)
  assert.equal(flags.scans, 8)
  assert.equal(events.filter(([key]) => key === 'report').length, 2)
  assert.ok(
    events.every((event) => event.length === 1 && ['wake', 'command', 'report'].includes(event[0] as string)),
  )
})

test('authorized local clips take priority over a bridge and never receive assistant content', async (t) => {
  const lookups: string[] = []
  const bridgeCalls: string[] = []
  const { controller, flags, state } = scope(
    t,
    { localReply: true, sound: false, tts: 'bridge', autoRead: true },
    {
      localClip: (text) => {
        lookups.push(text)
        return new Blob(['synthetic'])
      },
      bridge: async (text) => {
        bridgeCalls.push(text)
        return new Blob(['fixture'])
      },
    },
  )
  await controller.start(true)
  FakeASR.last.say('Jarvis')
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(state.current.phase, 'speaking')
  assert.deepEqual(lookups, ['我在。'])
  assert.deepEqual(bridgeCalls, [])
  FakePlayback.last!.onended?.()
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(flags.requests, 2)
  assert.equal(state.current.phase, 'listening')
  controller.stop()
  controller.reply('我的示例文本。')
  assert.deepEqual(lookups, ['我在。'])
  assert.deepEqual(bridgeCalls, ['我的示例文本。'])
})

test('unmatched clips use the approved bridge with language cues, never cloud fallback on error', async (t) => {
  const params: unknown[] = []
  const events: string[] = []
  const { controller, flags, state } = scope(
    t,
    {
      language: 'en-GB',
      localReply: true,
      sound: false,
      tts: 'bridge',
      cloudTts: true,
      rateEn: 1.35,
      pitchEn: 1.15,
    },
    {
      localClip: () => undefined,
      bridge: async (text, p) => {
        params.push([text, p.language, p.rate, p.pitch])
        throw Error('synthetic provider unavailable')
      },
      event: (k) => events.push(k),
    },
  )
  await controller.start()
  FakeASR.last.say('hello')
  await new Promise((resolve) => setImmediate(resolve))
  assert.deepEqual(params, [['Hello, I am ready.', 'en-GB', 1.35, 1.15]])
  assert.equal(flags.spoken, 0)
  assert.equal(state.current.phase, 'error')
  assert.equal(events.at(-1), 'fault')
  assert.doesNotMatch(state.current.message, /synthetic/)
})

test('a browser-local clip can be cancelled and cannot access the external bridge', async (t) => {
  const { controller, win, flags } = scope(
    t,
    { localReply: true, sound: false },
    { web: true, localClip: () => new Blob(['fixture']) },
  )
  await controller.start(true)
  FakeASR.last.say('Jarvis')
  await new Promise((resolve) => setImmediate(resolve))
  const ended = FakePlayback.last!.onended!
  win.dispatchEvent(new Event('blur'))
  ended()
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(flags.requests, 1)
  assert.equal(FakePlayback.last!.onended, null)
  assert.equal(flags.spoken, 0)
})

test('local playback ramps down in 12 ms while the monitored microphone stops synchronously', async (t) => {
  const { controller, flags, state } = scope(
    t,
    { bargeIn: true, tts: 'bridge' },
    { bridge: async () => new Blob(['fixture']) },
  )
  controller.preview()
  await new Promise((resolve) => setImmediate(resolve))
  const source = FakePlayback.last!
  assert.equal(state.current.wave, 'live')
  assert.equal(flags.stopped, false)
  controller.stop()
  assert.equal(flags.stopped, true)
  assert.equal(source.onended, null)
  assert.equal(source.stoppedAt, 0.012)
  assert.deepEqual(FakeAudio.ramp, [0, 0.012])
  assert.equal(source.disconnected, false)
  assert.equal(FakeAudio.closed, 1)
  source.dispatchEvent(new Event('ended'))
  assert.equal(source.disconnected, true)
  assert.equal(FakeAudio.closed, 2)
  assert.equal(state.current.phase, 'idle')
})

test('local stop closes immediately on scheduling failure and remains idempotent', async (t) => {
  const { controller } = scope(t, { tts: 'bridge' }, { bridge: async () => new Blob(['fixture']) })
  controller.preview()
  await new Promise((resolve) => setImmediate(resolve))
  const source = FakePlayback.last!
  source.stop = () => {
    throw Error('suspended renderer')
  }
  controller.stop()
  controller.dispose()
  source.dispatchEvent(new Event('ended'))
  assert.equal(source.disconnected, true)
  assert.equal(FakeAudio.closed, 1)
})

test('missing ended event and page exit each release a fading context exactly once', async (t) => {
  const { controller, win } = scope(t, { tts: 'bridge' }, { bridge: async () => new Blob(['fixture']) })
  controller.preview()
  await new Promise((resolve) => setImmediate(resolve))
  controller.stop()
  assert.equal(FakeAudio.closed, 0)
  await new Promise((resolve) => setTimeout(resolve, 60))
  assert.equal(FakeAudio.closed, 1)
  controller.preview()
  await new Promise((resolve) => setImmediate(resolve))
  controller.dispose()
  win.dispatchEvent(new Event('pagehide'))
  assert.equal(FakeAudio.closed, 2)
  await new Promise((resolve) => setTimeout(resolve, 60))
  assert.equal(FakeAudio.closed, 2)
})

test('manual local check separates pack states and never requests microphone, downloads or speech', async (t) => {
  const { controller, win, state, flags } = scope(t, { cloudAsr: true })
  const count = FakeASR.installed
  for (const [status, pattern] of [
    ['downloadable', /手动准备/],
    ['downloading', /正在准备/],
    ['unavailable', /不支持离线/],
    ['available', /尚未开启麦克风/],
    ['unexpected', /无法确认/],
  ] as const) {
    win.SpeechRecognition = class extends FakeASR {
      static status = status
    }
    await controller.checkLocal()
    assert.match(state.current.message, pattern)
  }
  assert.equal(FakeASR.installed, count)
  assert.equal(flags.requests, 0)
  assert.equal(flags.spoken, 0)
})

test('recognition policy denial is not mistaken for microphone denial or a cloud fallback', async (t) => {
  const { controller, win, flags, state, fallbacks } = scope(t, { cloudAsr: true })
  win.SpeechRecognition = class extends FakeASR {
    static async available(): Promise<string> {
      throw new DOMException('synthetic', 'NotAllowedError')
    }
  }
  await controller.start()
  assert.equal(flags.requests, 0)
  assert.equal(state.current.phase, 'error')
  assert.match(state.current.message, /策略/)
  assert.deepEqual(fallbacks, [])
  win.SpeechRecognition = FakeASR
  await controller.start()
  assert.equal(flags.requests, 1)
  assert.equal(FakeASR.last.processLocally, true)
})

test('manual check is cancellable and cannot replace a pending transcript', async (t) => {
  const { controller, win, state } = scope(t)
  let done!: (status: string) => void
  win.SpeechRecognition = class extends FakeASR {
    static async available(): Promise<string> {
      return new Promise((resolve) => {
        done = resolve
      })
    }
  }
  const task = controller.checkLocal()
  controller.stop()
  done('available')
  await task
  assert.equal(state.current.phase, 'idle')
  win.SpeechRecognition = FakeASR
  await controller.start()
  FakeASR.last.say('synthetic draft')
  await controller.checkLocal()
  assert.equal(state.current.phase, 'confirm')
})

test('busy and missing microphones give different guidance and allow an explicit retry', async (t) => {
  const { controller, mediaDevices, state, flags, fallbacks } = scope(t, { cloudAsr: true })
  const acquire = mediaDevices.getUserMedia
  for (const [name, pattern] of [
    ['NotReadableError', /占用/],
    ['NotFoundError', /未找到/],
    ['OverconstrainedError', /降噪/],
  ] as const) {
    mediaDevices.getUserMedia = async () => {
      throw new DOMException('driver_with_secret_id', name)
    }
    await controller.start()
    assert.equal(state.current.phase, 'error')
    assert.match(state.current.message, pattern)
    assert.doesNotMatch(state.current.message, /driver_with_secret_id/)
  }
  assert.deepEqual(fallbacks, [])
  mediaDevices.getUserMedia = acquire
  await controller.start()
  assert.equal(flags.requests, 1)
  assert.equal(state.current.phase, 'listening')
})

test('device changes synchronously abort wake and discard stale ASR without re-opening input', async (t) => {
  const { controller, mediaDevices, state, flags, sent } = scope(t, { autoSend: true, cloudAsr: true })
  await controller.start(true)
  const previous = FakeASR.last
  const late = previous.onresult!
  mediaDevices.dispatchEvent(new Event('devicechange'))
  assert.equal(flags.stopped, true)
  assert.equal(previous.aborted, true)
  assert.equal(state.current.phase, 'error')
  assert.match(state.current.message, /设备已变化/)
  late({
    resultIndex: 0,
    results: [
      { isFinal: true, 0: { transcript: 'Jarvis hello', confidence: 0.99 } },
    ] as unknown as SpeechRecognitionResultList,
  })
  assert.deepEqual(sent, [])
  assert.equal(flags.requests, 1)
  await controller.start()
  assert.equal(flags.requests, 2)
  controller.stop()
  mediaDevices.dispatchEvent(new Event('devicechange'))
  assert.equal(state.current.phase, 'idle')
})

test('ended and muted microphone tracks stop once without listening for future device events', async (t) => {
  const { controller, mediaDevices, state, flags } = scope(t)
  for (const kind of ['ended', 'mute'] as const) {
    await controller.start()
    const track = FakeASR.last.track!
    if (kind === 'ended') track.onended?.call(track, new Event('ended'))
    else track.onmute?.call(track, new Event('mute'))
    assert.equal(state.current.phase, 'error')
    assert.equal(track.onended, null)
    assert.equal(track.onmute, null)
    assert.equal(FakeASR.last.aborted, true)
    controller.stop()
    mediaDevices.dispatchEvent(new Event('devicechange'))
    assert.equal(state.current.phase, 'idle')
  }
  assert.equal(flags.requests, 2)
})

test('a device switch cancels barge-in monitoring and all remaining phrases', async (t) => {
  const { controller, flags, mediaDevices, state, lines } = scope(t, {
    ...streaming,
    bargeIn: true,
    listenAfterBreak: true,
  })
  controller.beginStream()
  controller.stream('First. More.')
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  mediaDevices.dispatchEvent(new Event('devicechange'))
  controller.finish('First. More. Late.')
  assert.equal(flags.stopped, true)
  assert.equal(flags.requests, 1)
  assert.equal(flags.cancelled, 1)
  assert.equal(state.current.phase, 'error')
  assert.equal(lines.length, 1)
})

test('a delayed voice catalog can arrive in several batches with empty change events', async (t) => {
  const { controller, win, state, lines } = scope(t, { systemVoice: 'chosen' })
  const synth = win.speechSynthesis
  synth.getVoices = () => []
  controller.preview()
  synth.dispatchEvent(new Event('voiceschanged'))
  synth.getVoices = () => [{ lang: 'zh_CN', name: 'Other', voiceURI: 'other', localService: true }]
  synth.dispatchEvent(new Event('voiceschanged'))
  assert.equal(state.current.phase, 'starting')
  assert.equal(lines.length, 0)
  synth.getVoices = () => [{ lang: 'zh-Hans-CN', name: 'Chosen', voiceURI: 'chosen', localService: true }]
  synth.dispatchEvent(new Event('voiceschanged'))
  synth.dispatchEvent(new Event('voiceschanged'))
  assert.equal(lines.length, 1)
  assert.equal(lines[0].voice?.name, 'Chosen')
  await endLine(lines[0])
})

test('a briefly delayed voice without events resolves once, then stops all polling', async (t) => {
  const { controller, win, lines } = scope(t)
  const synth = win.speechSynthesis
  let probes = 0
  synth.getVoices = () => {
    probes++
    return []
  }
  controller.preview()
  synth.getVoices = () => {
    probes++
    return [{ lang: 'zh-CN', name: 'Local', localService: true }]
  }
  for (let i = 0; i < 25 && !lines.length; i++) await new Promise((resolve) => setTimeout(resolve, 20))
  assert.equal(lines.length, 1)
  await endLine(lines[0])
  const stable = probes
  synth.dispatchEvent(new Event('voiceschanged'))
  assert.equal(probes, stable)
})

test('a removed voice stops an active utterance, including its microphone and late stream tail', async (t) => {
  const { controller, win, state, flags, lines } = scope(t, { ...streaming, bargeIn: true, cloudTts: true })
  controller.beginStream()
  controller.stream('第一句。第二句。')
  beginLine(lines[0])
  await new Promise((resolve) => setImmediate(resolve))
  win.speechSynthesis.getVoices = () => [{ lang: 'zh-CN', name: 'Remote', localService: false }]
  win.speechSynthesis.dispatchEvent(new Event('voiceschanged'))
  assert.equal(flags.stopped, true)
  assert.equal(flags.cancelled, 1)
  assert.match(state.current.message, /音色/)
  controller.finish('第一句。第二句。')
  assert.equal(lines.length, 1)
  win.speechSynthesis.getVoices = () => [{ lang: 'zh-CN', name: 'New Local', localService: true }]
  win.speechSynthesis.dispatchEvent(new Event('voiceschanged'))
  assert.equal(lines.length, 1)
  controller.preview()
  assert.equal(lines.length, 2)
})

test('a local URI cannot become a cloud service between two phrases, even with permission', async (t) => {
  const { controller, win, lines, state } = scope(t, {
    ...streaming,
    cloudTts: true,
    systemVoice: 'selected',
  })
  const local = { lang: 'zh-CN', name: 'Example', voiceURI: 'selected', localService: true }
  win.speechSynthesis.getVoices = () => [local]
  controller.beginStream()
  controller.stream('开始。')
  await endLine(lines[0])
  win.speechSynthesis.getVoices = () => [{ ...local, localService: false }]
  controller.stream('继续。')
  assert.equal(lines.length, 1)
  assert.equal(state.current.phase, 'error')
  assert.match(state.current.message, /音色/)
})

test('system output errors allow a fresh manual preview, never automatic retries', async (t) => {
  const { controller, state, lines } = scope(t)
  controller.preview()
  lines[0].onerror?.({ error: 'audio-busy' } as SpeechSynthesisErrorEvent)
  assert.match(state.current.message, /占用/)
  assert.equal(lines.length, 1)
  controller.preview()
  assert.equal(lines.length, 2)
  await endLine(lines[1])
})

test('a genuine permission denial requires a new explicit gesture before retry', async (t) => {
  const { controller, mediaDevices, flags, fallbacks, state } = scope(t)
  const acquire = mediaDevices.getUserMedia
  mediaDevices.getUserMedia = async () => {
    throw new DOMException('denied', 'NotAllowedError')
  }
  await controller.start()
  assert.equal(fallbacks.length, 1)
  mediaDevices.getUserMedia = acquire
  mediaDevices.dispatchEvent(new Event('devicechange'))
  assert.equal(flags.requests, 0)
  await controller.start()
  assert.equal(flags.requests, 1)
  assert.equal(state.current.phase, 'listening')
})

test('a changed service under the same URI needs a new selection between previews', async (t) => {
  const { controller, settings, lines, win, state } = scope(t, { systemVoice: 'same', cloudTts: true })
  const voice = { lang: 'zh-CN', name: 'Fixture', voiceURI: 'same', localService: true }
  win.speechSynthesis.getVoices = () => [voice]
  controller.preview()
  await endLine(lines[0])
  voice.localService = false
  controller.preview()
  assert.equal(state.current.phase, 'error')
  assert.equal(lines.length, 1)
  settings.systemVoice = ''
  controller.sync()
  settings.systemVoice = 'same'
  controller.sync()
  controller.preview()
  assert.equal(lines.length, 2)
  assert.equal(lines[1].voice?.localService, false)
  assert.match(state.current.message, /可能上传/)
})

/** Small synthetic browser shims. No actual recording, device access or networking. */
function recordingSupport(t: TestContext) {
  class Recorder {
    static started = 0
    static stopped = 0
    state = 'inactive'
    ondataavailable?: (event: { data: Blob }) => void
    onstop?: () => void
    start() {
      Recorder.started++
      this.state = 'recording'
    }
    stop() {
      Recorder.stopped++
      this.state = 'inactive'
      queueMicrotask(() => {
        this.ondataavailable?.({ data: new Blob(['fixture']) })
        this.onstop?.()
      })
    }
  }
  class Decoder {
    async decodeAudioData() {
      const samples = new Float32Array([0, 0.5, -0.5, 0])
      return { length: samples.length, sampleRate: 16000, numberOfChannels: 1, getChannelData: () => samples }
    }
  }
  for (const [key, value] of Object.entries({ MediaRecorder: Recorder, OfflineAudioContext: Decoder })) {
    const old = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (old) Object.defineProperty(globalThis, key, old)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  return Recorder
}

async function flushCapture() {
  await new Promise((resolve) => setImmediate(resolve))
}

test('meter is limited to five seconds and never instantiates a recorder or provider', async (t) => {
  const Recorder = recordingSupport(t)
  const { controller, flags, state } = scope(t, { remoteAsr: true })
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  FakeAudio.amplitude = 32
  await controller.testMic()
  assert.equal(state.current.micLevel, 0.25)
  assert.equal(state.current.recording, undefined)
  assert.equal(state.current.wave, 'live')
  assert.equal(Recorder.started, 0)
  t.mock.timers.tick(5001)
  assert.equal(flags.stopped, true)
  assert.equal(state.current.phase, 'idle')
  assert.equal(state.current.micLevel, undefined)
  assert.equal(Recorder.started, 0)
})

test('meter stops immediately when its foreground page loses focus', async (t) => {
  const { controller, state, win, flags } = scope(t)
  await controller.testMic()
  win.dispatchEvent(new Event('blur'))
  assert.equal(flags.stopped, true)
  assert.equal(state.current.micLevel, undefined)
  assert.equal(state.current.wave, 'none')
})

test('new boot, lock, command and interruption cues honor the same local sound policy', (t) => {
  const { controller, settings, flags } = scope(t, { voice: false, sound: true })
  for (const key of ['bootTone', 'lockTone', 'commandTone', 'breakTone'] as const) {
    controller[key]()
    controller.stop()
  }
  assert.equal(FakeAudio.chirps, 4)
  assert.equal(flags.requests, 0)
  settings.sound = false
  controller.sync()
  controller.bootTone()
  assert.equal(FakeAudio.chirps, 4)
})

test('a missing service or recorder fails before asking for microphone access', async (t) => {
  const { controller, flags, state } = scope(t, { offlineAsr: true })
  await controller.start()
  assert.equal(flags.requests, 0)
  assert.match(state.current.message, /服务/)
})

test('explicit local recognition releases tracks before a single WAV handoff, independent of Web Speech', async (t) => {
  const Recorder = recordingSupport(t)
  const seen: unknown[] = []
  const { controller, win, flags, state, sent } = scope(
    t,
    { offlineAsr: true, sound: false, cloudAsr: true },
    {
      offlineRecognize: async (wav, language, signal) => {
        seen.push([wav.type, wav.size, language, signal.aborted, flags.stopped])
        return { text: '测试输入' }
      },
    },
  )
  Reflect.deleteProperty(win, 'SpeechRecognition')
  await controller.start()
  assert.equal(state.current.recording, true)
  controller.finishRecording()
  controller.finishRecording()
  assert.equal(flags.stopped, true)
  await flushCapture()
  assert.deepEqual(seen, [['audio/wav', 52, 'zh-CN', false, true]])
  assert.equal(state.current.draft, '测试输入')
  assert.equal(state.current.phase, 'confirm')
  assert.equal(Recorder.stopped, 1)
  assert.deepEqual(sent, [])
})

test('local wake without a confidence score requires an anchored keyword, never a cloud handoff', async (t) => {
  recordingSupport(t)
  let next = 'They said Hey Jarvis, 关闭 HUD'
  let cloud = 0
  const { controller, settings, sent, state } = scope(
    t,
    { offlineAsr: true, sound: false, autoSend: true, cloudAsr: true },
    {
      offlineRecognize: async () => ({ text: next }),
      remoteRecognize: async () => {
        cloud++
        return { text: 'never' }
      },
    },
  )
  await controller.start(true)
  controller.finishRecording()
  await flushCapture()
  assert.equal(state.current.phase, 'error')
  assert.equal(settings.hud, true)
  next = 'Hey Jarvis，关闭 HUD'
  await controller.start(true)
  controller.finishRecording()
  await flushCapture()
  assert.equal(settings.hud, false)
  assert.equal(cloud, 0)
  assert.deepEqual(sent, [])
})

test('low confidence cannot bypass a wake threshold even with the exact name', async (t) => {
  recordingSupport(t)
  const { controller, state, settings } = scope(
    t,
    { offlineAsr: true, sound: false },
    { offlineRecognize: async () => ({ text: 'Hey Jarvis，关闭 HUD', confidence: 0.02 }) },
  )
  await controller.start(true)
  controller.finishRecording()
  await flushCapture()
  assert.equal(settings.hud, true)
  assert.equal(state.current.phase, 'error')
})

test('a separate offline wake word arms exactly one local command, then returns to idle', async (t) => {
  recordingSupport(t)
  const words = ['Hey Jarvis', '切换模型']
  const { controller, state, actions, flags, sent } = scope(
    t,
    { offlineAsr: true, sound: false, autoSend: true },
    { offlineRecognize: async () => ({ text: words.shift()! }) },
  )
  await controller.start(true)
  controller.finishRecording()
  await flushCapture()
  assert.equal(state.current.recording, true)
  controller.finishRecording()
  await flushCapture()
  assert.deepEqual(actions, ['model'])
  assert.equal(flags.requests, 2)
  assert.deepEqual(sent, [])
})

test('remote one-shot works without Web Speech while wake never accesses the remote recognizer', async (t) => {
  recordingSupport(t)
  let calls = 0
  const { controller, win, state, flags } = scope(
    t,
    { remoteAsr: true, sound: false },
    {
      remoteRecognize: async () => {
        calls++
        return { text: 'synthetic' }
      },
    },
  )
  Reflect.deleteProperty(win, 'SpeechRecognition')
  await controller.start(true)
  assert.equal(flags.requests, 0)
  assert.equal(calls, 0)
  await controller.start()
  assert.match(state.current.message, /远程/)
  controller.finishRecording()
  await flushCapture()
  assert.equal(state.current.phase, 'confirm')
  assert.equal(calls, 1)
})

test('stopping, losing focus, revoking consent or switching device discards the recording', async (t) => {
  const Recorder = recordingSupport(t)
  let calls = 0
  const { controller, mediaDevices, win, settings } = scope(
    t,
    { remoteAsr: true, sound: false },
    {
      remoteRecognize: async () => {
        calls++
        return { text: 'never' }
      },
    },
  )
  for (const cancel of [
    controller.stop,
    () => win.dispatchEvent(new Event('blur')),
    () => mediaDevices.dispatchEvent(new Event('devicechange')),
    () => {
      settings.remoteAsr = false
      controller.sync()
    },
  ]) {
    await controller.start()
    cancel()
    controller.finishRecording()
    await flushCapture()
    assert.equal(calls, 0)
  }
  assert.equal(Recorder.started, 4)
  assert.equal(Recorder.stopped, 4)
})

test('revocation between recorder finish and decoding prevents the audio handoff', async (t) => {
  recordingSupport(t)
  let calls = 0
  const { controller, settings } = scope(
    t,
    { remoteAsr: true, sound: false },
    {
      remoteRecognize: async () => {
        calls++
        return { text: 'never' }
      },
    },
  )
  await controller.start()
  controller.finishRecording()
  settings.remoteAsr = false
  controller.sync()
  await flushCapture()
  assert.equal(calls, 0)
})

test('a late service transcript after stop cannot auto-send or trigger a host action', async (t) => {
  recordingSupport(t)
  let done!: (result: { text: string }) => void
  let request: AbortSignal | undefined
  const { controller, actions, sent } = scope(
    t,
    { offlineAsr: true, autoSend: true, sound: false },
    {
      offlineRecognize: async (_wav, _language, signal) => {
        request = signal
        return new Promise((resolve) => {
          done = resolve
        })
      },
    },
  )
  await controller.start()
  controller.finishRecording()
  await flushCapture()
  controller.stop()
  assert.equal(request?.aborted, true)
  done({ text: '截图' })
  await flushCapture()
  assert.deepEqual(actions, [])
  assert.deepEqual(sent, [])
})

test('fifteen seconds of silence never result in remote audio transfer', async (t) => {
  recordingSupport(t)
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  let calls = 0
  const { controller, flags, state } = scope(
    t,
    { remoteAsr: true, sound: false },
    {
      remoteRecognize: async () => {
        calls++
        return { text: 'never' }
      },
    },
  )
  await controller.start()
  t.mock.timers.tick(15010)
  await flushCapture()
  assert.equal(flags.stopped, true)
  assert.equal(calls, 0)
  assert.match(state.current.message, /丢弃/)
})

test('an explicit offline synthesizer reads language transitions in order without system speech', async (t) => {
  const calls: unknown[] = []
  const { controller, win, state } = scope(
    t,
    { ...streaming, tts: 'offline', rate: 0.85, rateEn: 1.15 },
    {
      offlineSpeak: async (text, options) => {
        calls.push([text, options.language, options.rate])
        return new Blob(['fixture'])
      },
    },
  )
  Reflect.deleteProperty(win, 'speechSynthesis')
  controller.beginStream()
  controller.stream('你好，Wel')
  controller.stream('come aboard. 完成')
  controller.finish('你好，Welcome aboard. 完成。')
  for (let i = 0; i < 3; i++) {
    await flushCapture()
    FakePlayback.last!.onended?.()
  }
  assert.deepEqual(calls, [
    ['你好，', 'zh-CN', 0.85],
    ['Welcome aboard.', 'en-GB', 1.15],
    ['完成。', 'zh-CN', 0.85],
  ])
  assert.equal(state.current.phase, 'idle')
})

test('explicit remote speech works without a Web Speech API but never receives local status or wake phrases', async (t) => {
  const calls: string[] = []
  const { controller, win, state, flags } = scope(
    t,
    { autoRead: true, tts: 'remote', localReply: true, sound: false },
    {
      remoteSpeak: async (text) => {
        calls.push(text)
        return new Blob(['fixture'])
      },
    },
  )
  Reflect.deleteProperty(win, 'speechSynthesis')
  controller.report()
  assert.equal(state.current.phase, 'error')
  await controller.start(true)
  FakeASR.last.say('Hey Jarvis')
  assert.deepEqual(calls, [])
  assert.equal(flags.stopped, true)
  controller.reply('测试句。')
  await flushCapture()
  assert.deepEqual(calls, ['测试句。'])
  assert.match(state.current.message, /远程/)
  FakePlayback.last!.onended?.()
  assert.equal(state.current.phase, 'idle')
})

test('remote speech requires audible output and successful authorization at every phrase', async (t) => {
  let calls = 0
  let signal: AbortSignal | undefined
  let finish!: (clip: Blob) => void
  const { controller, settings } = scope(
    t,
    { ...streaming, volume: 0, tts: 'remote' },
    {
      remoteSpeak: async (_text, options) => {
        calls++
        signal = options.signal
        return new Promise((resolve) => {
          finish = resolve
        })
      },
    },
  )
  controller.preview()
  controller.reply('Muted output.')
  assert.equal(calls, 0)
  settings.volume = 0.5
  controller.sync()
  controller.beginStream()
  controller.stream('One. Two.')
  assert.equal(calls, 1)
  settings.tts = 'system'
  controller.sync()
  assert.equal(signal?.aborted, true)
  finish(new Blob(['fixture']))
  await flushCapture()
  assert.equal(FakePlayback.last, undefined)
  assert.equal(calls, 1)
})

test('an unavailable offline model fails visibly, without sending the same phrase to another provider', async (t) => {
  const { controller, state, flags } = scope(
    t,
    { tts: 'offline', cloudTts: true },
    {
      offlineSpeak: async () => {
        throw Object.assign(Error('sensitive provider details'), { name: 'MissingModelError' })
      },
    },
  )
  controller.preview()
  await flushCapture()
  assert.match(state.current.message, /模型/)
  assert.doesNotMatch(state.current.message, /sensitive/)
  assert.equal(flags.spoken, 0)
  assert.equal(flags.requests, 0)
})

test('a blocked synthesis getter and missing recognition constructor fail without side effects', async (t) => {
  const { controller, win, state, flags } = scope(t, { cloudAsr: true })
  Object.defineProperty(win, 'speechSynthesis', {
    get() {
      throw new DOMException('internal', 'SecurityError')
    },
  })
  controller.preview()
  assert.equal(state.current.phase, 'error')
  assert.doesNotMatch(state.current.message, /internal/)
  Reflect.deleteProperty(win, 'SpeechRecognition')
  await controller.start()
  assert.equal(state.current.phase, 'error')
  assert.equal(flags.requests, 0)
})

test('an empty browser voice catalog times out without selecting an implicit or unapproved cloud voice', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { controller, win, flags, state } = scope(t, { cloudTts: true })
  win.speechSynthesis.getVoices = () => []
  controller.preview()
  t.mock.timers.tick(4001)
  assert.equal(state.current.phase, 'error')
  assert.equal(flags.spoken, 0)
  win.speechSynthesis.getVoices = () => [{ lang: 'zh-CN', name: 'Late', localService: false }]
  win.speechSynthesis.dispatchEvent(new Event('voiceschanged'))
  assert.equal(flags.spoken, 0)
})

test('VAD finalizes one local utterance after sustained speech and releases input before decoding', async (t) => {
  recordingSupport(t)
  const { controller, flags, state } = scope(
    t,
    { offlineAsr: true, sound: false, vad: true, vadSilence: 400 },
    {
      offlineRecognize: async () => ({ text: flags.stopped ? 'done' : 'track still active' }),
    },
  )
  await controller.start()
  FakeAudio.amplitude = 45
  await new Promise((resolve) => setTimeout(resolve, 225))
  FakeAudio.amplitude = 0
  for (let i = 0; i < 35 && !flags.stopped; i++) await new Promise((resolve) => setTimeout(resolve, 30))
  await flushCapture()
  assert.equal(flags.stopped, true)
  assert.equal(state.current.draft, 'done')
})

test('an interruption may re-arm the selected local service, never a remote recorder or an automatic host command', async (t) => {
  const Recorder = recordingSupport(t)
  let remote = 0
  const { controller, flags, state, lines, actions, sent } = scope(
    t,
    { offlineAsr: true, bargeIn: true, listenAfterBreak: true, autoSend: true, sound: false },
    {
      offlineRecognize: async () => ({ text: '截图' }),
      remoteRecognize: async () => {
        remote++
        return { text: 'never' }
      },
    },
  )
  controller.preview()
  await interrupt(lines, flags)
  assert.equal(state.current.recording, true)
  controller.finishRecording()
  await flushCapture()
  assert.equal(Recorder.started, 1)
  assert.equal(remote, 0)
  assert.equal(state.current.reviewAction, true)
  assert.deepEqual(actions, [])
  assert.deepEqual(sent, [])
  await controller.confirm()
  assert.deepEqual(actions, ['screenshot'])
})

test('remote ASR selection cannot intercept a post-interruption dictation', async (t) => {
  const Recorder = recordingSupport(t)
  const { controller, flags, state, lines } = scope(t, {
    remoteAsr: true,
    bargeIn: true,
    listenAfterBreak: true,
    sound: false,
  })
  controller.preview()
  await interrupt(lines, flags)
  assert.equal(Recorder.started, 0)
  assert.equal(FakeASR.last.processLocally, true)
  assert.equal(state.current.phase, 'listening')
})

test('a blocked microphone API is handled before service recording or level monitoring', async (t) => {
  const { controller, state, flags } = scope(t, { remoteAsr: true })
  Object.defineProperty(navigator, 'mediaDevices', {
    get() {
      throw new DOMException('hidden', 'SecurityError')
    },
  })
  await controller.start()
  assert.match(state.current.message, /麦克风接口/)
  await controller.testMic()
  assert.match(state.current.message, /麦克风接口/)
  assert.equal(flags.requests, 0)
})

test('API dictation can keep paired local wake without sending wake audio to the API', async (t) => {
  recordingSupport(t)
  const calls: string[] = []
  const { controller, settings } = scope(
    t,
    { remoteAsr: true, sound: false },
    {
      pairedLocalAsr: () => true,
      offlineRecognize: async () => {
        calls.push('local')
        return { text: 'Hey Jarvis, 关闭反应堆' }
      },
      remoteRecognize: async () => {
        calls.push('remote')
        return { text: 'never' }
      },
    },
  )
  await controller.start(true)
  controller.finishRecording()
  await flushCapture()
  assert.deepEqual(calls, ['local'])
  assert.equal(settings.reactor, false)
})
