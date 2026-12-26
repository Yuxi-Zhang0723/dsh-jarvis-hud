import { AudioGraph } from './audio'

export function hasMicrophoneApi(): boolean {
  try {
    return window.isSecureContext === true && typeof navigator.mediaDevices?.getUserMedia === 'function'
  } catch {
    // Some hosts deny access to the API itself before a permission request.
    return false
  }
}

export function permissionDenied(error: unknown): boolean {
  if (!error || typeof error !== 'object' || !('name' in error)) return false
  return ['NotAllowedError', 'PermissionDeniedError', 'SecurityError'].includes(String(error.name))
}

export function microphoneError(error: unknown): string {
  // Never surface exception text. A driver may include device names or IDs.
  const name = error && typeof error === 'object' && 'name' in error ? error.name : ''
  switch (name) {
    case 'DevicesNotFoundError':
    case 'NotFoundError':
      return '未找到麦克风，请连接设备并手动重试'
    case 'TrackStartError':
    case 'NotReadableError':
      return '麦克风可能被占用或不可用，请检查设备后重试'
    case 'OverconstrainedError':
    case 'ConstraintNotSatisfiedError':
      return '设备不支持当前采音设置，请检查降噪选项'
    case 'NotSupportedError':
      return '当前宿主不支持采音，请改用键盘输入'
    case 'InvalidStateError':
      return '当前页面未激活，请回到前台重试'
    case 'AbortError':
      return '采音启动中断，请检查设备后重试'
    case 'PendingMicrophone':
      return '仍在等待上次麦克风授权，请处理后手动重试'
    default:
      return '无法启动麦克风，请检查默认输入设备后重试'
  }
}

/**
 * Only microphone acquisition point. One permission-bound input stream, no
 * camera, device enumeration, recording, storage or transfer. Browser audio
 * processing constraints are requests, not guarantees about the hardware.
 */
export class Microphone {
  private pending = false

  async acquire(signal: AbortSignal, noiseSuppression: boolean, ended: (reason: string) => void) {
    if (signal.aborted) return
    // A browser permission prompt can outlive the utterance. Never queue many
    // prompts or claim an old permission grant for a newer playback segment.
    if (this.pending) throw new DOMException('Microphone permission pending', 'PendingMicrophone')
    const devices = navigator.mediaDevices
    this.pending = true
    let stream: MediaStream
    try {
      stream = await devices.getUserMedia({
        audio: { echoCancellation: true, autoGainControl: false, noiseSuppression },
        video: false,
      })
    } finally {
      this.pending = false
    }
    const track = stream.getAudioTracks()[0]
    let stopped = false
    const stop = () => {
      if (stopped) return
      stopped = true
      signal.removeEventListener('abort', stop)
      devices.removeEventListener?.('devicechange', changed)
      if (track) track.onended = track.onmute = null
      stream.getTracks().forEach((input) => input.stop())
    }
    const lost = (message: string) => {
      if (stopped || signal.aborted) return
      stop()
      ended(message)
    }
    // devicechange carries no trustworthy identification of the affected input.
    // Stop conservatively without enumerating devices or following a new default.
    const changed = () => lost('媒体设备已变化，请检查默认麦克风并手动重试')
    // getUserMedia cannot be aborted. Drop even a grant received after teardown.
    if (signal.aborted) return stop()
    if (!track || track.readyState !== 'live') {
      stop()
      throw new DOMException('No live microphone track', 'NotFoundError')
    }
    signal.addEventListener('abort', stop, { once: true })
    track.onended = () => lost('麦克风音轨已断开，请检查设备和权限后重试')
    track.onmute = () => lost('麦克风信号已中断，请检查静音和输入设备后重试')
    devices.addEventListener?.('devicechange', changed)
    return { stream, track, stop }
  }
}

/**
 * Ignore isolated peaks and quiet background noise. This is energy detection,
 * not a voice classifier. A loud nearby sound can also stop playback.
 */
export class InterruptionGate {
  private readonly threshold: number
  constructor(threshold = 0.055) {
    this.threshold = rmsLimit(threshold)
  }
  private floor = 0.001
  private consecutive = 0
  private bridged = false

