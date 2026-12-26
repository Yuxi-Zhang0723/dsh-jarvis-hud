import type { Settings } from './settings'

/** A single clock-driven, fictional scan for the display and spoken reports.
 * No hardware samples, host data or account information enter this function. */
export function scanPercent(s: Settings, now = Date.now()): number {
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!s.effects || !s.motion || reduced) return 64
  return Math.floor(((now / 1000) * s.speed * s.scanSpeed) % 100)
}
