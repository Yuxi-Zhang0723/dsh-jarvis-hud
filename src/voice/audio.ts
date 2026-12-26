import type { Settings } from '../settings'

/** Original continuous sweeps. No samples, melodies, musical pitches or external URLs. */
const sweeps = {
  // start Hz, inflection Hz, end Hz, duration seconds, peak gain
  boot: [315, 980, 1560, 0.205, 0.058],
  lock: [1380, 1695, 680, 0.126, 0.048],
  command: [805, 1555, 1305, 0.095, 0.049],
  wake: [540, 1290, 1715, 0.105, 0.066],
  scan: [1490, 930, 260, 0.165, 0.038],
  confirm: [780, 1325, 1165, 0.088, 0.05],
  break: [950, 360, 165, 0.07, 0.057],
} as const

export type Cue = keyof typeof sweeps
const RELEASE_SECONDS = 0.012

/**
 * One transient graph per operation. Only a plugin-owned microphone may feed
 * an analyser. No system audio, remote streams, playback or desktop capture.
 */
export class AudioGraph {
  private readonly context = new AudioContext()
  private analyser?: AnalyserNode
  private stopPlayback?: () => void
  readonly ready: Promise<void>
  private readonly samples = new Uint8Array(1024)

  constructor(private readonly signal: AbortSignal) {
    if (signal.aborted) {
      this.ready = Promise.resolve()
      this.close()
      return
    }
    signal.addEventListener(
      'abort',
      () => {
        this.analyser = undefined
        this.samples.fill(128)
        // Only an active output buffer may outlive this synchronous abort.
        // Microphone tracks, analysers and their timers release immediately.
        if (this.stopPlayback) this.stopPlayback()
        else this.close()
      },
      { once: true },
    )
    // Prime audio inside the activating gesture, before async capability checks.
    this.ready =
      this.context.state === 'suspended' ? this.context.resume().catch(() => {}) : Promise.resolve()
  }

  private close() {
    try {
      void this.context.close().catch(() => {})
    } catch {
      /* A browser may already be tearing the context down. */
    }
  }

  get running() {
    return !this.signal.aborted && this.context.state === 'running'
  }

  microphone(stream: MediaStream): void {
    const analyser = this.context.createAnalyser()
    analyser.fftSize = this.samples.length
    const source = this.context.createMediaStreamSource(stream)
    // Analysis only: leave the output disconnected to avoid echo.
    source.connect(analyser)
    this.signal.addEventListener(
      'abort',
      () => {
        source.disconnect()
        analyser.disconnect()
      },
      { once: true },
    )
    this.analyser = analyser
  }

  private sample(): boolean {
    if (!this.analyser || !this.running) return false
    this.analyser.getByteTimeDomainData(this.samples)
    return true
  }

  rms(): number {
    if (!this.sample()) return 0
    let sum = 0
    for (const byte of this.samples) sum += ((byte - 128) / 128) ** 2
    return Math.sqrt(sum / this.samples.length)
  }

  read(out: Uint8Array): void {
    if (!this.sample()) {
      out.fill(128)
      return
    }
    const scale = this.samples.length / out.length
    for (let i = 0; i < out.length; i++) out[i] = this.samples[Math.floor(i * scale)]!
  }

  /** A single short, smoothly enveloped oscillator per cue. */
  chirp(volume: number, kind: Cue = 'wake', style: Settings['cueStyle'] = 'soft'): boolean {
    if (!(volume > 0) || !this.running) return false
    const [start, bend, end, duration, peak] = sweeps[kind]
    const clear = style === 'clear'
    const brightness = clear ? 1.08 : 0.82
    const ctx = this.context
    const tone = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    tone.type = clear ? 'triangle' : 'sine'
    tone.frequency.setValueAtTime(start * brightness, t)
    tone.frequency.exponentialRampToValueAtTime(bend * brightness, t + duration * 0.32)
    tone.frequency.exponentialRampToValueAtTime(end * brightness, t + duration * 0.9)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(peak * Math.min(1, volume) * (clear ? 1 : 0.65), t + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.00001, t + duration)
    tone.connect(gain).connect(ctx.destination)
    const disconnect = () => {
      tone.onended = null
      tone.disconnect()
      gain.disconnect()
      this.signal.removeEventListener('abort', disconnect)
    }
    tone.onended = disconnect
    this.signal.addEventListener('abort', disconnect, { once: true })
    tone.start(t)
    tone.stop(t + duration + 0.005)
    return true
  }

  async play(blob: Blob, volume: number, ended: () => void): Promise<void> {
    if (blob.size === 0 || blob.size > 16 * 1024 * 1024) throw new Error('Invalid audio length')
    this.signal.throwIfAborted()
    if (!this.running) await this.ready
    this.signal.throwIfAborted()
    const audio = await this.context.decodeAudioData(await blob.arrayBuffer())
    this.signal.throwIfAborted()
    if (this.context.state !== 'running') throw new Error('Audio suspended')
    const source = this.context.createBufferSource()
    const gain = this.context.createGain()
    source.buffer = audio
    gain.gain.value = volume
    source.connect(gain).connect(this.context.destination)
    const disconnect = () => {
      this.stopPlayback = undefined
      source.onended = null
      source.disconnect()
      gain.disconnect()
    }
    source.onended = () => {
      if (this.signal.aborted) return
      disconnect()
      ended()
    }
    this.stopPlayback = () => {
      // Remove the semantic completion callback before fading. An aborted
      // wake acknowledgement must never arm the next microphone.
      source.onended = null
      const owner = window
      let timer: ReturnType<typeof setTimeout> | undefined
      let done = false
      const cleanup = () => {
        if (done) return
        done = true
        clearTimeout(timer)
        owner.removeEventListener('pagehide', cleanup)
        source.removeEventListener?.('ended', cleanup)
        try {
          disconnect()
        } finally {
          this.close()
        }
      }
      if (this.context.state !== 'running' || document.hidden) return cleanup()
      try {
        // Let the audio clock drive the ramp. The timer is only a fallback
        // for a suspended renderer or a missing AudioBufferSource ended event.
        const now = this.context.currentTime
        const end = now + RELEASE_SECONDS
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(0, end)
        source.addEventListener('ended', cleanup, { once: true })
        owner.addEventListener('pagehide', cleanup, { once: true })
        timer = setTimeout(cleanup, 40)
        source.stop(end)
      } catch {
        cleanup()
      }
    }
    try {
      source.start()
    } catch (error) {
      disconnect()
      throw error
    }
  }
}
