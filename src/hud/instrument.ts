import { polyline } from './optics'
import { ramp, type Sequence } from './sequence'
import type { Motion } from './animation'
import type { View } from './plate'
import type { Settings } from '../settings'

type Surface = CanvasRenderingContext2D
const tau = Math.PI * 2
function arc(ctx: Surface, r: number, color: string, width = 1, start = 0, span = tau) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.arc(0, 0, r, start, start + span)
  ctx.stroke()
}

/** Fixed etching for the Canvas-only instrument. Cached on the same backplate
 * as the circuit grid so fallback mode never needs an extra drawing surface. */
export function etching(ctx: Surface, view: View) {
  ctx.save()
  const { side, light, floating } = view
  const ice = light ? '#00647e' : '#b8f2ff'
  const blue = light ? '#004776' : '#36cfff'
  const amber = light ? '#874b2d' : '#ffac59'
  ctx.scale(side / 500, side / 500)
  if (floating) ctx.globalAlpha = light ? 0.05 : 0.085
  for (const r of [41, 54, 84, 95, 99, 110, 146, 152, 169, 191]) arc(ctx, r, blue + '92', 0.8)
  // Split annulus with a winding on each of the 12 poles.
  for (let i = 0; i < 12; i++) {
    ctx.rotate(tau / 12)
    const edge = i % 3 === 1 ? amber : ice
    if (!floating) {
      // A single cached cutaway per pole mirrors the stepped web of the 3D part.
      arc(ctx, 129, '#0a3657', 27, -0.17, 0.34)
      arc(ctx, 131, '#051829', 38, 0.18, 0.164)
      arc(ctx, 144, '#3f728d', 3, 0.18, 0.164)
      arc(ctx, 120, edge + 'db', 3, 0.225, 0.076)
      for (let j = 0; j < 3; j++) arc(ctx, 129 + j * 3, edge + '8b', 1, 0.238, 0.048)
      for (const a of [0.19, 0.335])
        polyline(
          ctx,
          [
            [111 * Math.cos(a), 111 * Math.sin(a)],
            [144 * Math.cos(a), 144 * Math.sin(a)],
          ],
          blue + '8e',
          0.95,
        )
    }
    arc(ctx, 143, ice + 'b9', 1.6, -0.17, 0.34)
    arc(ctx, 115, blue, 1.6, -0.17, 0.34)
    arc(ctx, 106, edge + 'de', 3.2, 0.2, 0.12)
    arc(ctx, 162, blue + 'a1', 0.9, -0.14, 0.28)
    ctx.beginPath()
    for (let j = -7; j <= 7; j++) {
      const a = j * 0.023,
        c = Math.cos(a),
        s = Math.sin(a)
      ctx.moveTo(c * 119, s * 119)
      ctx.lineTo(c * 140, s * 140)
    }
    ctx.strokeStyle = blue + 'c8'
    ctx.lineWidth = 1.15
    ctx.stroke()
    ctx.strokeStyle = ice + '66'
    ctx.lineWidth = 0.75
    ctx.beginPath()
    for (let j = -9; j <= 9; j++) {
      const a = j * 0.026
      const l = j % 5 === 0 ? 184 : 179
      ctx.moveTo(Math.cos(a) * 175, Math.sin(a) * 175)
      ctx.lineTo(Math.cos(a) * l, Math.sin(a) * l)
    }
    ctx.stroke()
    arc(ctx, 186, edge, 1.2, -0.052, 0.104)
  }
  ctx.restore()
}

/** Moving disk, counter-rotating scale and wire ellipses on the 2D path. */
export function dial(ctx: Surface, view: View, s: Settings, clock: Motion) {
  const { side, light, floating } = view
  const blue = light ? '#005275' : '#69dfff'
  const ice = light ? '#005275' : '#d8f7ff'
  const energy = clock.energy(s.ripple)
  ctx.save()
  if (floating) ctx.globalAlpha = light ? 0.048 : 0.08
  ctx.scale(side / 500, side / 500)
  ctx.rotate(-clock.spin * 0.065)
  for (let i = 0; i < 6; i++) {
    ctx.rotate(tau / 6)
    arc(ctx, 197, blue + '94', 1.5, 0.04, 0.81)
    arc(ctx, 197, ice + 'dd', 2.2, 0.9, 0.038)
    arc(ctx, 78, blue + '74', 1.1, 0.14, 0.62)
  }
  ctx.rotate(clock.spin * 0.28)
  for (let i = 0; i < 6; i++) {
    ctx.rotate(tau / 6)
    arc(ctx, 63, ice + 'd0', 2.7, 0.08, 0.64)
    arc(ctx, 68, blue + 'bf', 1, 0.08, 0.8)
    arc(ctx, 63, i % 3 || floating ? blue : '#ffad5e', 2.7, 0.78, 0.12)
  }
  const radius = 36 + 1.8 * energy
  arc(ctx, radius, ice + 'b8', 1.5)
  ctx.strokeStyle = ice + '88'
  ctx.lineWidth = 0.85
  const n = clock.quality > 0.65 ? 8 : 4
  for (let j = 0; j < n; j++) {
    ctx.beginPath()
    ctx.ellipse(
      0,
      0,
      radius,
      radius * (0.42 + 0.06 * Math.sin(clock.pulse + 2 * j)),
      (j * Math.PI) / n,
      0,
      tau,
    )
    ctx.stroke()
  }
  ctx.restore()
}

/** The reserved landing area may sit between two native sidebars.
 * Never infer a free lane from window width alone. */
