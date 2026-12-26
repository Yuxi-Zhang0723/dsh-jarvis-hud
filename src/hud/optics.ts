import type { Settings } from '../settings'
import type { Trace, View } from './plate'
import type { Motion } from './animation'

type Surface = CanvasRenderingContext2D
const tau = 2 * Math.PI
const accent = (light: boolean) => (light ? '#006284' : '#29efff')
const amber = (light: boolean) => (light ? '#ae5200' : '#ff9522')

export function polyline(ctx: Surface, pts: Trace, colour: string, width = 1) {
  ctx.strokeStyle = colour
  ctx.lineWidth = width
  ctx.beginPath()
  for (const [x, y] of pts) ctx.lineTo(x, y)
  ctx.stroke()
}

/** Unobtrusive calibration marks confined to the margins of arbitrary pages.
 * Coordinates are relative to the centre, including the returned signal paths. */
export function pageEdges(ctx: Surface, view: View) {
  const { w, h, light } = view
  const traces: Trace[] = []
  const ink = accent(light)
  const x = w / 2 - 9
  const y = h / 2 - 9
  if (x < 58 || y < 65) return traces
  const edge = Math.min(29, w * 0.036)
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      ctx.save()
      ctx.scale(sx, sy)
      ctx.translate(-x, -y)
      const end = Math.min(x * 0.67, 340)
      const tip = Math.min(0.28 * end, 76)
      polyline(
        ctx,
        [
          [0, 42],
          [0, 11],
          [11, 0],
          [tip, 0],
          [tip + 6, 6],
          [end, 6],
        ],
        ink + '4d',
        0.9,
      )
      polyline(
        ctx,
        [
          [13, 5],
          [tip - 5, 5],
        ],
        ink + '95',
        1.6,
      )
      polyline(
        ctx,
        [
          [end - 26, 6],
          [end - 12, 6],
        ],
        amber(light) + '94',
        1.6,
      )
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = ink + '52'
        ctx.fillRect(4, 24 + i * 5, i % 3 ? 3 : 6, 0.8)
      }
      for (let j = 0; j < 3; j++) {
        const a = y * (0.26 + 0.072 * j)
        const k = 1 + j * 4
        const path: Trace = [
          [k, a],
          [k, y * 0.57 + j * 5],
          [edge + k, y * 0.57 + j * 5 + edge],
          [edge + k, y * 0.79 + j * 10],
        ]
        polyline(ctx, path, ink + (j ? '2c' : '52'), 0.8)
        if (j === 1) {
          traces.push(path.map(([px, py]) => [(px - x) * sx, (py - y) * sy]))
          ctx.strokeStyle = ink + '62'
          ctx.beginPath()
          ctx.arc(edge + k, y * 0.79 + j * 10, 2, 0, tau)
          ctx.stroke()
        }
      }
      ctx.restore()
    }
  }
  for (const s of [-1, 1]) {
    ctx.save()
    ctx.scale(s, 1)
    ctx.translate(-x, 0)
    polyline(
      ctx,
      [
        [1, -46],
        [1, -19],
        [6, -14],
        [6, 14],
        [1, 19],
        [1, 46],
      ],
      ink + '66',
    )
    polyline(
      ctx,
      [
        [10, -5],
        [15, 0],
        [10, 5],
      ],
      amber(light) + 'bc',
      1.5,
    )
    ctx.restore()
  }
  return traces
}

