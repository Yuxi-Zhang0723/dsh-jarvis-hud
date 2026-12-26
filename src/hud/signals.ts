import type { Settings } from '../settings'
import type { Motion } from './animation'
import type { Trace, View } from './plate'

/** Cache each circuit's complete path. Animated dashes travel by arc length,
 * keeping their speed and tail length when crossing a bend. */
export function track(trace: Trace, index: number) {
  const path = new Path2D()
  let length = 0
  const points = index % 4 === 1 ? [...trace].reverse() : trace
  for (const [i, [x, y]] of points.entries()) {
    if (!i) path.moveTo(x, y)
    else {
      const [u, v] = points[i - 1]!
      length += Math.hypot(x - u, y - v)
      path.lineTo(x, y)
    }
  }
  return { path, length, delay: (index * 0.61803398875) % 1 }
}
export type Track = ReturnType<typeof track>

export function packets(
  ctx: CanvasRenderingContext2D,
  tracks: Track[],
  view: View,
  s: Settings,
  clock: Motion,
) {
  const { floating, light } = view
  const { quality, flow, boost } = clock
  ctx.save()
  ctx.lineCap = 'round'
  for (const [i, { path, length, delay }] of tracks.entries()) {
    const period = length * 1.53 + 94
    const head = (flow * (floating ? 27 : 62) + delay * period) % period
    if (head > length || !length) continue
    const fade = Math.sin((head / length) * Math.PI) ** 0.58
    const alpha = fade * (floating ? 0.44 : 0.84)
    const tail = Math.min(length * 0.17, (floating ? 15 : 37) * (1 + 0.4 * boost))
    const color = i % 7 ? (light ? '#00688c' : '#18dbff') : light ? '#b5570c' : '#ffb460'
    function band(from: number, to: number, width: number, strength: number, ink = color) {
      const start = Math.max(0, head - to)
      const span = head - from - start
      if (span <= 0) return
      ctx.lineDashOffset = -start
      ctx.globalAlpha = Math.min(1, strength * alpha)
      ctx.strokeStyle = ink
      ctx.lineWidth = width
      ctx.setLineDash([span, period])
      ctx.stroke(path)
    }
    if (s.glow && quality > 0.6) band(0, tail * 0.67, 3.6, 0.13 * s.intensity)
    if (quality > 0.52) {
      band(0.42 * tail, tail, 1, 0.35)
      band(1.12 * tail, 1.24 * tail, 0.9, 0.4)
    }
    band(0, 0.42 * tail, 1.2, 0.88)
    band(0, 2, 1.85, 1, light ? color : '#cefbff')
  }
  ctx.restore()
}
