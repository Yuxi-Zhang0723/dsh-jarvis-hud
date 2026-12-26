import type { Settings } from '../settings'
import type { Motion } from './animation'
import { depthRings, pageEdges, sweep, polyline as stroke } from './optics'

type Surface = CanvasRenderingContext2D
type XY = readonly [number, number]
export type Trace = XY[]
const tau = 2 * Math.PI
const cyan = '#00e8ff'
const warm = '#ff9522'

export interface View {
  w: number
  h: number
  side: number
  cx: number
  cy: number
  floating: boolean
  light: boolean
}

function wash(ctx: Surface, radius: number, colour: string, opacity: number) {
  ctx.save()
  ctx.globalAlpha = opacity
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
  gradient.addColorStop(0, colour)
  gradient.addColorStop(1, colour + '00')
  ctx.fillStyle = gradient
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2)
  ctx.restore()
}

/** Fixed seed, independent of the host device and of the user's activity. */
function noise(seed: number) {
  const n = Math.sin(seed * 733.37 + 33.76) * 13524.91
  return n - Math.floor(n)
}

function drawGrid(ctx: Surface, view: View) {
  const { w, h, side } = view
  const extent = Math.max(view.cx, w - view.cx)
  const dyMax = Math.max(view.cy, h - view.cy)
  const dx = Math.max(34, side / 15)
  const traces: Trace[] = []
  ctx.save()
  ctx.fillStyle = '#54ceff2a'
  for (let x = 0; x <= extent; x += dx) {
    for (const sign of [-1, 1]) {
      if (x === 0 && sign === -1) continue
      stroke(
        ctx,
        [
          [x * sign, -dyMax],
          [x * sign, dyMax],
        ],
        '#469cce11',
        0.7,
      )
      for (let y = -Math.floor(dyMax / dx); y <= dyMax / dx; y++) {
        ctx.fillRect(x * sign - 0.65, y * dx - 0.65, 1.3, 1.3)
      }
    }
  }
  for (let y = -Math.floor(dyMax / dx); y <= dyMax / dx; y++) {
    stroke(
      ctx,
      [
        [-extent, y * dx],
        [extent, y * dx],
      ],
      '#469cce11',
      0.7,
    )
  }
  // Fan traces outwards from the gauge, mirrored in both axes.
  for (const u of [-1, 1]) {
    for (const v of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const angle = 0.085 + i * 0.098
        const radius = side * (0.515 + noise(i) * 0.055)
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        const bend = Math.min(w * 0.13, (extent - x) * 0.39)
        const elbow = x + bend * (0.85 + noise(i + 13) * 0.45)
        const dy = bend * 0.63
        const pts: Trace = [
          [u * x, v * y],
          [u * elbow, v * y],
          [u * (elbow + dy), v * (y + dy)],
          [u * extent, v * (y + dy)],
        ]
        stroke(ctx, pts, i % 3 ? '#36bde321' : '#36bde336', 0.85)
        ctx.fillStyle = '#4bd8ff77'
        ctx.fillRect(u * x - 1, v * y - 1, 2, 2)
        if (i % 2 === 0) traces.push(pts)
        if (bend > 46 && i % 3 === 1) {
          // Etched terminals sit outside the reading column.
          ctx.strokeStyle = '#56dbff6b'
          ctx.beginPath()
          ctx.arc(u * elbow, v * y, 3.25, 0, tau)
          ctx.stroke()
          ctx.fillStyle = i === 4 ? '#ffa543aa' : '#4cdaf390'
          ctx.fillRect(u * elbow - 1, v * y - 1, 2, 2)
          const marker = elbow + dy + 16
          for (let step = 0; step < 6; step++) {
            const k = marker + step * 5
            stroke(
              ctx,
              [
                [u * k, v * (y + dy + 3)],
                [u * (k + 3), v * (y + dy + 7)],
              ],
              '#22cbff63',
              0.95,
            )
          }
        }
      }
    }
  }
  ctx.restore()
  return traces
}