  push(rms: number): boolean {
    if (!Number.isFinite(rms) || rms < 0 || rms > 1) {
      this.consecutive = 0
      this.bridged = false
      return false
    }
    const gate = Math.max(this.threshold, Math.min(this.floor * 2.8, this.threshold * 1.6))
    // A single softer consonant between strong frames should not reset the
    // gate. It does not count towards the five required strong frames either.
    if (rms >= gate) this.consecutive++
    else if (!this.bridged && this.consecutive >= 2 && rms >= gate * 0.68) this.bridged = true
    else {
      this.floor = Math.min(0.06, this.floor * 0.94 + rms * 0.06)
      this.consecutive = 0
      this.bridged = false
    }
    return this.consecutive >= 5
  }
}

/** Local RMS only. Never pipe this stream to a recognizer, even with cloud opt-in. */
export async function monitorPlayback(
  playback: AbortSignal,
  options: { mic: Microphone; noiseSuppression: boolean; threshold: number; limitMs: number },
  interrupt: () => void,
  status: (meter?: AudioGraph) => void,
  denied: () => void,
  failed: (message: string) => void,
): Promise<void> {
  const { mic, noiseSuppression, threshold, limitMs } = options
  if (playback.aborted || !(limitMs > 0)) return
  const monitor = new AbortController()
  const signal = monitor.signal
  const stop = () => monitor.abort()
  playback.addEventListener('abort', stop, { once: true })
  // The cap includes any permission prompt. Long replies never re-arm the mic.
  const deadline = setTimeout(stop, Math.min(limitMs, 90_000))
  let poll: ReturnType<typeof setInterval> | undefined
  signal.addEventListener(
    'abort',
    () => {
      clearTimeout(deadline)
      clearInterval(poll)
      playback.removeEventListener('abort', stop)
      if (!playback.aborted) status()
    },
    { once: true },
  )
  let acquiring = false
  try {
    // Do not acquire a microphone if the browser blocks Web Audio.
    const graph = new AudioGraph(signal)
    if (!graph.running) await graph.ready
    if (!graph.running) {
      stop()
      if (!playback.aborted) failed('音频上下文不可用，未开启打断')
      return
    }
    // Explicit consent is checked by the controller at playback start.
    acquiring = true
    const input = await mic.acquire(signal, noiseSuppression, (reason) => {
      stop()
      if (!playback.aborted) failed(reason)
    })
    acquiring = false
    if (signal.aborted || !input) return
    graph.microphone(input.stream)
    const gate = new InterruptionGate(threshold)
    poll = setInterval(() => {
      if (!graph.running) return stop()
      if (gate.push(graph.rms())) {
        stop()
        interrupt()
      }
    }, 40)
    status(graph)
  } catch (error) {
    if (signal.aborted) return
    stop()
    if (acquiring && permissionDenied(error)) denied()
    else failed(acquiring ? microphoneError(error) : '未能启动打断检测，请手动重试')
  }
}

function rmsLimit(value: number): number {
  return Number.isFinite(value) ? Math.min(0.2, Math.max(0.01, value)) : 0.055
}

/** Speech followed by sustained quiet, independent of browser ASR endpointing. */
export class VoiceActivity {
  private readonly threshold: number
  private readonly silence: number
  private frames = 0
  private lastSound?: number

  get started(): boolean {
    return this.lastSound !== undefined
  }

  constructor(threshold: number, silence: number) {
    this.threshold = rmsLimit(threshold)
    this.silence = Number.isFinite(silence) ? Math.min(2500, Math.max(400, silence)) : 950
  }

  push(rms: number, now: number): boolean {
    // Hysteresis keeps softer word endings from tripping the silence timer.
    // Reject invalid readings before arming.
    if (!Number.isFinite(now) || !Number.isFinite(rms) || rms < 0 || rms > 1) {
      this.frames = 0
      return false
    }
    const threshold = this.lastSound === undefined ? this.threshold : this.threshold * 0.82
    if (rms >= threshold) {
      if (++this.frames >= 3 || this.lastSound !== undefined) this.lastSound = now
    } else {
      this.frames = 0
    }
    return this.lastSound !== undefined && now - this.lastSound >= this.silence
  }
}
