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
export async function microphone(signal: AbortSignal, noiseSuppression: boolean, ended: () => void) {
  if (signal.aborted) return
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, autoGainControl: false, noiseSuppression },
    video: false,
  })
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

/**
 * Ignore isolated peaks and quiet background noise. This is energy detection,
 * not a voice classifier. A loud nearby sound can also stop playback.
 */
export class InterruptionGate {
  private floor = 0.012
  private consecutive = 0

  push(rms: number): boolean {
    if (!Number.isFinite(rms) || rms < 0 || rms > 1) {
      this.consecutive = 0
      return false
    }
    if (rms >= Math.max(0.065, this.floor * 2.8)) this.consecutive++
    else {
      this.floor = Math.min(0.06, this.floor * 0.94 + rms * 0.06)
      this.consecutive = 0
    }
    return this.consecutive >= 5
  }
}

/** Local RMS only. Never pipe this stream to a recognizer, even with cloud opt-in. */
export async function monitorPlayback(
  playback: AbortSignal,
  noiseSuppression: boolean,
  interrupt: () => void,
  status: (active: boolean) => void,
  denied: () => void,
): Promise<void> {
  if (playback.aborted) return
  const monitor = new AbortController()
  const signal = monitor.signal
  const stop = () => monitor.abort()
  playback.addEventListener('abort', stop, { once: true })
  // The cap includes any permission prompt. Long replies never re-arm the mic.
  const deadline = setTimeout(stop, 90_000)
  let poll: ReturnType<typeof setInterval> | undefined
  signal.addEventListener(
    'abort',
    () => {
      clearTimeout(deadline)
      clearInterval(poll)
      playback.removeEventListener('abort', stop)
      if (!playback.aborted) status(false)
    },
    { once: true },
  )
  try {
    // Do not acquire a microphone if the browser blocks Web Audio.
    const graph = new AudioGraph(signal)
    if (!graph.running) await graph.ready
    if (!graph.running) return stop()
    // Explicit consent is checked by the controller at playback start.
    const input = await microphone(signal, noiseSuppression, stop)
    if (signal.aborted || !input) return
    graph.microphone(input.stream)
    const gate = new InterruptionGate()
    poll = setInterval(() => {
      if (!graph.running) return stop()
      if (gate.push(graph.rms())) {
        stop()
        interrupt()
      }
    }, 40)
    status(true)
  } catch (error) {
    if (signal.aborted) return
    stop()
    if (permissionDenied(error)) denied()
  }
}
