/**
 * One transient graph per operation. Microphone analysis never connects to
 * speakers or a recorder. Only bridge playback and the confirmation chirp
 * connect to the audio output.
 */
export class AudioGraph {
  private readonly context = new AudioContext()
  private analyser?: AnalyserNode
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
    if (this.context.state === 'suspended') void this.context.resume().catch(() => {})
  }

  private analyse(source: AudioNode): AnalyserNode {
    const analyser = this.context.createAnalyser()
    analyser.fftSize = this.samples.length
    source.connect(analyser)
    this.analyser = analyser
    return analyser
  }

  microphone(stream: MediaStream): void {
    this.analyse(this.context.createMediaStreamSource(stream))
  }

  read(out: Uint8Array): void {
    if (!this.analyser || this.context.state !== 'running') {
      out.fill(128)
      return
    }
    this.analyser.getByteTimeDomainData(this.samples)
    const scale = this.samples.length / out.length
    for (let i = 0; i < out.length; i++) out[i] = this.samples[Math.floor(i * scale)]!
  }

  /** Original non-musical, 105 ms frequency sweep. */
  chirp(volume: number): void {
    if (!volume || this.context.state !== 'running') return
    const ctx = this.context
    const tone = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    tone.frequency.setValueAtTime(620, t)
    tone.frequency.exponentialRampToValueAtTime(1720, t + 0.075)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.07 * volume, t + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.00001, t + 0.105)
    tone.connect(gain).connect(ctx.destination)
    tone.onended = () => {
      tone.disconnect()
      gain.disconnect()
    }
    tone.start(t)
    tone.stop(t + 0.11)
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
    source.connect(gain)
    this.analyse(gain).connect(this.context.destination)
    source.onended = ended
    source.start()
  }
}
