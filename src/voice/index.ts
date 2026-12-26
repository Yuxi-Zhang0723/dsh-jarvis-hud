import type { Settings } from '../settings'
import { AudioGraph } from './audio'
import { microphone, monitorPlayback, permissionDenied } from './microphone'
import {
  afterWakeWord,
  chooseVoice,
  confidentWake,
  phrases,
  prepareRecognition,
  skinCommand,
  type SpeechWindow,
} from './speech'

export interface VoiceState {
  phase: 'idle' | 'sending' | 'starting' | 'wake' | 'listening' | 'speaking' | 'confirm' | 'error'
  message: string
  draft: string
  wave: 'live' | 'simulated' | 'none'
}
export const idleVoice: VoiceState = { phase: 'idle', message: '待机', draft: '', wave: 'none' }

export interface VoiceOptions {
  settings: () => Settings
  patch: (value: Partial<Settings>) => void
  update: (state: VoiceState) => void
  scan: () => void
  send: (text: string) => boolean | Promise<boolean>
  fallback?: (message: string) => void
  /** Trusted local synthesizer only. No endpoint, filesystem path or secret goes into this client. */
  bridge?: (
    text: string,
    options: {
      language: string
      rate: number
      volume: number
      signal: AbortSignal
    },
  ) => Promise<Blob>
}

function policy(s: Settings): string {
  return [
    s.enabled,
    s.voice,
    s.language,
    s.autoSend,
    s.autoRead,
    s.cloudAsr,
    s.cloudTts,
    s.tts,
    s.rate,
    s.volume,
    s.systemVoice,
    s.wakeSensitivity,
    s.noiseSuppression,
    s.bargeIn,
    s.sound,
  ].join('|')
}

function foreground(): boolean {
  return !document.hidden && document.hasFocus()
}

/** All ASR, wake and TTS operations share a single cancellable lifetime. */
export class VoiceController {
  private state = idleVoice
  private operation?: AbortController
  private graph?: AudioGraph
  private timer?: ReturnType<typeof setTimeout>
  private preferences: string
  private disposed = false
  private tone?: AbortController
  private voiceScan = false

  constructor(private readonly io: VoiceOptions) {
    this.preferences = policy(io.settings())
    window.addEventListener('blur', this.stop)
    window.addEventListener('pagehide', this.stop)
    document.addEventListener('visibilitychange', this.visibility)
  }

  private visibility = () => {
    if (document.hidden) this.stop()
  }

  sync(): void {
    const next = policy(this.io.settings())
    if (next !== this.preferences) {
      this.preferences = next
      this.stop()
    }
  }

  private set(phase: VoiceState['phase'], message: string, wave: VoiceState['wave'] = 'none', draft = '') {
    if (this.disposed) return
    this.state = { phase, message, wave, draft }
    this.io.update(this.state)
  }

