import type { Settings } from '../settings'
import { scanPercent } from '../simulation'
import { SpeechQueue, type SpeechPurpose } from './stream'
import { prosody, type Prosody } from './prosody'
export type { VoiceAction } from './speech'
import { AudioGraph, type Cue } from './audio'
import { canCapture, startCapture, serviceError, type Transcript } from './capture'
import {
  VoiceActivity,
  Microphone,
  monitorPlayback,
  permissionDenied,
  microphoneError,
  hasMicrophoneApi,
} from './microphone'
import { resolveSystemVoice, synthesisError, voiceKey } from './voices'
export { listSystemVoices } from './voices'
import {
  afterWakeWord,
  localDiagnostic,
  recognitionError,
  confidentWake,
  localCommand,
  type LocalCommand,
  probeRecognition,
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
  recording?: boolean
  micLevel?: number
  wave: 'live' | 'simulated' | 'none'
}
export const idleVoice: VoiceState = { phase: 'idle', message: '待机', draft: '', wave: 'none' }

/** Event names are the whole payload. Never forward page text, transcripts, devices or errors. */
export type VoiceEvent = 'wake' | 'command' | 'speak' | 'interrupt' | 'report' | 'fault'

type Transcribe = (wav: Blob, language: Settings['language'], signal: AbortSignal) => Promise<Transcript>
export interface VoiceOptions {
  pairedLocalAsr?: () => boolean
  offlineRecognize?: Transcribe
  remoteRecognize?: Transcribe
  offlineSpeak?: VoiceOptions['bridge']
  remoteSpeak?: VoiceOptions['bridge']
  event?: (kind: VoiceEvent) => void
  localClip?: (text: string) => Blob | undefined
  voiceFor?: (language: Settings['language']) => string | undefined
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
      pitch?: number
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
    s.offlineAsr,
    s.remoteAsr,
    s.cloudAsr,
    s.cloudTts,
    s.tts,
    s.rate,
    s.rateEn,
    s.pitch,
    s.pitchEn,
    s.pause,
    s.pauseEn,
    s.adaptiveVolume,
    s.localReply,
    s.cueStyle,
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
  private readonly selectedServices = new Map<Settings['language'], { uri: string; local: boolean }>()
  private disposed = false
  private tone?: AbortController
  private voiceScan = false
  private readonly mic = new Microphone()
  private meter?: AudioGraph
  private finishCapture?: () => void
  private queue?: SpeechQueue
  private queueTimer?: ReturnType<typeof setTimeout>
  private reading = false
  private streamBlocked = false
  private gapUntil = 0
  private pauseTimer?: ReturnType<typeof setTimeout>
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
    const s = this.io.settings()
    if (!s.enabled || !s.voice || s.tts !== 'system') this.selectedServices.clear()
    else if (this.selectedServices.get(s.language)?.uri !== s.systemVoice)
      this.selectedServices.delete(s.language)
    const next = policy(s)
    // Muting cancels all TTS and queued phrases, never a running dictation.
    if (next !== this.preferences || (this.io.settings().muted && this.queue)) {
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
    detail: Pick<VoiceState, 'recording' | 'micLevel'> = {},
  ) {
    if (this.disposed) return
    this.state = { phase, message, wave, draft, ...detail, ...(reviewAction ? { reviewAction: true } : {}) }
    this.io.update(this.state)
  }

  /** No microphone or network. A voice-triggered scan already has its own cue. */
  scanTone(): void {
    this.effectTone('scan')
  }

  confirmTone(): void {
    this.effectTone('confirm')
  }

  bootTone(): void {
    this.effectTone('boot')
  }
  lockTone(): void {
    this.effectTone('lock')
  }
  commandTone(): void {
    this.effectTone('command')
  }
  breakTone(): void {
    this.effectTone('break')
  }

