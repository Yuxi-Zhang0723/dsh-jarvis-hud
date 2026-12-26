import type { Settings } from '../settings'

type Timing = Pick<
  Settings,
  'bootSequence' | 'bootDuration' | 'reticleSpeed' | 'targeting' | 'speed' | 'interactionSpeed'
>

export function ramp(value: number, from: number, to: number) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

/** Foreground-only timing. No timers survive the canvas. Input supplies a
 * single pulse, never a pointer location, key, target or document content. */
export class Sequence {
  boot = 1
  private acquire = 1
  lock = 0
  bearing = 0

  get active() {
    return this.boot < 1 || this.acquire < 1
  }

  start() {
    this.boot = 0
  }

  target() {
    this.acquire = 0
  }

  finish() {
    this.boot = this.acquire = 1
    this.lock = 0
  }

  step(seconds: number, s: Timing) {
    if (!s.bootSequence || s.bootDuration <= 0) this.boot = 1
    else this.boot = Math.min(1, this.boot + (seconds * 1000) / s.bootDuration)
    if (!s.targeting) {
      this.acquire = 1
      this.lock = 0
      return
    }
    this.bearing += seconds * s.speed * s.reticleSpeed
    this.acquire = Math.min(1, this.acquire + (seconds * s.speed * s.interactionSpeed) / 0.92)
    // A short pull-in, a stable capture and a longer, soft release.
    this.lock = Math.max(
      ramp(this.boot, 0.29, 0.64) * (1 - ramp(this.boot, 0.79, 1)),
      ramp(this.acquire, 0, 0.2) * (1 - ramp(this.acquire, 0.44, 1)),
    )
  }
}
