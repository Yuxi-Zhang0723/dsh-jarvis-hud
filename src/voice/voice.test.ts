import { test, type TestContext } from 'node:test'
import assert from 'node:assert/strict'
import { VoiceController, idleVoice } from './index'
import {
  afterWakeWord,
  chooseVoice,
  phrases,
  prepareRecognition,
  skinCommand,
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
  start() {
    FakeASR.last = this
  }
  abort() {
    this.aborted = true
  }
  say(transcript: string, isFinal = true) {
    const results = [{ isFinal, 0: { transcript } }] as unknown as SpeechRecognitionResultList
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

class FakeAudio {
  state = 'suspended'
  async resume() {}
  async close() {}
  createMediaStreamSource() {
    return { connect() {} }
  }
  createAnalyser() {
    return { fftSize: 0 }
  }
}

function scope(t: TestContext, overrides: Partial<Settings> = {}) {
  const settings = { ...defaults, voice: true, ...overrides }
  const sent: string[] = []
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
    speak: () => {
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
    SpeechSynthesisUtterance: class {},
  })
  const mediaDevices = {
    getUserMedia: async () => {
      flags.requests++
      return stream
    },
  }
  const globals = {
    document: doc,
    navigator: { mediaDevices },
    window: win,
    AudioContext: FakeAudio,
    SpeechSynthesisUtterance: win.SpeechSynthesisUtterance,
  }
  t.after(() => controller.dispose())
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
  const controller = new VoiceController({
    settings: () => settings,
    send: (text) => {
      sent.push(text)
      return true
    },
    patch: (patch) => Object.assign(settings, patch),
    scan: () => flags.scans++,
    update: (next) => {
      state.current = next
    },
  })
  return { controller, settings, sent, flags, state, win, doc, mediaDevices, stream }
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
