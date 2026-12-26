import type { Motion } from './animation'
import type { Settings } from '../settings'
import type { View } from './plate'
import { polyline } from './optics'
import { ramp, type Sequence } from './sequence'

type Surface = CanvasRenderingContext2D
const pi = Math.PI
const rad = pi / 180
const blue = '#51d8ff'
const frost = '#cff7ff'
const amber = '#ffad54'
const font = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace'

function arc(ctx: Surface, r: number, start: number, span: number, width: number, ink: string) {
  ctx.strokeStyle = ink
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.arc(0, 0, r, start * rad, (start + span) * rad)
  ctx.stroke()
}

/** Etched scale, painted once at the backing plate's higher resolution.
 * Numerals stay upright. Inner and outer rules share an angular datum. */
export function scale(ctx: Surface, view: View, settings: Settings) {
  const { side } = view
  ctx.save()
  ctx.scale(side / 500, side / 500)
  if (settings.depth && side > 240) {
    ctx.save()
    ctx.globalAlpha = Math.min(1, 0.6 * settings.depth)
    for (const sign of [-1, 1]) {
      ctx.save()
      ctx.rotate(sign * 0.215)
      ctx.scale(1.45, 0.64)
      arc(ctx, 232, 0, 360, 1, '#49baff3b')
      arc(ctx, 236, 5, 50, 0.65, '#49baff40')
      arc(ctx, 236, 185, 50, 0.65, '#49baff40')
      ctx.restore()
    }
    ctx.restore()
  }
  // Tint the annulus only. Leave the centre clear for the physical assembly.
  const shade = ctx.createRadialGradient(0, 0, 196, 0, 0, 257)
  shade.addColorStop(0, '#03111c00')
  shade.addColorStop(0.27, '#092a3b8a')
  shade.addColorStop(0.42, '#071925ba')
  shade.addColorStop(0.75, '#0925388e')
  shade.addColorStop(1, '#07152400')
  ctx.fillStyle = shade
  ctx.fillRect(-258, -258, 516, 516)
  arc(ctx, 209, 0, 360, 0.72, '#55d6f68a')
  arc(ctx, 224, 0, 360, 0.86, '#65d9f35a')
  arc(ctx, 242, 0, 360, 0.85, '#66d5f764')
  arc(ctx, 255, 0, 360, 0.75, '#6ac0e032')
  for (let i = 0; i < 12; i++) {
    const a = 30 * i
    arc(ctx, 213, a + 1.4, 27.2, 2.1, '#2367888e')
    arc(ctx, 213, a + 1.4, i % 3 ? 8.4 : 17.2, 1.55, i % 3 ? '#79dfff9a' : '#97eeffee')
    arc(ctx, 246, a + 2, 26, 1, '#3892b382')
    arc(ctx, 247, a + 2.4, 4.4, 2.4, i % 6 === 1 ? amber : '#42cce9af')
    if (i % 3 !== 0) arc(ctx, 248, a + 20, 7.5, 1, '#caeaff67')
  }
  // Offset quadrants with three degrees of subdivisions in a single stroke.
  const step = side > 270 ? 1 : 2
  for (let tier = 0; tier < 3; tier++) {
    ctx.beginPath()
    for (let deg = 0; deg < 360; deg += step) {
      const level = deg % 10 === 0 ? 2 : deg % 5 === 0 ? 1 : 0
      if (tier !== level) continue
      const x = Math.cos(deg * rad),
        y = Math.sin(deg * rad)
      const inside = tier === 2 ? 215 : tier === 1 ? 218 : 220.5
      ctx.moveTo(inside * x, inside * y)
      ctx.lineTo(224 * x, 224 * y)
    }
    ctx.strokeStyle = tier === 2 ? '#9eeeffd6' : tier === 1 ? '#8bd3ef98' : '#72bedb83'
    ctx.lineWidth = tier === 2 ? 1.35 : 0.82
    ctx.stroke()
  }
  for (let i = 0; i < 24; i++) {
    const a = i * 15 * rad
    if (i % 2 === 0) {
      const cardinal = i % 6 === 0
      ctx.save()
      ctx.rotate(a)
      polyline(
        ctx,
        [
          [0, -239],
          [0, -253],
          [-2.5, -256],
        ],
        cardinal ? '#ffbc6bc0' : '#94dfff82',
        1.15,
      )
      if (cardinal) {
        polyline(
          ctx,
          [
            [-6, -238],
            [0, -229],
            [6, -238],
          ],
          amber,
          1.55,
        )
        polyline(
          ctx,
          [
            [-9, -243],
            [-6, -240],
            [6, -240],
            [9, -243],
          ],
          '#d7f9ffe0',
          0.9,
        )
      }
      ctx.restore()
    } else if (side > 315) {
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = (side < 390 ? 10.5 : 9) + 'px ' + font
      ctx.fillStyle = '#9ce9ffb0'
      ctx.fillText(String(15 * i).padStart(3, '0'), Math.sin(a) * 233, -Math.cos(a) * 233)
    }
  }
  ctx.restore()
}