function clearance(view: View) {
  return Math.min(view.cx, view.w - view.cx, (view.stageWidth ?? view.w) * 0.5) - view.side * 0.56
}
export function showMeter(view: View, settings: Settings) {
  return (
    !view.floating &&
    settings.simulatedMeters &&
    settings.reactor &&
    view.cy < view.h * 0.45 &&
    clearance(view) > 218 &&
    view.cy > 120
  )
}
function location(view: View) {
  return {
    x: Math.round(view.cx - view.side * 0.56 - Math.min(clearance(view) - 30, 304)),
    height: Math.round(Math.min(98, view.side * 0.226)),
  }
}
/** Fade the rear circuit layer behind small numbers. Baked once, with no
 * text inspection or sampling of any host pixels. */
export function meterShade(ctx: Surface, view: View) {
  const { x, height } = location(view)
  for (const sign of [-1, 1]) {
    ctx.save()
    ctx.translate(x - view.cx + 70, sign * height + 10)
    ctx.scale(1, 0.48)
    const shade = ctx.createRadialGradient(0, 0, 28, 0, 0, 140)
    shade.addColorStop(0, '#030a15ec')
    shade.addColorStop(0.55, '#030a15c4')
    shade.addColorStop(1, '#030a1500')
    ctx.fillStyle = shade
    ctx.fillRect(-140, -140, 280, 280)
    ctx.restore()
  }
}

const digits = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace'

function signal(ctx: Surface, time: number, boost: number, quality: number) {
  const n = quality > 0.64 ? 58 : 30
  ctx.fillStyle = '#215071'
  for (let i = 0; i < 19; i++) ctx.fillRect(8 * i, 12, 1.2, 1.2)
  ctx.beginPath()
  for (let j = 0; j <= n; j++) {
    const t = j / n
    const peak = Math.sin(Math.PI * t) ** 2
    const value = (Math.sin(8 * Math.PI * t - time * 2) + 0.33 * Math.sin(21 * Math.PI * t + time)) * peak
    ctx.lineTo(144 * t, 12 - value * (8 + 2 * boost))
  }
  ctx.strokeStyle = '#76dcff'
  ctx.lineWidth = 1.02
  ctx.stroke()
}

function pin(ctx: Surface, x: number, y: number, hue: string) {
  ctx.save()
  ctx.translate(x, y)
  arc(ctx, 4.5, hue + 'ac', 0.9)
  ctx.fillStyle = hue
  ctx.beginPath()
  ctx.arc(0, 0, 1.8, 0, tau)
  ctx.fill()
  ctx.restore()
}

/** Two synthetic sensors are coupled to points on the guide ring. The
 * labels remain aligned while the bearings and their fine leaders track. */
export function meter(ctx: Surface, view: View, clock: Motion, sequence: Sequence) {
  const { time, boost, quality } = clock
  const { cx, cy, side } = view
  const { bearing, lock, boot } = sequence
  const { x, height } = location(view)
  const level = 0.911 + 0.026 * Math.sin(time * 0.48) + 0.012 * boost
  const hue = '#9ce6ff'
  const warm = '#ffb566'
  ctx.save()
  ctx.globalAlpha = ramp(boot, 0.21, 0.79)
  ctx.translate(x, Math.round(cy))
  const target = side * 0.513
  const tone = sequence.lock > 0.5 ? warm : hue
  for (const sign of [-1, 1]) {
    const a = (0.345 + 0.045 * Math.sin(0.52 * bearing + sign)) * (1 - 0.12 * lock)
    const dx = cx - x - target * Math.cos(a),
      dy = sign * target * Math.sin(a)
    const base = sign * height
    const kink = dx - Math.min(38, (dx - 156) * 0.53)
    polyline(
      ctx,
      [
        [0, base],
        [kink - Math.abs(base - dy), base],
        [kink, dy],
        [dx - 5, dy],
      ],
      '#79d8fa80',
      0.8,
    )
    ctx.fillStyle = sign < 0 ? warm : hue
    ctx.fillRect(0, base - 1.1, 18, 2.2)
    ctx.fillRect(20, base - 1.1, 4, 2.2)
    if (quality > 0.52) {
      const position = (time * 0.34 + (sign < 0 ? 0.35 : 0)) % 1
      ctx.fillStyle = hue
      ctx.fillRect(kink + (dx - 6 - kink) * position, dy - 1, 2, 2)
    }
    pin(ctx, dx, dy, sign < 0 ? tone : warm)
  }
  ctx.translate(0, -height)
  ctx.textAlign = 'left'
  ctx.fillStyle = '#9ddff8'
  ctx.font = '10px ' + digits
  ctx.fillText('01   FIELD  /  SIM', 0, -11)
  ctx.font = '23px ' + digits
  ctx.fillStyle = '#daefff'
  ctx.fillText((level * 100).toFixed(1), 0, 30)
  ctx.font = '11px ' + digits
  ctx.fillStyle = hue
  ctx.fillText('%', 63, 29)
  const count = 21
  for (let j = 0; j < count; j++) {
    ctx.fillStyle = j / count > level ? '#2a4c60' : j > 16 ? warm : '#8cddf8'
    ctx.fillRect(83 + j * 3, 18, 1.48, 10)
  }
  ctx.translate(0, height * 2)
  ctx.fillStyle = '#9ddff8'
  ctx.font = '10px ' + digits
  ctx.fillText('02   FLUX   /  SIM', 0, -11)
  ctx.translate(0, 6)
  signal(ctx, time, boost, quality)
  ctx.fillStyle = '#83b8d1'
  ctx.fillText('COIL  ' + String(1 + (Math.floor(time * 1.3) % 12)).padStart(2, '0'), 0, 39)
  ctx.fillStyle = '#b6e8ff'
  ctx.textAlign = 'right'
  ctx.fillText((3.18 + 0.086 * Math.cos(time * 0.7) + 0.025 * boost).toFixed(2) + ' MW', 144, 39)
  ctx.restore()
}
