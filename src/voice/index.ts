import type { Settings } from '../settings'
import { SpeechQueue } from './stream'
export type { VoiceAction } from './speech'
import { AudioGraph } from './audio'
import { VoiceActivity, Microphone, monitorPlayback, permissionDenied } from './microphone'
import {
  afterWakeWord,
  chooseVoice,
  confidentWake,
  phrases,
  prepareRecognition,
  skinCommand,
  voiceCommand,
  type VoiceAction,
  type SpeechWindow,
} from './speech'

export interface VoiceState {
  phase: 'idle' | 'sending' | 'starting' | 'wake' | 'listening' | 'speaking' | 'confirm' | 'error'
  message: string
  draft: string
  reviewAction?: boolean
  wave: 'live' | 'simulated' | 'none'
}
export const idleVoice: VoiceState = { phase: 'idle', message: '待机', draft: '', wave: 'none' }

export interface VoiceOptions {
  /** Browser mode fills the page composer only after review and never auto-submits. */
  web?: boolean
  settings: () => Settings
  patch: (value: Partial<Settings>) => void
  update: (state: VoiceState) => void
  scan: () => void
  send: (text: string) => boolean | Promise<boolean>
  fallback?: (message: string) => void
  command?: (action: VoiceAction) => void
  /** Latch the current host turn as no longer eligible for speech. */
  interrupted?: () => void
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
    s.streamRead,
    s.vad,
    s.vadSilence,
    s.vadThreshold,
    s.listenAfterBreak,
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
  private readonly mic = new Microphone()
  private meter?: AudioGraph
  private queue?: SpeechQueue
  private queueTimer?: ReturnType<typeof setTimeout>
  private reading = false
  private muted = false
  private finished = false
  private explicitStream = false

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

  private set(
    phase: VoiceState['phase'],
    message: string,
    wave: VoiceState['wave'] = 'none',
    draft = '',
    reviewAction = false,
  ) {
    if (this.disposed) return
    this.state = { phase, message, wave, draft, ...(reviewAction ? { reviewAction: true } : {}) }
    this.io.update(this.state)
  }

  /** No microphone or network. A voice-triggered scan already has its own cue. */
  scanTone(): void {
    this.effectTone('scan')
  }

