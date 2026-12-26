/** The only feedback is the elapsed time between rendered frames. All times
 * here are monotonic milliseconds, local to one mounted background. */
type Limit = { fps: 30 | 60; adaptive: boolean }
const idleAfter = 15_000
const stableFor = 8_000
const levels = [60, 30, 20, 12] as const

export class FrameBudget {
  private previous?: number
  private deadline = 0
  private activeAt?: number
  private step = 0
  private pressure = 0
  private stable = 0
  private ceiling = 0
  private adaptive = false
  private idle = false

  get fps() {
    return this.idle ? 12 : levels[this.step]!
  }

  /** Workload is independent of the saved preferences. Only adapt after a
   * timing downgrade, and retain full detail at the user's normal ceiling. */
  get quality() {
    if (!this.adaptive || this.fps === this.ceiling) return 1
    return this.fps === 30 ? 0.8 : this.fps === 20 ? 0.6 : 0.38
  }

  /** Never integrate time spent asleep into the next simulation step. */
  pause() {
    this.previous = undefined
    this.deadline = this.pressure = this.stable = 0
  }

  activity(now: number) {
    this.activeAt = now
    if (!this.idle) return false
    this.idle = false
    this.pause()
    return true
  }

  /** Give the browser one refresh cycle to service the requested frame. */
  sleep(now: number) {
    return Math.max(0, Math.floor(this.deadline - now - 1000 / 60))
  }

  /** Null skips all rendering. A zero delta paints a stationary frame. */
  tick(now: number, limit: Limit, force = false): number | null {
    if (this.ceiling !== limit.fps || this.adaptive !== limit.adaptive) {
      this.pause()
      this.ceiling = limit.fps
      this.adaptive = limit.adaptive
      this.step = levels.indexOf(limit.fps)
      this.activeAt = now
    }
    this.activeAt ??= now
    const idle = limit.adaptive && now - this.activeAt >= idleAfter
    if (idle !== this.idle) {
      this.idle = idle
      this.pressure = this.stable = 0
    }
    if (!force && now + 0.75 < this.deadline) return null
    const dt = this.previous === undefined ? 0 : Math.max(0, now - this.previous)
    this.previous = now
    if (limit.adaptive && !idle && !force && dt > 0) {
      const missed = dt > (1000 / this.fps) * 1.4
      this.pressure = Math.max(0, this.pressure + (missed ? 2 : -1))
      this.stable = missed ? 0 : this.stable + dt
      // Six consecutive misses lower the ceiling. Brief spikes should not
      // permanently degrade motion; recovery is deliberately much slower.
      if (this.pressure >= 12 || this.stable >= stableFor) {
        this.step =
          this.pressure >= 12
            ? Math.min(levels.length - 1, this.step + 1)
            : Math.max(levels.indexOf(limit.fps), this.step - 1)
        this.pressure = this.stable = 0
      }
    }
    const interval = 1000 / this.fps
    const lag = force ? 0 : Math.max(0, now - (this.deadline || now))
    this.deadline = now + interval - Math.min(lag, interval / 2)
    return Math.min(100, dt) / 1000
  }
}

type Speeds = { speed: number; spin: number; pulse: number; drift: number; flow: number; streamBoost: number }

/** Continuously integrate each phase. Changing speed or entering a reply never
 * repositions existing particles or instantaneously rotates the instrument. */
export class Motion {
  time = 0
  spin = 0
  pulse = 0
  drift = 0
  flow = 0
  boost = 0
  quality = 1

  advance(seconds: number, settings: Speeds, streaming: boolean, detail = 1) {
    // Use wall time for the quality ramp so slow motion cannot delay relief.
    if (seconds > 0) this.quality += (this.quality - detail) * Math.expm1(-seconds * 3)
    const dt = seconds * settings.speed
    if (dt <= 0) return
    const target = streaming ? settings.streamBoost : 0
    const rate = target > this.boost ? 5 : 2.5
    // Exact solution of b' = rate * (target - b), and integral of b over dt.
    const change = (this.boost - target) * Math.expm1(-rate * dt)
    const response = Math.max(0, target * dt - change / rate)
    this.boost += change
    this.time += dt
    this.spin += (dt + 0.18 * response) * settings.spin
    this.pulse += (dt + 0.25 * response) * settings.pulse
    this.drift += (dt + 0.38 * response) * settings.drift
    this.flow += (dt + 0.85 * response) * settings.flow
  }

  density(base: number) {
    return Math.min(204, Math.round(base * (1 + this.boost * 0.35) * this.quality))
  }

  /** A slower second harmonic drives the outer magnetic field separately. */
  energy(amount: number) {
    return amount * (Math.sin(this.pulse * 0.94) + 0.17 * Math.sin(this.pulse * 2.82)) * 0.8
  }

  disturbance(amount: number) {
    const t = this.pulse
    return amount * (0.72 * Math.sin(1.35 * t) + 0.28 * Math.sin(3.1 * t)) * (1 + this.boost * 0.16)
  }
}