  /** No microphone or network. A voice-triggered scan already has its own cue. */
  scanTone(): void {
    const s = this.io.settings()
    if (this.disposed || !s.enabled || s.sound !== true || !s.volume || !foreground()) return
    if (
      this.voiceScan ||
      this.tone ||
      ['wake', 'listening', 'speaking', 'starting'].includes(this.state.phase)
    )
      return
    const tone = (this.tone = new AbortController())
    const timer = setTimeout(() => tone.abort(), 250)
    tone.signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        this.tone = undefined
      },
      { once: true },
    )
    try {
      const graph = new AudioGraph(tone.signal)
      if (graph.running) graph.chirp(s.volume, true)
      else
        void graph.ready
          .then(() => {
            if (!graph.chirp(s.volume, true)) tone.abort()
          })
          .catch(() => tone.abort())
    } catch {
      // Autoplay restrictions must never block the visual scan.
      tone.abort()
    }
  }

  private wakeCue(graph: AudioGraph, s: Settings): boolean {
    this.voiceScan = true
    try {
      this.io.scan()
    } finally {
      this.voiceScan = false
    }
    if (s.sound !== true) return false
    try {
      return graph.chirp(s.volume)
    } catch {
      return false
    }
  }

  private release(): void {
    clearTimeout(this.timer)
    this.timer = undefined
    this.tone?.abort()
    this.operation?.abort()
    this.operation = undefined
    this.graph = undefined
  }

  stop = (): void => {
    this.release()
    if (this.state.phase !== 'idle' || this.state.message !== idleVoice.message) {
      this.set('idle', idleVoice.message)
    }
  }

  private fail(message: string): void {
    this.release()
    this.set('error', message)
  }

  private denied(): void {
    const message = '麦克风未授权，已停止语音'
    this.fail(message)
    this.io.fallback?.(message)
  }

  private timeout(ms: number) {
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.fail('操作超时，语音已停止'), ms)
  }

  private allowed(): boolean {
    const s = this.io.settings()
    return !this.disposed && s.enabled && s.voice && foreground()
  }

  private begin(): AbortSignal {
    this.release()
    this.preferences = policy(this.io.settings())
    this.operation = new AbortController()
    return this.operation.signal
  }

  private current(signal: AbortSignal): boolean {
    return !signal.aborted && this.allowed() && this.preferences === policy(this.io.settings())
  }

  /** Network: the browser may download a language pack. Dedicated opt-in button only. */
  async installLanguage(): Promise<void> {
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    const host = window as SpeechWindow
    const Constructor = host.SpeechRecognition ?? host.webkitSpeechRecognition
    if (!Constructor?.install || !Constructor.available) return this.fail('浏览器不支持安装本地语言包')
    const signal = this.begin()
    this.set('starting', '浏览器正在准备语言包')
    this.timeout(120_000)
    try {
      const ok = await Constructor.install({ langs: [this.io.settings().language], processLocally: true })
      if (!this.current(signal)) return
      this.release()
      if (ok) this.set('idle', '本地语言包已就绪')
      else this.set('error', '未能安装语言包，请检查浏览器和语言支持')
    } catch {
      if (!signal.aborted) this.fail('无法安装语言包，请检查浏览器权限和网络')
    }
  }

  async start(wake = false): Promise<void> {
    if (this.disposed) return
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      return this.fail('麦克风需要可信的安全上下文')
    }
    const s = this.io.settings()
    const signal = this.begin()
    this.set('starting', '检查本地语音支持')
    this.timeout(30_000)
    try {
      const graph = (this.graph = new AudioGraph(signal))
      const result = await prepareRecognition(window as SpeechWindow, s.language, wake, s.cloudAsr)
      if (!this.current(signal)) return
      if (!result)
        return this.fail(
          wake || !s.cloudAsr
            ? '本地识别不可用，请检查语言包或使用 DSH 原生输入'
            : '此环境不支持 Web Speech 识别',
        )
      const { recognizer, local } = result
      this.set('starting', local ? '本地识别 · 等待麦克风授权' : '浏览器识别 · 可能上传录音')
      // Local permission request. This plugin-owned stream is the only source
      // used to draw a live waveform. Stop it before any transcript is submitted.
      const input = await microphone(signal, s.noiseSuppression === true, this.stop)
      if (!input) return
      if (!this.current(signal)) return input.stop()
      let halted = false
      const halt = () => {
        if (halted) return
        halted = true
        recognizer.onresult = recognizer.onend = recognizer.onerror = null
        try {
          recognizer.abort()
        } catch {
          /* May already have ended. */
        }
        input.stop()
      }
      signal.addEventListener('abort', halt, { once: true })
      graph.microphone(input.stream)
      let waiting = wake
      recognizer.onresult = (event) => {
        if (halted || !this.current(signal)) return
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          if (!result?.isFinal) continue
          let text: string | undefined = result[0]?.transcript.trim()
          if (!text) continue
          let chirped = false
          if (waiting) {
            if (!confidentWake(result[0]?.confidence, s.wakeSensitivity)) continue
            text = afterWakeWord(text)
            if (text === undefined) continue
            waiting = false
            chirped = this.wakeCue(graph, s)
            this.set('listening', '已唤醒 · 请说指令', 'live')
            this.timeout(15_000)
            if (!text) continue
          }
          halt()
          // Allow a one-breath “Jarvis, …” chirp to finish with the mic already off.
          const command = text
          clearTimeout(this.timer)
          if (chirped)
            this.timer = setTimeout(() => {
              if (this.current(signal)) this.accept(command)
            }, 125)
          else this.accept(command)
          return
        }
      }
      recognizer.onerror = (event) => {
        if (signal.aborted || halted) return
        if (event.error === 'not-allowed') return this.denied()
        this.fail(event.error === 'no-speech' ? '没有听到语音' : '识别服务不可用，已停止')
      }
      recognizer.onend = () => {
        if (!halted && !signal.aborted) this.stop()
      }
      // Network boundary: only an explicitly opted-in one-shot browser service
      // may process audio remotely. Wake always requires processLocally=true.
      // Older engines can ignore optional arguments. Never retry start() without
      // the track or silently switch recognition services after an error.
      if (local ? recognizer.processLocally !== true : wake || s.cloudAsr !== true) {
        return this.fail('识别模式不可用，已停止')
      }
      recognizer.start(input.track)
      if (halted || !this.current(signal)) return
      if (!wake) this.wakeCue(graph, s)
      this.set(
        wake ? 'wake' : 'listening',
        wake ? '本地监听 · 请说 Jarvis' : local ? '本地识别 · 请说指令' : '浏览器识别 · 可能上传录音',
        'live',
      )
      this.timeout(wake ? 120_000 : 15_000)
    } catch (error) {
      if (signal.aborted) return
      if (permissionDenied(error)) return this.denied()
      this.fail('无法启动识别，请检查音轨支持与麦克风权限')
    }
  }

  private accept(text: string): void {
    this.release()
    const patch = skinCommand(afterWakeWord(text) ?? text)
    if (patch) {
      this.io.patch(patch)
      this.set('idle', '已调整显示设置')
    } else if (this.io.settings().autoSend) {
      void this.dispatch(text)
    } else {
      this.set('confirm', '确认后发送给当前会话', 'none', text)
      this.timeout(60_000)
    }
  }

  async confirm(): Promise<void> {
    if (this.state.phase !== 'confirm') return
    await this.dispatch(this.state.draft)
  }

  private async dispatch(text: string): Promise<void> {
    if (!this.allowed()) return this.stop()
    const signal = this.begin()
    // A local model may finish before the prompt admission promise settles.
    // 'sending' lets a new reply take the playback lifetime without replacing it on late ACK.
    this.set('sending', '正在提交给 DSH')
    this.timeout(60_000)
    let sent = false
    try {
      // DSH controls all model/tool/network access after manual confirmation
      // or explicit auto-send. No microphone stream is passed to the host.
      sent = await this.io.send(text)
    } catch {
      /* Never log the transcript. */
    }
    if (!this.current(signal)) return
    this.release()
    if (sent) this.set('idle', '已交给 DSH')
    else this.set('error', 'DSH 未确认发送，请检查当前会话')
  }

  reply(text: string): void {
    if (!this.allowed() || !this.io.settings().autoRead || !text.trim()) return
    if (['confirm', 'listening', 'starting'].includes(this.state.phase)) return
    this.speak(text)
  }

  preview(): void {
    if (!this.allowed()) return this.fail('请先启用语音交互')
    this.speak(
      this.io.settings().language === 'en-GB'
        ? 'Systems online. How can I help?'
        : '系统已就绪。有什么可以帮你？',
    )
  }

  private speak(text: string): void {
    const s = this.io.settings()
    const signal = this.begin() // Disarm wake detection and close all mic tracks before playback.
    if (s.tts === 'bridge') {
      void this.speakLocal(text, signal, s)
      return
    }
    const synth = window.speechSynthesis
    if (!synth || typeof synth.getVoices !== 'function' || !window.SpeechSynthesisUtterance)
      return this.fail('当前环境不支持系统语音')
    if (synth.speaking || synth.pending || synth.paused) return this.fail('系统语音正在被占用')
    // Chromium may return an empty list on first use. Wait for the browser to
    // publish the actual voices. Never let it choose an implicit default.
    if (!synth.getVoices().length) {
      this.set('starting', '正在获取系统音色')
      this.timeout(4_000)
      synth.addEventListener?.(
        'voiceschanged',
        () => {
          if (this.current(signal)) this.speakSystem(synth, text, s, signal)
        },
        { signal, once: true },
      )
      return
    }
    this.speakSystem(synth, text, s, signal)
  }

  /** Opt-in local interruption is armed only when audio actually starts. */
  private watchInterruption(signal: AbortSignal, s: Settings) {
    if (
      s.bargeIn !== true ||
      !s.panel ||
      s.collapsed ||
      !this.current(signal) ||
      !window.isSecureContext ||
      !navigator.mediaDevices?.getUserMedia
    )
      return
    const message = this.state.message
    void monitorPlayback(
      signal,
      s.noiseSuppression === true,
      () => {
        if (!signal.aborted) this.stop()
      },
      (active) => {
        if (this.current(signal))
          this.set('speaking', active ? message + ' · 麦克风开启' : message, 'simulated')
      },
      () => {
        if (!signal.aborted) this.denied()
      },
    )
  }

  private speakSystem(synth: SpeechSynthesis, text: string, s: Settings, signal: AbortSignal) {
    const voices = synth.getVoices()
    const candidates = s.systemVoice ? voices.filter((v) => v.voiceURI === s.systemVoice) : voices
    const voice = chooseVoice(candidates, s.language, s.cloudTts)
    if (!voice) return this.fail('没有符合当前语言和隐私设置的音色')
    const parts = phrases(text)
    let current: SpeechSynthesisUtterance | undefined
    let started = false
    signal.addEventListener(
      'abort',
      () => {
        if (!current) return
        current.onstart = current.onpause = current.onend = current.onerror = null
        // The Web Speech queue is shared. Never cancel it when we own no utterance.
        synth.cancel()
      },
      { once: true },
    )
    const next = () => {
      if (!this.current(signal)) return
      const part = parts.next()
      if (part.done) return this.stop()
      if (synth.speaking || synth.pending || synth.paused) return this.fail('系统语音正在被占用')
      const line = (current = new SpeechSynthesisUtterance(part.value))
      line.voice = voice
      line.lang = voice.lang
      line.pitch = 0.9
      line.rate = s.rate
      line.volume = s.volume
      line.onstart = () => {
        if (started || current !== line || !this.current(signal)) return
        started = true
        this.watchInterruption(signal, s)
      }
      line.onpause = () => {
        // Never leave an interruption microphone armed for a paused playback.
        if (current === line && s.bargeIn) this.stop()
      }
      line.onend = () => {
        if (current !== line) return
        current = undefined
        queueMicrotask(next)
      }
      line.onerror = () => {
        if (current !== line) return
        current = undefined
        if (!signal.aborted) this.fail('系统语音播放失败')
      }
      this.timeout(90_000)
      try {
        // Network boundary: a remote system voice can transmit this phrase.
        // Reject an implicit voice, a changed service or revoked cloud consent.
        if (
          !line.voice ||
          line.voice.localService !== voice.localService ||
          (line.voice.localService !== true && !(line.voice.localService === false && s.cloudTts === true))
        ) {
          current = undefined
          return this.fail('系统音色未通过本地检查')
        }
        synth.speak(line)
      } catch {
        this.fail('系统语音播放失败')
      }
    }
    this.set('speaking', voice.localService ? '本地系统音色' : '远程系统音色', 'simulated')
    next()
  }

  private async speakLocal(text: string, signal: AbortSignal, s: Settings): Promise<void> {
    if (!this.io.bridge) return this.fail('尚未接入本地语音合成服务')
    this.set('starting', '本地语音合成中')
    this.timeout(90_000)
    try {
      const graph = (this.graph = new AudioGraph(signal))
      // External boundary. The explicitly selected local provider receives
      // text, never audio or credentials. A bridge failure does not change route.
      const blob = await this.io.bridge(text, {
        language: s.language,
        rate: s.rate,
        volume: s.volume,
        signal,
      })
      if (!this.current(signal)) return
      await graph.play(blob, s.volume, () => {
        if (!signal.aborted) this.stop()
      })
      if (!this.current(signal)) return
      clearTimeout(this.timer)
      this.set('speaking', '本地合成', 'simulated')
      this.watchInterruption(signal, s)
    } catch {
      if (!signal.aborted) this.fail('本地语音合成或播放失败')
    }
  }

  /** All playback animations are synthetic. Only a plugin-owned mic produces live data. */
  samples(out: Uint8Array): void {
    if (this.state.wave === 'live' && this.graph) return this.graph.read(out)
    if (this.state.wave !== 'simulated') {
      out.fill(128)
      return
    }
    const t = (performance.now() * this.io.settings().speed) / 1000
    for (let i = 0; i < out.length; i++) {
      const x = i / out.length
      out[i] = 128 + 46 * Math.sin(Math.PI * x) * (1 + 0.6 * Math.cos(t * 13)) * Math.sin(39 * x - t * 15)
    }
  }

  dispose(): void {
    if (this.disposed) return
    window.removeEventListener('blur', this.stop)
    window.removeEventListener('pagehide', this.stop)
    document.removeEventListener('visibilitychange', this.visibility)
    this.stop()
    this.disposed = true
  }
}