/** Sparse foreground blades and a dim floating arc on a slower focal plane. */
export function depthRings(ctx: Surface, view: View, settings: Settings, clock: Motion) {
  const { side } = view
  if (!settings.depth || side < 180) return
  ctx.save()
  ctx.globalAlpha = Math.min(1, settings.depth * (0.68 + clock.boost * 0.13))
  ctx.scale(side / 500, side / 500)
  const v = clock.spin
  const shift = settings.depth * 3.5
  ctx.translate(shift * Math.sin(v * 0.32), shift * Math.cos(v * 0.29))
  ctx.rotate(-v * 0.025)
  for (let i = 0; i < 6; i++) {
    ctx.rotate(tau / 6)
    ctx.beginPath()
    ctx.arc(266, 0, 1, 0, tau)
    ctx.fillStyle = '#93fcffbf'
    ctx.fill()
    ctx.strokeStyle = '#36cce97a'
    ctx.lineWidth = 0.65
    ctx.beginPath()
    ctx.arc(0, 0, 266, 0, 0.32)
    ctx.stroke()
    polyline(
      ctx,
      [
        [266, 0],
        [271, 4],
        [271, 11],
      ],
      '#36cce97a',
      0.75,
    )
    for (let j = 0; j < 5; j++) {
      const a = j * 0.026 + 0.4
      const r = j === 0 ? 272 : 268
      const ca = Math.cos(a),
        sa = Math.sin(a)
      polyline(
        ctx,
        [
          [ca * 263, sa * 263],
          [ca * r, sa * r],
        ],
        j === 0 ? '#ff9f45b4' : '#7bdcee70',
      )
    }
  }
  ctx.restore()
}

/** No pointer tracking. A symmetric pair of brackets follows the intersections
 * of the scan plane with the circular gauge, or the page margins in overlay mode. */
export function sweep(ctx: Surface, view: View, settings: Settings, time: number, scan: number) {
  const { w, h, cx, cy, side, light, floating } = view
  const flash = scan >= 0 && scan <= 1
  if (!settings.scanlines && !flash) return
  const fraction = flash ? scan : ((time * settings.scanSpeed) / 8) % 1
  const trail = h * (flash ? 0.19 : 0.07)
  const y = fraction * (h + trail)
  const ink = accent(light)
  const beam = ctx.createLinearGradient(0, y - trail, 0, y)
  beam.addColorStop(0, ink + '00')
  beam.addColorStop(1, ink + (floating ? (flash ? '0c' : '03') : flash ? '30' : '0a'))
  ctx.fillStyle = beam
  ctx.fillRect(0, y - trail, w, trail)
  ctx.fillStyle = floating ? ink + (flash ? '32' : '0f') : flash ? '#b8ffffbc' : '#76f7ff2e'
  ctx.fillRect(0, y, w, flash ? 1.5 : 0.85)
  const r = side * 0.525
  const height = y - cy
  const crosses = !floating && settings.reactor && Math.abs(height) < r
  if (!settings.focusGlow || (!crosses && !floating && !flash)) return
  const offset = crosses ? Math.sqrt(r * r - height * height) : w / 2 - 19
  // Fade at the two tangencies to avoid an abrupt jump between the rim and edge.
  const fade = !floating && settings.reactor ? Math.min(1, Math.abs(Math.abs(height) - r) / 24) : 1
  const power = fade * Math.min(1, settings.focusGlow * (flash ? 0.99 : 0.67))
  for (const s of [-1, 1]) {
    ctx.save()
    ctx.translate((crosses ? cx : w / 2) + s * offset, y)
    ctx.scale(s, 1)
    if (settings.glow && settings.intensity) {
      ctx.save()
      ctx.scale(floating ? 1.45 : 3.4, 0.55)
      const corona = ctx.createRadialGradient(0, 0, 0, 0, 0, 21)
      corona.addColorStop(0, ink + 'df')
      corona.addColorStop(0.25, ink + '65')
      corona.addColorStop(1, ink + '00')
      ctx.globalAlpha = Math.min(1, power * settings.intensity * settings.focusGlow)
      ctx.fillStyle = corona
      ctx.fillRect(-21, -21, 42, 42)
      ctx.restore()
    }
    ctx.globalAlpha = power
    ctx.fillStyle = light ? ink : '#f1ffff'
    ctx.fillRect(-2.6, -1.1, 5.2, 2.2)
    polyline(
      ctx,
      [
        [3, -6],
        [8, -6],
        [11, -3],
        [11, 3],
        [8, 6],
        [3, 6],
      ],
      ink,
      1.15,
    )
    polyline(
      ctx,
      [
        [-4, -4],
        [-8, 0],
        [-4, 4],
      ],
      amber(light),
      1.35,
    )
    ctx.restore()
  }
}