  private effectTone(kind: Cue): void {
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
      if (graph.running) graph.chirp(s.volume, kind, s.cueStyle)
      else
        void graph.ready
          .then(() => {
            if (!graph.chirp(s.volume, kind, s.cueStyle)) tone.abort()
          })
          .catch(() => tone.abort())
    } catch {
      // Autoplay restrictions must never block the visual scan.
      tone.abort()
    }
  }

  private wakeCue(graph: AudioGraph, s: Settings): boolean {
    this.io.event?.('wake')
    this.voiceScan = true
    try {
      this.io.scan()
    } finally {
      this.voiceScan = false
    }
    if (s.sound !== true) return false
    try {
      return graph.chirp(s.volume, 'wake', s.cueStyle)
    } catch {
      return false
    }
  }

  private release(): void {
    clearTimeout(this.timer)
    this.timer = undefined
    this.finishCapture = undefined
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
    this.io.event?.('fault')
  }

  private denied(): void {
    const message = '麦克风未授权，已停止语音'
    this.fail(message)
    this.io.fallback?.(message)
  }

  private timeout(ms: number, message = '操作超时，语音已停止') {
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.fail(message), ms)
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

  /** Manual capability check only. No microphone, pack installation or cloud recognizer. */
  async checkLocal(): Promise<void> {
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    if (!['idle', 'error'].includes(this.state.phase) || this.queue) return
    if (!window.isSecureContext) return this.fail('本地语音需要可信的安全上下文')
    const signal = this.begin()
    this.set('starting', '检查离线识别能力')
    this.timeout(6_000, '能力检查超时，请手动重试')
    const result = await probeRecognition(window as SpeechWindow, this.io.settings().language)
    if (!this.current(signal)) return
    this.release()
    this.set(result.route?.local ? 'idle' : 'error', localDiagnostic(result.status, this.io.web))
  }

  /** Network: the browser may download a language pack. Dedicated opt-in button only. */
  async installLanguage(): Promise<void> {
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    const host = window as SpeechWindow
    const signal = this.begin()
    this.set('starting', '浏览器正在准备语言包')
    this.timeout(120_000)
    try {
      const Constructor = host.SpeechRecognition ?? host.webkitSpeechRecognition
      if (!Constructor?.install || !Constructor.available) return this.fail('浏览器不支持安装本地语言包')
      const ok = await Constructor.install({ langs: [this.io.settings().language], processLocally: true })
      if (!this.current(signal)) return
      if (!ok) return this.fail('未能安装语言包，请检查浏览器和语言支持')
      const result = await probeRecognition(host, this.io.settings().language)
      if (!this.current(signal)) return
      this.release()
      if (result.route?.local) this.set('idle', '本地语言包已就绪，请手动开始听写')
      else this.fail(localDiagnostic(result.status, this.io.web))
    } catch {
      if (!signal.aborted) this.fail('无法安装语言包，请检查浏览器权限和网络')
    }
  }

  /** A five-second level meter, with no recording or recognition route. */
  async testMic(): Promise<void> {
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    if (!['idle', 'error'].includes(this.state.phase) || this.queue) return
    if (!hasMicrophoneApi()) return this.fail('麦克风接口不可用，请检查安全上下文和宿主权限')
    const signal = this.begin()
    this.set('starting', '等待麦克风授权 · 仅测电平')
    this.timeout(15_000, '麦克风授权超时，请手动重试')
    let acquiring = false
    try {
      const graph = (this.graph = new AudioGraph(signal))
      if (!graph.running) await graph.ready
      if (!this.current(signal)) return
      if (!graph.running) return this.fail('音频分析不可用，请手动重试')
      acquiring = true
      const input = await this.mic.acquire(signal, this.io.settings().noiseSuppression === true, (reason) => {
        if (!signal.aborted) this.fail(reason)
      })
      acquiring = false
      if (!input) return
      if (!this.current(signal)) return input.stop()
      graph.microphone(input.stream)
      const update = () => {
        if (!this.current(signal) || !graph.running) return this.stop()
        this.set('listening', '正在测试麦克风 · 5 秒后自动停止', 'live', '', false, { micLevel: graph.rms() })
      }
      const timer = setInterval(update, 100)
      signal.addEventListener('abort', () => clearInterval(timer), { once: true })
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        if (signal.aborted) return
        this.release()
        this.set('idle', '测试结束，麦克风已关闭')
      }, 5000)
      update()
    } catch (error) {
      if (signal.aborted) return
      if (acquiring && permissionDenied(error)) return this.denied()
      this.fail(acquiring ? microphoneError(error) : '无法测试麦克风，请检查设备')
    }
  }

  /** Distinct from stop(): only an explicit finish can advance a manual recording. */
  finishRecording(): void {
    if (!this.allowed()) return this.stop()
    if (this.state.recording) this.finishCapture?.()
  }

  // The cloud selector only applies to deliberate ordinary dictation.
  // An already paired offline engine may still handle a local-only turn.
  private useLocalService(s: Settings, localOnly: boolean) {
    return s.offlineAsr || (localOnly && s.remoteAsr && this.io.pairedLocalAsr?.() === true)
  }

  private async recordInstruction(
    s: Settings,
    wake: boolean,
    interrupted: boolean,
    afterReply: boolean,
    remote: boolean,
  ): Promise<void> {
    const provider = remote ? this.io.remoteRecognize : this.io.offlineRecognize
    if (!provider) return this.fail('语音服务尚未连接，请检查配对和模型配置')
    if (!canCapture()) return this.fail('宿主不支持本机录音，请改用键盘输入')
    const signal = this.begin()
    this.set('starting', remote ? '远程听写 · 将向服务商发送录音' : '本机听写 · 等待麦克风授权')
    this.timeout(20_000, '麦克风授权超时，请手动重试')
    let acquiring = false
    try {
      const graph = (this.graph = new AudioGraph(signal))
      if (!graph.running) await graph.ready
      if (!this.current(signal)) return
      if (!graph.running) return this.fail('音频输入未就绪，请手动重试')
      acquiring = true
      // A service route uses only this explicitly granted input. Web Speech
      // is never started alongside it, even when both APIs are available.
      const input = await this.mic.acquire(signal, s.noiseSuppression === true, (reason) => {
        if (!signal.aborted) this.fail(reason)
      })
      acquiring = false
      if (!input) return
      if (!this.current(signal)) return input.stop()
      graph.microphone(input.stream)
      const cue = !wake && !afterReply && !interrupted && this.wakeCue(graph, s)
      const notBefore = performance.now() + (cue ? 180 : 0)
      // Service engines may not supply confidence. Scale the local onset
      // threshold for wake only (0.5 is neutral). Always require the keyword.
      const onset = s.vadThreshold * (wake ? 1.5 - s.wakeSensitivity : 1)
      const detector = new VoiceActivity(onset, s.vadSilence)
      let timer: ReturnType<typeof setInterval> | undefined
      let closed = false
      let manual = false
      const closeInput = () => {
        if (closed) return
        closed = true
        clearInterval(timer)
        input.stop()
        this.finishCapture = undefined
        if (signal.aborted) return
        this.set('starting', '麦克风已关闭 · 正在准备转写')
        this.timeout(6_000, '录音处理超时，请重试')
      }
      const capture = startCapture(input.stream, signal, closeInput)
      if (!closed) {
        this.finishCapture = () => {
          if (!this.current(signal)) return this.stop()
          manual = true
          capture.finish()
        }
        timer = setInterval(() => {
          if (!this.current(signal)) return this.stop()
          if (!graph.running) return this.fail('音频采集已中断，请手动重试')
          const now = performance.now()
          if (now >= notBefore && detector.push(graph.rms(), now) && s.vad) capture.finish()
        }, 40)
        this.set(
          wake ? 'wake' : 'listening',
          wake
            ? '本机单句唤醒 · 请说 Hey Jarvis'
            : remote
              ? '远程听写 · 结束后发送录音'
              : '本机听写 · 请说一条指令',
          'live',
          '',
          false,
          { recording: true },
        )
        this.timeout(16_000, '录音超时，已取消')
      }
      void capture.completed
        .then(async (wav) => {
          if (!this.current(signal)) return
          if (!manual && !detector.started) return this.fail('没有检测到语音，录音已丢弃')
          // The only audio handoff. Confirm the exact route again at the moment
          // of transfer. Never send wake or interruption samples to a cloud API.
          const current = this.io.settings()
          if (
            remote
              ? !current.remoteAsr || current.offlineAsr || wake || interrupted || afterReply
              : !this.useLocalService(current, wake || interrupted || afterReply)
          )
            return this.stop()
          this.set('starting', remote ? '远程服务转写中' : '本机服务转写中')
          if (!this.current(signal)) return
          this.timeout(90_000, '转写超时，已取消')
          const result = await provider(wav, s.language, signal)
          if (!this.current(signal)) return
          const text = typeof result?.text === 'string' ? result.text.trim() : ''
          if (!text || text.length > 8192) return this.fail('未识别到有效指令，请手动重试')
          if (!wake) return this.accept(text, interrupted)
          const command = afterWakeWord(text)
          if (
            command === undefined ||
            (result.confidence !== undefined && !confidentWake(result.confidence, s.wakeSensitivity))
          )
            return this.fail('未检测到明确的 Hey Jarvis，已结束监听')
          const chirped = this.wakeCue(graph, s)
          clearTimeout(this.timer)
          const proceed = () => {
            if (!this.current(signal)) return
            if (command) return this.accept(command, false)
            if (s.localReply && !s.muted && s.volume > 0)
              return this.playCompleted(s.language === 'en-GB' ? 'Ready.' : '我在。', 'wake')
            void this.listen(false, false, 'silent')
          }
          if (chirped) this.timer = setTimeout(proceed, 125)
          else proceed()
        })
        .catch((error) => {
          if (!signal.aborted) this.fail(serviceError(error, remote, '听写'))
        })
    } catch (error) {
      if (signal.aborted) return
      if (acquiring && permissionDenied(error)) return this.denied()
      this.fail(acquiring ? microphoneError(error) : '本机录音不可用，请检查宿主支持')
    }
  }

  start(wake = false): Promise<void> {
    return this.listen(wake, false)
  }

  private async listen(
    wake: boolean,
    interrupted: boolean,
    afterReply: boolean | 'silent' = false,
  ): Promise<void> {
    if (this.disposed) return
    if (!this.allowed()) return this.fail('请在前台启用语音交互')
    if (!hasMicrophoneApi()) {
      return this.fail('麦克风接口不可用，请检查安全上下文和宿主权限')
    }
    const s = this.io.settings()
    if (afterReply && (!s.panel || s.collapsed || (afterReply === true && (!s.localReply || s.muted))))
      return this.stop()
    if (interrupted && (!s.bargeIn || !s.listenAfterBreak || !s.panel || s.collapsed)) return this.stop()
    // A relay ASR can receive audio only after a deliberate one-shot request.
    // Neither wake, post-wake nor post-interruption sessions can select it.
    const remote = s.remoteAsr === true && !s.offlineAsr && !wake && !interrupted && !afterReply
    if (this.useLocalService(s, wake || interrupted || !!afterReply) || remote)
      return this.recordInstruction(s, wake, interrupted, !!afterReply, remote)
    const signal = this.begin()
    this.set('starting', interrupted ? '已打断 · 检查本地语音' : '检查本地语音支持')
    this.timeout(30_000, '启动超时，请检查麦克风授权并手动重试')
    let acquiring = false
    try {
      const graph = (this.graph = new AudioGraph(signal))
      const { route: result, status } = await probeRecognition(
        window as SpeechWindow,
        s.language,
        wake,
        !interrupted && !afterReply && s.cloudAsr,
      )
      if (!this.current(signal)) return
      if (!result) return this.fail((interrupted ? '已打断 · ' : '') + localDiagnostic(status, this.io.web))
      const { recognizer, local } = result
      this.set('starting', local ? '本地识别 · 等待麦克风授权' : '浏览器识别 · 可能上传录音')
      // Local permission request. This plugin-owned stream is the only source
      // used to draw a live waveform. Stop it before any transcript is submitted.
      acquiring = true
      const input = await this.mic.acquire(signal, s.noiseSuppression === true, (reason) => {
        if (!signal.aborted) this.fail(reason)
      })
      acquiring = false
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
        let answerWake = false
        let chirped = false
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          if (!result?.isFinal) continue
          const transcript = result[0]?.transcript
          let text: string | undefined = typeof transcript === 'string' ? transcript.trim() : undefined
          if (!text) continue
          if (waiting) {
            if (
              result[0]?.confidence !== undefined &&
              !confidentWake(result[0].confidence, s.wakeSensitivity)
            )
              continue
            text = afterWakeWord(text)
            if (text === undefined) continue
            waiting = false
            chirped = this.wakeCue(graph, s)
            this.set('listening', '已唤醒 · 请说指令', 'live')
            this.timeout(15_000)
            if (!text) {
              answerWake = s.localReply === true && !s.muted && s.volume > 0
              if (!answerWake) armEndpoint(chirped)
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
        if (answerWake) {
          // A separate wake word gets one local acknowledgement. Close the
          // recognition track first, so the answer cannot trigger itself.
          halt()
          clearTimeout(this.timer)
          this.set('starting', '已唤醒 · 准备本地应答')
          const answer = () => {
            if (this.current(signal)) this.playCompleted(s.language === 'en-GB' ? 'Ready.' : '我在。', 'wake')
          }
          if (chirped) this.timer = setTimeout(answer, 125)
          else answer()
        }
      }
      recognizer.onerror = (event) => {
        if (signal.aborted || halted) return
        if (event.error === 'not-allowed') return this.denied()
        this.fail(recognitionError(event.error))
      }
      recognizer.onend = () => {
        if (!halted && !signal.aborted)
          this.fail(waiting ? '监听已结束，未检测到唤醒词' : '未识别到指令，请手动重试')
      }
      // Network boundary: only an explicitly opted-in one-shot browser service
      // may process audio remotely. Wake always requires processLocally=true.
      // Older engines can ignore optional arguments. Never retry start() without
      // the track or silently switch recognition services after an error.
      if (
        local ? recognizer.processLocally !== true : wake || interrupted || afterReply || s.cloudAsr !== true
      ) {
        return this.fail('识别模式不可用，已停止')
      }
      recognizer.start(input.track)
      if (halted || !this.current(signal)) return
      if (!wake) armEndpoint(!interrupted && !afterReply && this.wakeCue(graph, s))
      this.set(
        wake ? 'wake' : 'listening',
        interrupted
          ? '已打断 · 请说一条指令（仅本地）'
          : wake
            ? '本地监听 · 请说 Hey Jarvis'
            : local
              ? '本地识别 · 请说指令'
              : '浏览器识别 · 可能上传录音',
        'live',
      )
      this.timeout(wake ? 120_000 : 15_000)
    } catch (error) {
      if (signal.aborted) return
      if (acquiring && permissionDenied(error)) return this.denied()
      if (acquiring) return this.fail(microphoneError(error))
      this.fail(interrupted ? '已打断朗读，本地识别不可用' : '无法启动识别，请检查音轨支持与麦克风权限')
    }
  }

  /** Fixed local responses can never use a remote voice, activate ASR or send a prompt. */
  private acknowledge(message: string, cue = true) {
    if (!this.allowed()) return
    this.set('idle', message)
    const s = this.io.settings()
    if (s.localReply && !s.muted && s.volume > 0) this.playCompleted(message, 'local', message)
    else if (cue) this.confirmTone()
  }

  /** Only the same fictional HUD scan used by the panel is reported. */
  report(progressOnly = false): void {
    if (!this.allowed()) return
    if (['starting', 'listening', 'wake', 'confirm', 'sending'].includes(this.state.phase)) return
    this.stop()
    const s = this.io.settings()
    const percent = scanPercent(s)
    const en = s.language === 'en-GB'
    const status = en ? (s.hud ? 'Display on, ' : 'Display off, ') : s.hud ? '界面已开启，' : '界面已关闭，'
    const progress = en ? `simulated scan at ${percent} percent.` : `模拟扫描进度百分之${percent}。`
    this.io.event?.('report')
    this.acknowledge((progressOnly ? '' : status) + progress)
  }

  private localAction(command: LocalCommand) {
    const s = this.io.settings()
    const en = s.language === 'en-GB'
    if (command === 'hello') return this.acknowledge(en ? 'Hello, I am ready.' : '你好，随时可以开始。')
    if (command === 'status' || command === 'progress') {
      this.set('idle', idleVoice.message)
      return this.report(command === 'progress')
    }
    if (command === 'scan') {
      this.set('idle', idleVoice.message)
      this.io.scan()
      const active = s.hud && s.effects && s.motion
      return this.acknowledge(
        en
          ? active
            ? 'Simulated scan started.'
            : 'Scan effects are off.'
          : active
            ? '已启动模拟扫描。'
            : '扫描特效已关闭。',
        false,
      )
    }
    if (command === 'mute' || command === 'unmute') {
      const muted = command === 'mute'
      this.io.patch({ muted })
      return this.acknowledge(
        en ? (muted ? 'Speech muted.' : 'Speech restored.') : muted ? '播报已静音。' : '播报声音已恢复。',
      )
    }
    const step = command === 'louder' ? 10 : -10
    const percent = Math.min(100, Math.max(0, Math.round(s.volume * 100) + step))
    this.io.patch({ volume: percent / 100 })
    this.acknowledge(en ? `Volume at ${percent} percent.` : `音量百分之${percent}。`)
  }

  private applyAction(action?: VoiceAction, patch?: Partial<Settings>, local?: LocalCommand): void {
    if (local) return this.localAction(local)
    if (action) {
      // Never submit a draft or mutate history here. The host confirms actions
      // against the original session before executing them.
      if (!this.io.command) return this.fail('此版本未提供该语音操作')
      this.set('idle', '已请求界面操作')
      this.commandTone()
      this.io.command(action)
    } else if (patch) {
      this.io.patch(patch)
      this.acknowledge(this.io.settings().language === 'en-GB' ? 'Display updated.' : '已调整显示设置。')
    } else this.fail('无法确认该界面操作')
  }

  private accept(text: string, interrupted: boolean): void {
    if (this.queue) this.dropQueue(true)
    this.release()
    this.io.event?.('command')
    const input = afterWakeWord(text) ?? text
    const action = voiceCommand(input)
    const patch = skinCommand(input)
    const local = localCommand(input, this.io.settings().localReply)
    if (action || patch || local) {
      // Loud ambient sounds can trigger the interruption gate. Even benign
      // skin and scrolling commands from this path need manual confirmation.
      if (interrupted) {
        this.set('confirm', '核对后执行界面操作', 'none', text, true)
        this.commandTone()
        this.timeout(60_000)
      } else this.applyAction(action, patch, local)
    } else if (!this.io.web && !interrupted && this.io.settings().autoSend === true) {
      void this.dispatch(text)
    } else {
      this.set(
        'confirm',
        this.io.web ? '核对后填入网页输入框，不自动发送' : '确认后发送给当前会话',
        'none',
        text,
      )
      this.commandTone()
      this.timeout(60_000)
    }
  }

  async confirm(): Promise<void> {
    if (this.state.phase !== 'confirm') return
    if (!this.allowed()) return this.stop()
    if (this.state.reviewAction) {
      const input = afterWakeWord(this.state.draft) ?? this.state.draft
      this.release()
      this.applyAction(
        voiceCommand(input),
        skinCommand(input),
        localCommand(input, this.io.settings().localReply),
      )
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
    if (sent) {
      this.set('idle', this.io.web ? '已填入网页输入框，尚未发送' : '已交给 DSH')
      this.confirmTone()
    } else this.fail(this.io.web ? '无法填入，请检查网页输入框' : 'DSH 未确认发送，请检查当前会话')
  }

  private dropQueue(block: boolean): void {
    clearTimeout(this.queueTimer)
    clearTimeout(this.pauseTimer)
    this.queueTimer = this.pauseTimer = undefined
    this.gapUntil = 0
    this.queue?.clear()
    this.queue = undefined
    this.reading = false
    this.streamBlocked = block
  }

  /** Call on a new assistant attempt. Late deltas cannot undo a user stop. */
  beginStream(): void {
    if (this.disposed) return
    if (this.queue?.purpose === 'reply') this.stop()
    this.cancelStream()
    this.explicitStream = true
    this.finished = false
    if (!this.canStream()) return
    this.streamBlocked = false
    this.queue = new SpeechQueue()
    this.boundQueue()
  }

  /** Don't interrupt independent dictation, a local answer or manual preview. */
  cancelStream(): void {
    this.streamBlocked = true
    if (this.queue?.purpose !== 'stream') return
    const owned = this.reading
    this.dropQueue(true)
    if (owned) this.stop()
  }

  private canStream(): boolean {
    const s = this.io.settings()
    return (
      this.allowed() &&
      !s.muted &&
      s.volume > 0 &&
      (!this.queue || this.queue.purpose === 'stream') &&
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
    if (
      !delta ||
      this.disposed ||
      this.streamBlocked ||
      (this.finished && (this.explicitStream || this.queue))
    )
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
    if (this.streamBlocked || !this.canStream() || !text.trim()) {
      this.cancelStream()
      if (!this.explicitStream) this.streamBlocked = false
      return
    }
    this.queue ??= new SpeechQueue()
    clearTimeout(this.queueTimer)
    if (!this.queue.finish(text)) return this.cancelStream()
    this.pump()
  }

  private pump(): void {
    const queue = this.queue
    if (!queue || this.pauseTimer || (this.reading && this.operation)) return
    const s = this.io.settings()
    if (
      !this.allowed() ||
      s.muted ||
      (queue.purpose === 'reply' && !s.autoRead) ||
      (queue.localOnly && !s.localReply) ||
      (queue.purpose === 'stream' && !this.canStream())
    )
      return this.stop()
    // Natural gaps in streamed output already count towards the requested pause.
    // Neither the microphone nor a provider request stays open during this wait.
    const wait = this.gapUntil - performance.now()
    if (wait > 0 && queue.pending) {
      this.set('speaking', '句间停顿')
      this.pauseTimer = setTimeout(() => {
        this.pauseTimer = undefined
        if (this.queue === queue) this.pump()
      }, Math.ceil(wait))
      return
    }
    const sentence = queue.shift()
    if (sentence) {
      this.reading = true
      const profile = prosody(sentence, s, queue.lastVolume)
      queue.lastVolume = profile.volume
      this.speak(sentence, profile)
    } else if (queue.sealed) {
      const owned = this.reading
      this.dropQueue(queue.purpose !== 'stream' && this.streamBlocked)
      if (owned) {
        this.release()
        // Only completing this particular acknowledgement can re-arm local
        // one-shot recognition. Stops, failures and stale callbacks never do.
        if (queue.purpose === 'wake') void this.listen(false, false, true)
        else this.set('idle', queue.completion ?? idleVoice.message)
      }
    } else if (this.reading) {
      this.set('speaking', '等待下一句')
    }
  }

  private spoken(signal: AbortSignal, pause: number): void {
    if (signal.aborted) return
    if (!this.reading || !this.current(signal)) return this.stop()
    this.release()
    this.gapUntil = performance.now() + pause
    this.pump()
  }

  private playCompleted(text: string, purpose: Exclude<SpeechPurpose, 'stream'>, completion?: string) {
    this.stop()
    if (!this.allowed() || this.io.settings().muted) return
    const queue = new SpeechQueue(purpose, completion)
    if (!queue.finish(text)) return this.fail('内容过长或为空，未朗读')
    this.queue = queue
    this.pump()
  }

  reply(text: string): void {
    const s = this.io.settings()
    if (!this.allowed() || s.muted || !(s.volume > 0) || !s.autoRead || !text.trim()) return
    if (this.queue?.purpose === 'wake' || ['confirm', 'listening', 'starting'].includes(this.state.phase))
      return
    this.playCompleted(text, 'reply')
  }

  preview(): void {
    if (!this.allowed()) return this.fail('请先启用语音交互')
    const s = this.io.settings()
    if (s.muted) return this.fail('播报已静音')
    if (!(s.volume > 0)) return this.fail('音量为零，请调高后试听')
    this.playCompleted(
      s.language === 'en-GB' ? 'Voice ready, how may I help?' : '系统已就绪，有什么可以帮你？',
      'preview',
    )
  }

  private speak(text: string, profile: Prosody): void {
    const s = this.io.settings()
    const signal = this.begin(true) // Close wake detection and all prior mic tracks.
    if (s.muted || !(s.volume > 0) || !this.queue) return this.stop()
    // An explicitly imported short reply is only eligible for our own local
    // messages. Never expose assistant text or dictated content to the lookup.
    let clip: Blob | undefined
    try {
      if (this.queue.localOnly) clip = this.io.localClip?.(text)
    } catch {
      return this.fail('无法读取本地短答')
    }
    // Remote providers are ineligible for wake acknowledgements and HUD reports.
    if (clip || s.tts === 'bridge' || s.tts === 'offline' || (s.tts === 'remote' && !this.queue.localOnly)) {
      if (!clip && this.io.web && s.tts === 'bridge') return this.fail('网页模式未提供外部合成适配器')
      void this.speakLocal(text, signal, s, profile, clip)
      return
    }
    const language = profile.language
    const queue = this.queue
    try {
      const synth = window.speechSynthesis
      if (
        !synth ||
        typeof synth.getVoices !== 'function' ||
        typeof synth.speak !== 'function' ||
        typeof synth.cancel !== 'function' ||
        typeof window.SpeechSynthesisUtterance !== 'function'
      )
        return this.fail('当前环境不支持系统播报，请检查本机语音服务')
      if (synth.speaking || synth.pending || synth.paused) return this.fail('系统语音正在被占用')
      resolveSystemVoice(
        synth,
        {
          language,
          primary: s.language,
          chosen: s.systemVoice,
          alternate: language === s.language ? undefined : this.io.voiceFor?.(language),
          localOnly: queue.localOnly,
          allowCloud: s.cloudTts,
        },
        queue.voicePins.get(language),
        signal,
        (voice) => {
          if (!this.current(signal) || queue !== this.queue) return
          // A provider can reuse a local URI for a remote voice after an OS
          // change. Require a fresh manual selection even between replies.
          if (language === s.language && s.systemVoice && voice.voiceURI === s.systemVoice) {
            const selected = this.selectedServices.get(language)
            if (selected?.uri === s.systemVoice && selected.local !== voice.localService) {
              this.fail('所选音色的服务类型已变化，请切回自动后重新选择')
              return
            }
            this.selectedServices.set(language, { uri: s.systemVoice, local: voice.localService })
          }
          queue.voicePins.set(language, voiceKey(voice))
          this.speakSystem(synth, voice, text, s, signal, profile)
        },
        () => this.set('starting', '等待系统载入音色'),
        (message) => this.fail(message),
      )
    } catch {
      if (!signal.aborted) this.fail('无法获取系统音色，请手动刷新')
    }
  }

  private onPlayback(signal: AbortSignal, s: Settings) {
    if (!this.current(signal) || !this.queue) return
    if (!this.queue.announced) {
      this.queue.announced = true
      this.io.event?.('speak')
    }
    // Short command acknowledgements never acquire a microphone.
    if (!this.queue.localOnly) this.watchInterruption(signal, s)
  }

  /** Opt-in local interruption is armed only when audio actually starts. */
  private watchInterruption(signal: AbortSignal, s: Settings) {
    if (s.bargeIn !== true || !s.panel || s.collapsed || !this.current(signal) || !hasMicrophoneApi()) return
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
        this.io.event?.('interrupt')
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
      (message) => {
        // No automatic re-arm on the next phrase after a device switch.
        if (!signal.aborted) this.fail(message)
      },
    )
  }

  private speakSystem(
    synth: SpeechSynthesis,
    voice: SpeechSynthesisVoice,
    text: string,
    s: Settings,
    signal: AbortSignal,
    profile: Prosody,
  ) {
    if (!this.current(signal) || this.io.settings().muted) return this.stop()
    const cloud =
      !this.queue?.localOnly &&
      profile.language === s.language &&
      s.cloudTts === true &&
      !!s.systemVoice &&
      voice.voiceURI === s.systemVoice
    try {
      const local = voice.localService
      const key = voiceKey(voice)
      const present = () => {
        try {
          return synth.getVoices().some((candidate) => voiceKey(candidate) === key)
        } catch {
          return false
        }
      }
      if (synth.speaking || synth.pending || synth.paused) return this.fail('系统语音正在被占用')
      const line = new window.SpeechSynthesisUtterance(text)
      line.voice = voice
      line.lang = voice.lang
      line.pitch = profile.pitch
      line.rate = profile.rate
      line.volume = profile.volume
      let started = false
      let active = false
      // Observe only the lifetime of our own utterance. A removed or re-routed
      // voice cannot silently hand the next phrase to a different provider.
      const catalogChanged = () => {
        if (active && !signal.aborted && !present()) this.fail('当前音色已移除或发生变化，请刷新音色后重试')
      }
      signal.addEventListener(
        'abort',
        () => {
          synth.removeEventListener?.('voiceschanged', catalogChanged)
          line.onstart = line.onpause = line.onend = line.onerror = null
          // The queue is shared. Do not cancel unrelated output after our utterance ended.
          if (active) {
            try {
              synth.cancel()
            } catch {
              /* The browser may already be closing. */
            }
          }
        },
        { once: true },
      )
      line.onstart = () => {
        if (started || !active || !this.current(signal)) return
        started = true
        this.onPlayback(signal, s)
      }
      line.onpause = () => {
        if (active && s.bargeIn) this.stop()
      }
      line.onend = () => {
        if (!active) return
        active = false
        queueMicrotask(() => this.spoken(signal, profile.pause))
      }
      line.onerror = (event) => {
        if (!active) return
        active = false
        if (!signal.aborted) this.fail(synthesisError(event?.error))
      }
      this.set('speaking', local ? '本地系统音色' : '远程系统音色 · 可能上传文字', 'simulated')
      this.timeout(this.queue?.purpose === 'wake' ? 8_000 : 90_000)
      // Network boundary. Only explicit cloud consent for the primary language
      // can release this phrase. Do not retry a failure with a different service.
      if (!this.current(signal) || this.io.settings().muted) return this.stop()
      if (
        !line.voice ||
        voiceKey(line.voice) !== key ||
        line.voice.localService !== local ||
        (local !== true && !(local === false && cloud && this.io.settings().cloudTts === true))
      ) {
        return this.fail('系统音色未通过隐私检查')
      }
      if (!present()) return this.fail('系统音色已变化，请手动刷新')
      synth.addEventListener?.('voiceschanged', catalogChanged)
      active = true
      synth.speak(line)
    } catch {
      if (!signal.aborted) this.fail('系统语音播放失败，请检查音色')
    }
  }

  private async speakLocal(
    text: string,
    signal: AbortSignal,
    s: Settings,
    profile: Prosody,
    clip?: Blob,
  ): Promise<void> {
    const remote = s.tts === 'remote' && !clip
    const service = remote || (s.tts === 'offline' && !clip)
    this.set('starting', clip ? '准备本地短答' : remote ? '远程合成 · 将发送朗读文字' : '本地语音合成中')
    this.timeout(this.queue?.purpose === 'wake' ? 8_000 : 90_000)
    try {
      const graph = (this.graph = new AudioGraph(signal))
      if (!graph.running) await graph.ready
      if (signal.aborted) return
      if (!this.current(signal) || this.io.settings().muted) return this.stop()
      if (!graph.running) return this.fail('无法启用音频播放，请回到前台手动试听')
      let blob = clip
      if (!blob) {
        // External boundary: exactly one explicitly selected service receives
        // this phrase. No credentials enter the queue and no route is retried.
        const provider = remote
          ? this.io.remoteSpeak
          : s.tts === 'offline'
            ? this.io.offlineSpeak
            : this.io.bridge
        if (!provider || this.io.settings().tts !== s.tts || (this.io.web && s.tts === 'bridge'))
          return this.fail('语音服务未连接，请检查配对和模型配置')
        if (remote && (!this.queue || this.queue.localOnly || s.tts !== 'remote')) return this.stop()
        blob = await provider(text, {
          language: profile.language,
          rate: profile.rate,
          pitch: profile.pitch,
          volume: profile.volume,
          signal,
        })
      }
      if (!this.current(signal)) return
      await graph.play(blob, profile.volume, () => this.spoken(signal, profile.pause))
      if (!this.current(signal)) return
      this.set('speaking', clip ? '本地短答' : remote ? '远程合成' : '本地合成', 'simulated')
      this.onPlayback(signal, s)
    } catch (error) {
      if (!signal.aborted)
        this.fail(
          clip
            ? '本地短答播放失败'
            : service
              ? serviceError(error, remote, '播报')
              : '本地语音合成或播放失败',
        )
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
    this.selectedServices.clear()
    this.disposed = true
  }
}
