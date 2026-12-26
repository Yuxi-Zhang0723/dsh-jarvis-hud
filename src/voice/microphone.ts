import { AudioGraph } from './audio'

export function permissionDenied(error: unknown): boolean {
  if (!error || typeof error !== 'object' || !('name' in error)) return false
  return ['NotAllowedError', 'PermissionDeniedError', 'SecurityError'].includes(String(error.name))
}

/**
 * Only microphone acquisition point. One permission-bound input stream, no
 * camera, device enumeration, recording, storage or transfer. Browser audio
 * processing constraints are requests, not guarantees about the hardware.
 */
export class Microphone {
  private pending = false

  async acquire(signal: AbortSignal, noiseSuppression: boolean, ended: () => void) {
    if (signal.aborted) return
    // A browser permission prompt can outlive the utterance. Never queue many
    // prompts or claim an old permission grant for a newer playback segment.
    if (this.pending) throw new Error('Microphone permission pending')
    this.pending = true
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({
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
      if (track) track.onended = null
      stream.getTracks().forEach((input) => input.stop())
    }
    // getUserMedia cannot be aborted. Drop even a grant received after teardown.
    if (signal.aborted) return stop()
    if (!track || track.readyState !== 'live') {
      stop()
      throw new Error('No live microphone track')
    }
    signal.addEventListener('abort', stop, { once: true })
    track.onended = () => {
      stop()
      ended()
    }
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
  try {
    // Do not acquire a microphone if the browser blocks Web Audio.
    const graph = new AudioGraph(signal)
    if (!graph.running) await graph.ready
    if (!graph.running) return stop()
    // Explicit consent is checked by the controller at playback start.
    const input = await mic.acquire(signal, noiseSuppression, stop)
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
    if (permissionDenied(error)) denied()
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