function corona(ctx: Surface, side: number, intensity: number) {
  ctx.save()
  const ring = ctx.createRadialGradient(0, 0, 0, 0, 0, side / 2)
  // Broad, dim halo beneath the coils and a thin band on the front rim.
  ring.addColorStop(0, '#26cbff00')
  ring.addColorStop(0.31, '#26cbff00')
  ring.addColorStop(0.49, '#26cbff24')
  ring.addColorStop(0.6, '#1ca2ee0b')
  ring.addColorStop(0.68, '#26cbff00')
  ring.addColorStop(0.74, '#23d6ff11')
  ring.addColorStop(0.86, '#26cbff00')
  ctx.globalAlpha = Math.min(1, intensity)
  ctx.fillStyle = ring
  ctx.fillRect(-side / 2, -side / 2, side, side)
  ctx.scale(1, 0.095)
  wash(ctx, side * 0.65, '#0086ff', intensity * 0.25)
  ctx.scale(1, 0.18)
  wash(ctx, side * 0.59, '#44ffff', intensity * 0.29)
  ctx.restore()
}

function gauge(ctx: Surface, side: number) {
  ctx.save()
  ctx.scale(side / 500, side / 500)
  const arc = (r: number, colour: string, width = 1, a = 0, l = tau) => {
    ctx.beginPath()
    ctx.strokeStyle = colour
    ctx.lineWidth = width
    ctx.arc(0, 0, r, a, a + l)
    ctx.stroke()
  }
  arc(221, '#00daff50', 0.72)
  arc(244, '#46c8ff35', 0.7)
  arc(257, '#46c8ff23', 0.6)
  for (let i = 0; i < 360; i++) {
    ctx.rotate(tau / 360)
    const tip = i % 15 === 0 ? 211 : i % 5 === 0 ? 215 : 218
    stroke(
      ctx,
      [
        [0, 220],
        [0, tip],
      ],
      i % 15 === 0 ? '#69efff9e' : '#55c8f050',
      0.85,
    )
  }
  for (let i = 0; i < 8; i++) {
    ctx.rotate(tau / 8)
    arc(229, '#00e8ff7e', 1, 0.07, 0.26)
    arc(229, '#00e8ff2e', 1, 0.36, 0.34)
    arc(236, i % 4 ? '#36cfff80' : '#ff9522c0', 2.5, 0.09, 0.076)
    stroke(
      ctx,
      [
        [-4.5, 240],
        [0, 233],
        [4.5, 240],
      ],
      i % 2 ? '#53e0ff9b' : '#ff9522bd',
    )
    stroke(
      ctx,
      [
        [0, 248],
        [0, 264],
      ],
      '#53e0ff62',
      0.8,
    )
  }
  if (side > 395) {
    ctx.font = '8px ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#7cd9fa85'
    for (let i = 0; i < 8; i++) {
      ctx.rotate(tau / 16)
      ctx.fillText(String(i * 45 + 22.5).padStart(5, '0') + '°', 0, -230)
      ctx.rotate(tau / 16)
    }
  }
  ctx.restore()
}