function aim(ctx: Surface, view: View, settings: Settings, clock: Motion, sequence: Sequence) {
  const { bearing, lock, boot } = sequence
  const { side } = view
  if (side < 140) return
  const t = bearing * 0.35
  const r = 185 + 30 * (1 - ramp(boot, 0.1, 0.62)) - 32 * lock
  ctx.save()
  ctx.scale(side / 500, side / 500)
  const center = 1 - ramp(boot, 0.29, 0.72)
  ctx.rotate(0.79 + center * 0.35 + Math.sin(t) * 0.055 * (1 - lock))
  for (let i = 0; i < 4; i++) {
    ctx.rotate(pi / 2)
    const dynamic = i % 2 === 0 ? amber : '#adf2ff'
    arc(ctx, r, -9, 18, 0.8, dynamic + '7d')
    arc(ctx, r + 3, -8, 6, 1.3, dynamic)
    arc(ctx, r + 3, 2, 6, 1.3, dynamic)
    polyline(
      ctx,
      [
        [r + 6, -4.5],
        [r - 1, 0],
        [r + 6, 4.5],
      ],
      dynamic,
      1.45,
    )
    if (lock > 0.02 || center > 0.02) {
      ctx.save()
      ctx.globalAlpha = Math.max(center * 0.6, lock)
      const x = 72 + 20 * (1 - lock)
      polyline(
        ctx,
        [
          [x + 8, -7],
          [x, -4],
          [x, 4],
          [x + 8, 7],
        ],
        dynamic,
        1.5,
      )
      ctx.fillStyle = dynamic
      ctx.fillRect(x + 11, -0.6, 16, 1.2)
      ctx.fillRect(x + 29, -0.6, 4, 1.2)
      ctx.restore()
    }
  }
  ctx.restore()
  if (clock.quality < 0.46) return
  const sweep = bearing * 12 + 110 * boot
  // Two opposing read heads. Fading segments avoid per-frame shadows or filters.
  ctx.save()
  ctx.scale(side / 500, side / 500)
  for (let j = 0; j < 2; j++) {
    const a = sweep + 180 * j
    if (settings.glow && settings.intensity) {
      for (let k = 0; k < 6; k++) {
        ctx.globalAlpha = (1 - k / 6) * Math.min(1, settings.intensity) * 0.55
        arc(ctx, 258, a - 5 * (k + 1), 5, 1.9, blue)
      }
      ctx.globalAlpha = 1
    }
    arc(ctx, 258, a - 2, 2.5, 2, frost)
    ctx.save()
    ctx.rotate(a * rad)
    polyline(
      ctx,
      [
        [251, 0],
        [263, 0],
        [266, 3],
      ],
      frost,
      1,
    )
    ctx.restore()
  }
  ctx.restore()
}

function ignition(ctx: Surface, view: View, settings: Settings, sequence: Sequence) {
  const { side } = view
  const { boot } = sequence
  const reveal = ramp(boot, 0, 0.78)
  const fade = 1 - ramp(boot, 0.76, 1)
  ctx.save()
  ctx.scale(side / 500, side / 500)
  ctx.globalAlpha = fade
  for (let i = 0; i < 4; i++) {
    const start = 90 * i - 90
    const span = 85 * reveal
    arc(ctx, 252, start, 85, 3, '#3979a068')
    arc(ctx, 252, start, span, 2.5, blue)
    arc(ctx, 252, start + span, 1.2, 4, frost)
    arc(ctx, 144 + 29 * reveal, start + 83 - span, span, 0.95, '#aff7ffc0')
  }
  if (settings.simulatedMeters && side > 270 && view.cy < view.h * 0.45) {
    ctx.textAlign = 'center'
    ctx.fillStyle = '#031628f2'
    ctx.fillRect(-56, 105, 112, 20)
    ctx.fillStyle = frost
    ctx.font = '11px ' + font
    ctx.fillText('ALIGN   ' + String(Math.round(reveal * 100)).padStart(3, '0') + '%', 0, 119)
  }
  ctx.restore()
}

/** Keep all moving text inside the home stage. On arbitrary pages only
 * slim alignment marks run within the existing side rails. */
export function instruments(ctx: Surface, view: View, settings: Settings, clock: Motion, sequence: Sequence) {
  if (view.floating) {
    if (!settings.targeting || !settings.reactor || view.w < 330 || view.h < 190) return
    const a = sequence.bearing * 0.65
    const x = view.w / 2 - 23
    const y = (1 - sequence.lock) * view.h * 0.14 * Math.sin(a)
    ctx.save()
    ctx.globalAlpha = 0.36 + 0.34 * sequence.lock
    for (const sign of [-1, 1]) {
      ctx.save()
      ctx.translate(sign * x, sign * y)
      ctx.scale(sign, 1)
      polyline(
        ctx,
        [
          [2, -10],
          [-2, -6],
          [-2, 6],
          [2, 10],
        ],
        view.light ? '#005275' : blue,
        1.2,
      )
      ctx.fillStyle = view.light ? '#a4571f' : amber
      ctx.fillRect(-7, -1.25, 3, 2.5)
      ctx.restore()
    }
    ctx.restore()
    return
  }
  if (settings.reactor) {
    if (settings.targeting) aim(ctx, view, settings, clock, sequence)
    if (sequence.boot < 1) ignition(ctx, view, settings, sequence)
  }
}
