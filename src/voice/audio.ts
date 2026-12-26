/**
 * One transient graph per operation. Only a plugin-owned microphone may feed
 * an analyser. No system audio, remote streams, playback or desktop capture.
 */
export class AudioGraph {
  private readonly context = new AudioContext()
  private analyser?: AnalyserNode
  readonly ready: Promise<void>
  private readonly samples = new Uint8Array(1024)

  constructor(private readonly signal: AbortSignal) {
    signal.addEventListener(
      'abort',
      () => {
        this.analyser = undefined
        this.samples.fill(128)
        void this.context.close().catch(() => {})
      },
      { once: true },
    )
    // Prime audio inside the activating gesture, before async capability checks.
    this.ready =
      this.context.state === 'suspended' ? this.context.resume().catch(() => {}) : Promise.resolve()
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

  /** Original, non-musical frequency sweeps generated locally. No audio assets. */
  chirp(volume: number, kind: 'wake' | 'scan' | 'break' = 'wake'): boolean {
    const scan = kind === 'scan'
    const interrupt = kind === 'break'
    if (!volume || !this.running) return false
    const ctx = this.context
    const tone = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    const duration = interrupt ? 0.07 : scan ? 0.165 : 0.105
    tone.frequency.setValueAtTime(interrupt ? 880 : scan ? 1450 : 620, t)
    tone.frequency.exponentialRampToValueAtTime(interrupt ? 165 : scan ? 280 : 1720, t + duration * 0.75)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime((scan ? 0.035 : 0.07) * volume, t + 0.008)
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
    const audio = await this.context.decodeAudioData(await blob.arrayBuffer())
    this.signal.throwIfAborted()
    if (this.context.state !== 'running') throw new Error('Audio suspended')
    const source = this.context.createBufferSource()
    const gain = this.context.createGain()
    source.buffer = audio
    gain.gain.value = volume
    source.connect(gain).connect(this.context.destination)
    this.signal.addEventListener(
      'abort',
      () => {
        source.onended = null
        source.disconnect()
        gain.disconnect()
      },
      { once: true },
    )
    source.onended = ended
    source.start()
  }
}