export function drawPlate(ctx: Surface, view: View, settings: Settings) {
  const { w, h, side } = view
  const liveCore = settings.effects && settings.reactor
  const intensity = settings.effects && settings.glow ? settings.intensity : 0
  ctx.save()
  if (view.floating) {
    // Only edge strokes belong on this layer. Never tint the page underneath.
    ctx.clearRect(0, 0, w, h)
    ctx.translate(view.cx, view.cy)
    const traces = settings.grid ? pageEdges(ctx, view) : []
    ctx.restore()
    return traces
  }
  ctx.fillStyle = '#030711'
  ctx.fillRect(0, 0, w, h)
  ctx.translate(view.cx, view.cy)
  wash(ctx, side * 1.06, '#003761', 0.37)
  if (intensity > 0) {
    if (settings.depth && liveCore) {
      ctx.save()
      // Cool rear halo and an offset, slightly warmer reflection on the near rim.
      ctx.scale(1.13, 0.72)
      ctx.translate(-side * 0.26, -side * 0.32)
      wash(ctx, side * 0.54, '#0188ca', intensity * settings.depth * 0.14)
      ctx.translate(side * 0.56, side * 0.64)
      wash(ctx, side * 0.33, '#ec8228', intensity * settings.depth * 0.065)
      ctx.restore()
    }
    wash(ctx, side * 0.77, '#006498', intensity * 0.2)
    if (liveCore) {
      wash(ctx, side * 0.42, '#00b4ea', intensity * 0.18)
      wash(ctx, side * 0.15, cyan, intensity * 0.56)
      wash(ctx, side * 0.08, '#b6ffff', Math.min(1, intensity * 0.88))
      corona(ctx, side, intensity)
    }
  }
  const traces = settings.grid ? drawGrid(ctx, view) : []
  if (liveCore) gauge(ctx, side)
  if (settings.effects && settings.scanlines) {
    ctx.fillStyle = '#4aaee409'
    for (let y = -view.cy; y < h - view.cy; y += 4) ctx.fillRect(-view.cx, y, w, 1)
  }
  ctx.restore()
  return traces
}

const specks = Array.from({ length: 204 }, (_, i) => ({
  x: noise(i),
  y: noise(i + 180),
  speed: noise(i + 390),
  size: noise(i + 530),
  z: noise(i + 810) - 0.5,
}))