  private effectTone(kind: 'scan' | 'break'): void {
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
      if (graph.running) graph.chirp(s.volume, kind)
      else
        void graph.ready
          .then(() => {
            if (!graph.chirp(s.volume, kind)) tone.abort()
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
    this.meter = undefined
  }

  stop = (): void => {
    if (this.queue) this.dropQueue(true)
    this.release()
    if (this.state.phase !== 'idle' || this.state.message !== idleVoice.message) {
      this.set('idle', idleVoice.message)
    }
  }

  private fail(message: string): void {
    if (this.queue) this.dropQueue(true)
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

  private begin(stream = false): AbortSignal {
    if (!stream && this.queue) this.dropQueue(true)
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

  start(wake = false): Promise<void> {
    return this.listen(wake, false)
  }

  private async listen(wake: boolean, interrupted: boolean): Promise<void> {
    if (this.disposed) return
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      return this.fail('麦克风需要可信的安全上下文')
    }
    const s = this.io.settings()
    if (interrupted && (!s.bargeIn || !s.listenAfterBreak || !s.panel || s.collapsed)) return this.stop()
    const signal = this.begin()
    this.set('starting', interrupted ? '已打断 · 检查本地语音' : '检查本地语音支持')
    this.timeout(30_000)
    try {
      const graph = (this.graph = new AudioGraph(signal))
      const result = await prepareRecognition(
        window as SpeechWindow,
        s.language,
        wake,
        !interrupted && s.cloudAsr,
      )
      if (!this.current(signal)) return
      if (!result && interrupted) return this.fail('已打断朗读，本地识别不可用')
      if (!result)
        return this.fail(
          wake || !s.cloudAsr
            ? this.io.web
              ? '本地识别不可用，请检查浏览器语言包'
              : '本地识别不可用，请检查语言包或使用 DSH 原生输入'
            : '此环境不支持 Web Speech 识别',
        )
      const { recognizer, local } = result
      this.set('starting', local ? '本地识别 · 等待麦克风授权' : '浏览器识别 · 可能上传录音')
      // Local permission request. This plugin-owned stream is the only source
      // used to draw a live waveform. Stop it before any transcript is submitted.
      const input = await this.mic.acquire(signal, s.noiseSuppression === true, this.stop)
      if (!input) return
      if (!this.current(signal)) return input.stop()
      let halted = false
      let vadTimer: ReturnType<typeof setInterval> | undefined
      const halt = () => {
        if (halted) return
        halted = true
        clearInterval(vadTimer)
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
      const armEndpoint = (cue: boolean) => {
        if (!s.vad || !recognizer.stop || halted || signal.aborted) return
        const detector = new VoiceActivity(s.vadThreshold, s.vadSilence)
        const earliest = performance.now() + (cue ? 180 : 0)
        // Use the existing analysis graph. Do not open another microphone or
        // suppress a final transcript already produced by the browser.
        vadTimer = setInterval(() => {
          const now = performance.now()
          if (halted || signal.aborted || now < earliest || !graph.running) return
          if (!detector.push(graph.rms(), now)) return
          clearInterval(vadTimer)
          this.set('listening', '已检测到停顿 · 等待转写')
          this.timeout(3_000)
          try {
            recognizer.stop?.()
            input.stop()
          } catch {
            if (!halted) this.fail('识别未完成，请重试')
          }
        }, 40)
      }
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
            if (!text) {
              armEndpoint(chirped)
              continue
            }
          }
          halt()
          // Allow a one-breath “Jarvis, …” chirp to finish with the mic already off.
          const command = text
          clearTimeout(this.timer)
          if (chirped)
            this.timer = setTimeout(() => {
              if (this.current(signal)) this.accept(command, interrupted)
            }, 125)
          else this.accept(command, interrupted)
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
      if (local ? recognizer.processLocally !== true : wake || interrupted || s.cloudAsr !== true) {
        return this.fail('识别模式不可用，已停止')
      }
      recognizer.start(input.track)
      if (halted || !this.current(signal)) return
      if (!wake) armEndpoint(!interrupted && this.wakeCue(graph, s))
      this.set(
        wake ? 'wake' : 'listening',
        interrupted
          ? '已打断 · 请说一条指令（仅本地）'
          : wake
            ? '本地监听 · 请说 Jarvis'
            : local
              ? '本地识别 · 请说指令'
              : '浏览器识别 · 可能上传录音',
        'live',
      )
      this.timeout(wake ? 120_000 : 15_000)
    } catch (error) {
      if (signal.aborted) return
      if (permissionDenied(error)) return this.denied()
      this.fail(interrupted ? '已打断朗读，本地识别不可用' : '无法启动识别，请检查音轨支持与麦克风权限')
    }
  }

  private applyAction(action?: VoiceAction, patch?: Partial<Settings>): void {
    if (action) {
      // Never submit a draft or mutate history here. The host confirms actions
      // against the original session before executing them.
      if (!this.io.command) return this.fail('此版本未提供该语音操作')
      this.set('idle', '已请求界面操作')
      this.io.command(action)
    } else if (patch) {
      this.io.patch(patch)
      this.set('idle', '已调整显示设置')
    } else this.fail('无法确认该界面操作')
  }

  private accept(text: string, interrupted: boolean): void {
    if (this.queue) this.dropQueue(true)
    this.release()
    const input = afterWakeWord(text) ?? text
    const action = voiceCommand(input)
    const patch = skinCommand(input)
    if (action || patch) {
      // Loud ambient sounds can trigger the interruption gate. Even benign
      // skin and scrolling commands from this path need manual confirmation.
      if (interrupted) {
        this.set('confirm', '核对后执行界面操作', 'none', text, true)
        this.timeout(60_000)
      } else this.applyAction(action, patch)
    } else if (!this.io.web && !interrupted && this.io.settings().autoSend === true) {
      void this.dispatch(text)
    } else {
      this.set(
        'confirm',
        this.io.web ? '核对后填入网页输入框，不自动发送' : '确认后发送给当前会话',
        'none',
        text,
      )
      this.timeout(60_000)
    }
  }

  async confirm(): Promise<void> {
    if (this.state.phase !== 'confirm') return
    if (!this.allowed()) return this.stop()
    if (this.state.reviewAction) {
      const input = afterWakeWord(this.state.draft) ?? this.state.draft
      this.release()
      this.applyAction(voiceCommand(input), skinCommand(input))
      return
    }
    await this.dispatch(this.state.draft)
  }

  private async dispatch(text: string): Promise<void> {
    if (!this.allowed()) return this.stop()
    const signal = this.begin()
    // A local model may finish before the prompt admission promise settles.
    // 'sending' lets a new reply take the playback lifetime without replacing it on late ACK.
    this.set('sending', this.io.web ? '正在填入网页输入框' : '正在提交给 DSH')
    this.timeout(60_000)
    let sent = false
    try {
      // The page may observe inserted text. DSH can call models or tools after
      // manual confirmation or explicit auto-send. Neither receives a mic stream.
      sent = await this.io.send(text)
    } catch {
      /* Never log the transcript. */
    }
    if (!this.current(signal)) return
    this.release()
    if (sent) this.set('idle', this.io.web ? '已填入网页输入框，尚未发送' : '已交给 DSH')
    else this.set('error', this.io.web ? '无法填入，请检查网页输入框' : 'DSH 未确认发送，请检查当前会话')
  }

  private dropQueue(mute: boolean): void {
    clearTimeout(this.queueTimer)
    this.queueTimer = undefined
    this.queue?.clear()
    this.queue = undefined
    this.reading = false
    this.muted = mute
  }

  /** Call on a new assistant attempt. Late deltas cannot undo a user stop. */
  beginStream(): void {
    if (this.disposed) return
    this.cancelStream()
    this.explicitStream = true
    this.finished = false
    if (!this.canStream()) return
    this.muted = false
    this.queue = new SpeechQueue()
    this.boundQueue()
  }

  /** Cancel only the old stream. A fresh microphone command must not be stopped. */
  cancelStream(): void {
    const owned = this.reading
    this.dropQueue(true)
    if (owned) this.stop()
  }

  private canStream(): boolean {
    const s = this.io.settings()
    return (
      this.allowed() &&
      s.autoRead === true &&
      s.streamRead === true &&
      !['confirm', 'listening'].includes(this.state.phase) &&
      (this.state.phase !== 'starting' || this.reading)
    )
  }

  private boundQueue() {
    clearTimeout(this.queueTimer)
    // Discard abandoned streams, including text that never reached a sentence.
    this.queueTimer = setTimeout(() => this.cancelStream(), 120_000)
  }

  /** Deltas must contain only newly visible assistant text from the host. */
  stream(delta: string): void {
    if (!delta || this.disposed || this.muted || (this.finished && (this.explicitStream || this.queue)))
      return
    if (!this.canStream()) return this.cancelStream()
    this.finished = false
    this.queue ??= new SpeechQueue()
    if (!this.queue.append(delta)) return this.cancelStream()
    this.boundQueue()
    this.pump()
  }

  /** An empty final means interruption. Do not replay a stale or revised prefix. */
  finish(text: string): void {
    if (this.disposed || this.finished) return
    this.finished = true
    if (this.muted || !this.canStream() || !text.trim()) {
      this.cancelStream()
      if (!this.explicitStream) this.muted = false
      return
    }
    this.queue ??= new SpeechQueue()
    clearTimeout(this.queueTimer)
    if (!this.queue.finish(text)) return this.cancelStream()
    this.pump()
  }

  private pump(): void {
    if (!this.queue || (this.reading && this.operation)) return
    if (!this.canStream()) return this.cancelStream()
    const sentence = this.queue.shift()
    if (sentence) {
      this.reading = true
      this.speak(sentence, true)
    } else if (this.queue.sealed) {
      const owned = this.reading
      this.dropQueue(false)
      if (owned) this.stop()
    } else if (this.reading) {
      this.set('speaking', '等待下一句')
    }
  }

  private spoken(signal: AbortSignal): void {
    if (signal.aborted) return
    if (!this.reading || !this.current(signal)) return this.stop()
    // Release the playback microphone even if more text may arrive later.
    this.release()
    this.pump()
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

  private speak(text: string, stream = false): void {
    const s = this.io.settings()
    const signal = this.begin(stream) // Disarm wake detection and close all mic tracks before playback.
    if (s.tts === 'bridge') {
      if (this.io.web) return this.fail('网页模式未提供外部合成适配器')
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
    // All spoken segments of one stream share a 90-second upper limit. A
    // later sentence cannot extend that window or keep a track open in gaps.
    const now = performance.now()
    if (this.queue && this.reading) this.queue.monitorUntil ??= now + 90_000
    const limit = this.queue?.monitorUntil === undefined ? 90_000 : this.queue.monitorUntil - now
    const message = this.state.message
    void monitorPlayback(
      signal,
      {
        mic: this.mic,
        noiseSuppression: s.noiseSuppression === true,
        threshold: s.vadThreshold,
        limitMs: limit,
      },
      () => {
        if (!this.current(signal)) return
        this.stop()
        this.io.interrupted?.()
        this.effectTone('break')
        if (!s.listenAfterBreak || !s.bargeIn || !s.panel || s.collapsed) return
        // A separately consented follow-up is local and always requires a
        // confirmation before a transcript can leave the client.
        if (!this.tone) {
          void this.listen(false, true)
          return
        }
        this.set('starting', '已打断 · 准备本地听写')
        this.timer = setTimeout(() => {
          if (this.allowed()) void this.listen(false, true)
          else this.stop()
        }, 90)
      },
      (meter) => {
        if (!this.current(signal)) return
        this.meter = meter
        this.set('speaking', meter ? message + ' · 麦克风开启' : message, meter ? 'live' : 'simulated')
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
      if (part.done) return this.spoken(signal)
      if (synth.speaking || synth.pending || synth.paused) return this.fail('系统语音正在被占用')
      let line: SpeechSynthesisUtterance
      try {
        line = current = new SpeechSynthesisUtterance(part.value)
        line.voice = voice
        line.lang = voice.lang
        line.pitch = 0.9
        line.rate = s.rate
        line.volume = s.volume
      } catch {
        current = undefined
        return this.fail('系统音色已失效，请重新选择')
      }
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
      await graph.play(blob, s.volume, () => this.spoken(signal))
      if (!this.current(signal)) return
      clearTimeout(this.timer)
      this.set('speaking', '本地合成', 'simulated')
      this.watchInterruption(signal, s)
    } catch {
      if (!signal.aborted) this.fail('本地语音合成或播放失败')
    }
  }

  /** A live meter is always a plugin-owned mic. TTS output is never sampled. */
  samples(out: Uint8Array): void {
    if (this.state.wave === 'live' && this.meter) return this.meter.read(out)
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
