import type { Settings } from '../settings'
import { packets, track, type Track } from './signals'
import type { Motion } from './animation'
import { instruments, scale } from './calibration'
import type { Sequence } from './sequence'
import { etching, dial, meter, meterShade, showMeter } from './instrument'
import { depthRings, pageEdges, sweep, polyline as stroke } from './optics'

type Surface = CanvasRenderingContext2D
type XY = readonly [number, number]
export type Trace = XY[]
const tau = 2 * Math.PI
const cyan = '#00e8ff'

export interface View {
  w: number
  h: number
  side: number
  /** Width of the plugin's reserved landing stage, in local CSS pixels. */
  stageWidth?: number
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
      for (let i = 0; i < 7; i++) {
        const angle = 0.08 + i * 0.117 + noise(i + 4) * 0.028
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
        stroke(ctx, pts, i % 3 ? '#36bde318' : '#36bde32e', 0.85)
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

export function drawPlate(ctx: Surface, view: View, settings: Settings, fallback: boolean) {
  const { w, h, side } = view
  const liveCore = settings.effects && settings.reactor
  const intensity = settings.effects && settings.glow ? settings.intensity : 0
  ctx.save()
  if (view.floating) {
    // Only edge strokes belong on this layer. Never tint the page underneath.
    ctx.clearRect(0, 0, w, h)
    ctx.translate(view.cx, view.cy)
    const traces = settings.grid ? pageEdges(ctx, view) : []
    if (liveCore && fallback) etching(ctx, view)
    ctx.restore()
    return traces.map(track)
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
  if (liveCore && showMeter(view, settings)) meterShade(ctx, view)
  if (liveCore) scale(ctx, view, settings)
  if (liveCore && fallback) etching(ctx, view)
  if (settings.effects && settings.scanlines) {
    ctx.fillStyle = '#4aaee409'
    for (let y = -view.cy; y < h - view.cy; y += 4) ctx.fillRect(-view.cx, y, w, 1)
  }
  ctx.restore()
  return traces.map(track)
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
  traces: Track[],
  clock: Motion,
  scan: number,
  fallback: boolean,
  sequence: Sequence,
) {
  const { boost, quality } = clock
  const { w, h, floating, light } = view
  ctx.clearRect(0, 0, w, h)
  ctx.save()
  ctx.translate(view.cx, view.cy)
  if (settings.reactor && fallback) dial(ctx, view, settings, clock)
  if (!floating && settings.reactor && quality > 0.46) depthRings(ctx, view, settings, clock)
  if (!floating && settings.glow && settings.reactor && settings.intensity) {
    const pulse = (0.55 + 0.42 * Math.sin(clock.pulse * 1.35) + boost * 0.12) * settings.intensity
    ctx.globalCompositeOperation = 'lighter'
    wash(ctx, view.side * (0.145 + 0.005 * clock.disturbance(settings.ripple)), '#71ceff', pulse * 0.22)
    if (quality > 0.58) {
      const energy = clock.energy(settings.ripple)
      wash(ctx, view.side * (0.077 + 0.005 * energy), '#dbf7ff', pulse * 0.19)
    }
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
      if (settings.glow && quality > 0.5) {
        ctx.globalAlpha *= 0.14 * settings.intensity
        ctx.beginPath()
        ctx.arc(x, y, r * (2.65 + Math.abs(1 - z) * 2.2), 0, tau)
        ctx.fill()
        if (quality > 0.75 && settings.drift && p.speed > 0.65 && z > 1) {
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
  packets(ctx, traces, view, settings, clock)
  instruments(ctx, view, settings, clock, sequence)
  ctx.restore()
  if (showMeter(view, settings)) meter(ctx, view, clock, sequence)
  const startup = sequence.boot < 1 && settings.scanlines
  sweep(ctx, view, settings, clock, scan <= 1 ? scan : startup ? sequence.boot : scan)
}