export function drawMotion(
  ctx: Surface,
  view: View,
  settings: Settings,
  traces: Trace[],
  clock: Motion,
  scan: number,
) {
  const { time, boost } = clock
  const { w, h, floating, light } = view
  ctx.clearRect(0, 0, w, h)
  ctx.save()
  ctx.translate(view.cx, view.cy)
  if (!floating && settings.reactor) depthRings(ctx, view, settings, clock)
  if (!floating && settings.glow && settings.reactor && settings.intensity) {
    const pulse = (0.55 + 0.42 * Math.sin(clock.pulse * 1.35) + boost * 0.12) * settings.intensity
    ctx.globalCompositeOperation = 'lighter'
    wash(ctx, view.side * (0.145 + 0.005 * clock.disturbance(settings.ripple)), '#42e7ff', pulse * 0.22)
    if (settings.ripple && settings.pulse) {
      const travel = (clock.pulse * 0.35) % 1
      ctx.beginPath()
      ctx.strokeStyle = '#91fbff'
      ctx.globalAlpha = 0.15 * settings.ripple * Math.sin(Math.PI * travel) * settings.intensity
      ctx.arc(0, 0, (0.065 + travel * 0.2) * view.side, 0, tau)
      ctx.stroke()
      ctx.globalAlpha = 1
    }
    ctx.globalCompositeOperation = 'source-over'
  }
  if (settings.particles) {
    const count = clock.density(settings.density)
    const tick = clock.drift
    ctx.fillStyle = light ? '#005975' : '#92eaff'
    for (let i = 0; i < count; i++) {
      const p = specks[i]!
      const z = 1 + settings.depth * p.z * 0.65
      const speed = (4 + 11 * p.speed) * z
      const sway = Math.sin(tick * 0.2 + i) * 12 * z
      // In transparent mode even the nearest specks stay outside the reading column.
      const x = floating
        ? (i % 2 ? 1 : -1) * (w / 2 - 6 - p.x * Math.min(68, w * 0.085) - sway * 0.18)
        : p.x * w - view.cx + sway
      const y = (1 - ((p.y + (tick * speed) / h) % 1)) * h - view.cy
      const r = (0.48 + p.size * 0.88) * z
      const luminance = (0.38 + Math.sin(tick * p.speed * 2 + i) * 0.23) * (floating ? 0.52 : 1)
      ctx.globalAlpha = luminance
      ctx.beginPath()
      ctx.arc(x, y, r, 0, tau)
      ctx.fill()
      if (settings.glow) {
        ctx.globalAlpha *= 0.14 * settings.intensity
        ctx.beginPath()
        ctx.arc(x, y, r * (2.65 + Math.abs(1 - z) * 2.2), 0, tau)
        ctx.fill()
        if (settings.drift && p.speed > 0.65 && z > 1) {
          const length = speed * (0.27 + boost * 0.18)
          stroke(
            ctx,
            [
              [x, y],
              [x - 0.7 * Math.cos(tick * 0.2 + i), y + length],
            ],
            light ? '#005975' : cyan,
            1.2,
          )
        }
      }
    }
    ctx.globalAlpha = 1
  }
  for (const [i, trace] of traces.entries()) {
    const phase = (clock.flow * 0.27 + noise(i) * 5) % 5
    if (phase >= 3) continue
    const segment = Math.floor(phase)
    const start = trace[segment]!,
      end = trace[segment + 1]!
    const t = phase % 1
    const project = (u: number): XY => [
      start[0] + (end[0] - start[0]) * u,
      start[1] + (end[1] - start[1]) * u,
    ]
    const head = project(t)
    const colour = i % 7 ? (light ? '#00688c' : cyan) : light ? '#b5570c' : warm
    const alpha = Math.sin((phase * Math.PI) / 3) * (floating ? 0.5 : 0.78)
    if (settings.glow) {
      ctx.globalAlpha = alpha * 0.12 * settings.intensity
      stroke(ctx, [project(Math.max(0, t - 0.2)), head], colour, 3.2)
    }
    ctx.globalAlpha = alpha
    stroke(ctx, [project(Math.max(0, t - 0.12)), head], colour, 1.1)
    ctx.fillStyle = light ? colour : '#d8ffff'
    ctx.fillRect(head[0] - 1, head[1] - 1, 2, 2)
    if (t > 0.26) {
      ctx.globalAlpha *= 0.55
      stroke(ctx, [project(t - 0.26), project(t - 0.21)], colour, 0.8)
    }
  }
  ctx.restore()
  // A compact, wholly synthetic signal strip. Omit it in tight or active reading layouts.
  if (
    !floating &&
    settings.simulatedMeters &&
    settings.reactor &&
    view.cy < h * 0.45 &&
    w - view.cx > view.side * 0.55 + 254
  ) {
    const x = Math.round(2 * view.cx - w + 40),
      y = Math.round(view.cy - 45)
    ctx.save()
    ctx.translate(x, y)
    ctx.fillStyle = '#031426d9'
    ctx.fillRect(-10, -18, 140, 116)
    stroke(
      ctx,
      [
        [-10, 2],
        [-10, -18],
        [24, -18],
      ],
      '#2185a9',
    )
    stroke(
      ctx,
      [
        [96, 98],
        [130, 98],
        [130, 78],
      ],
      '#2185a9',
    )
    ctx.font = '10px ui-monospace, monospace'
    ctx.fillStyle = '#78c2df'
    ctx.fillText('ARC  /  SIMULATED', 0, 1)
    ctx.fillStyle = '#d0f4ff'
    ctx.font = '19px ui-monospace, monospace'
    ctx.fillText((91.7 + 2.2 * Math.sin(time * 0.48)).toFixed(1) + ' %', 0, 28)
    for (let i = 0; i < 32; i++) {
      const strength = 0.5 + 0.25 * Math.cos(i * 0.42 - time * 1.6) + 0.16 * Math.sin(i * 1.9 + time)
      const level = Math.round(3 + 26 * strength)
      ctx.fillStyle = i === 23 ? warm : i < 23 ? '#30cbe0ae' : '#226685'
      ctx.fillRect(i * 3.75, 67 - level, 2, level)
    }
    ctx.fillStyle = '#87bad2'
    ctx.font = '10px ui-monospace, monospace'
    ctx.fillText(
      'COIL  ' +
        String(1 + (Math.floor(time * 2) % 12)).padStart(2, '0') +
        '    ' +
        (3.2 + 0.1 * Math.cos(time)).toFixed(2) +
        ' MW',
      0,
      85,
    )
    ctx.restore()
  }
  sweep(ctx, view, settings, time, scan)
}
