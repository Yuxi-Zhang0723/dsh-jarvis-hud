import type { Settings } from '../settings'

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
  dpr: number
}

function stroke(ctx: Surface, pts: Trace, colour: string, width = 1) {
  ctx.strokeStyle = colour
  ctx.lineWidth = width
  ctx.beginPath()
  for (const [x, y] of pts) ctx.lineTo(x, y)
  ctx.stroke()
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

function gauge(ctx: Surface, side: number, fallback: boolean) {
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
  if (fallback) {
    // Retain a quiet two-dimensional instrument if WebGL2 is unavailable.
    for (const r of [43, 59, 67, 95, 103, 145, 158, 164, 180, 191]) arc(r, '#00dfff89', 1)
    for (let i = 0; i < 12; i++) {
      ctx.rotate(tau / 12)
      arc(108, '#97faffb3', 2, 0.07, 0.38)
      arc(142, '#0ae2ffbf', 4, 0.07, 0.38)
      arc(177, '#31bfffaa', 2, 0.07, 0.38)
      arc(129, i % 3 ? '#1eb6ce99' : '#ff9522cc', 3, -0.034, 0.068)
      arc(62, '#80ffffbf', 2.5, 0, 0.48)
      for (let j = 0; j < 13; j++) {
        const a = 0.07 + j * 0.031
        const x = Math.cos(a)
        const y = Math.sin(a)
        stroke(
          ctx,
          [
            [111 * x, 111 * y],
            [139 * x, 139 * y],
          ],
          '#25e1ff84',
          1.4,
        )
        stroke(
          ctx,
          [
            [74 * x, 74 * y],
            [89 * x, 89 * y],
          ],
          '#19b5e7a0',
        )
      }
    }
    arc(40, '#72fdffb3', 2)
    arc(32, '#d7ffffb3', 1.2)
  }
  ctx.restore()
}

export function drawPlate(ctx: Surface, view: View, settings: Settings, fallback: boolean) {
  const { w, h, side } = view
  const liveCore = settings.effects && settings.reactor
  const intensity = settings.effects && settings.glow ? settings.intensity : 0
  ctx.save()
  ctx.fillStyle = '#030711'
  ctx.fillRect(0, 0, w, h)
  ctx.translate(view.cx, view.cy)
  wash(ctx, side * 1.06, '#003761', 0.37)
  if (intensity > 0) {
    wash(ctx, side * 0.77, '#006498', intensity * 0.2)
    if (liveCore) {
      wash(ctx, side * 0.42, '#00b4ea', intensity * 0.18)
      wash(ctx, side * 0.15, cyan, intensity * 0.56)
      wash(ctx, side * 0.08, '#b6ffff', Math.min(1, intensity * 0.88))
      corona(ctx, side, intensity)
    }
  }
  const traces = settings.grid ? drawGrid(ctx, view) : []
  if (liveCore) gauge(ctx, side, fallback)
  if (settings.effects && settings.scanlines) {
    ctx.fillStyle = '#4aaee409'
    for (let y = -view.cy; y < h - view.cy; y += 4) ctx.fillRect(-view.cx, y, w, 1)
  }
  ctx.restore()
  return traces
}

const specks = Array.from({ length: 120 }, (_, i) => ({
  x: noise(i),
  y: noise(i + 180),
  speed: noise(i + 390),
  size: noise(i + 530),
}))

export function drawMotion(
  ctx: Surface,
  view: View,
  settings: Settings,
  traces: Trace[],
  time: number,
  scan: number,
) {
  const { w, h } = view
  ctx.clearRect(0, 0, w, h)
  ctx.save()
  ctx.translate(view.cx, view.cy)
  if (settings.glow && settings.reactor && settings.intensity) {
    const pulse = (0.55 + 0.42 * Math.sin(time * settings.pulse * 1.35)) * settings.intensity
    ctx.globalCompositeOperation = 'lighter'
    wash(ctx, view.side * 0.145, '#42e7ff', pulse * 0.17)
    ctx.globalCompositeOperation = 'source-over'
  }
  if (settings.particles) {
    const tick = time * settings.drift
    ctx.fillStyle = '#92eaff'
    for (const [i, p] of specks.entries()) {
      if (i >= settings.density) break
      const x = p.x * w - view.cx + Math.sin(tick * 0.2 + i) * 12
      const y = (1 - ((p.y + (tick * (4 + 11 * p.speed)) / h) % 1)) * h - view.cy
      const r = 0.48 + p.size * 0.88
      ctx.globalAlpha = 0.38 + Math.sin(tick * p.speed * 2 + i) * 0.23
      ctx.beginPath()
      ctx.arc(x, y, r, 0, tau)
      ctx.fill()
      if (settings.glow) {
        ctx.globalAlpha *= 0.14 * settings.intensity
        ctx.beginPath()
        ctx.arc(x, y, r * 2.65, 0, tau)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
  }
  for (const [i, trace] of traces.entries()) {
    const phase = (time * settings.flow * 0.22 + noise(i) * 5) % 5
    if (phase >= 3) continue
    const start = trace[Math.floor(phase)]!
    const end = trace[Math.floor(phase) + 1]!
    const t = phase % 1
    const project = (u: number): XY => [
      start[0] + (end[0] - start[0]) * u,
      start[1] + (end[1] - start[1]) * u,
    ]
    ctx.globalAlpha = Math.sin((phase * Math.PI) / 3) * 0.72
    stroke(ctx, [project(Math.max(0, t - 0.16)), project(t)], i % 7 ? cyan : warm, 1.1)
  }
  ctx.globalAlpha = 1
  ctx.restore()
  // A compact, wholly synthetic signal strip. Omit it in tight or active reading layouts.
  if (settings.telemetry && settings.reactor && view.cy < h * 0.45 && w - view.cx > view.side * 0.55 + 254) {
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
  const flash = scan >= 0 && scan <= 1
  if (settings.scanlines || flash) {
    const fraction = flash ? scan : ((time * settings.scanSpeed) / 8) % 1
    const trail = flash ? 0.19 * h : 0.07 * h
    const y = fraction * (h + trail)
    const beam = ctx.createLinearGradient(0, y - trail, 0, y)
    beam.addColorStop(0, '#00e8ff00')
    beam.addColorStop(1, flash ? '#00e8ff35' : '#00e8ff0a')
    ctx.fillStyle = beam
    ctx.fillRect(0, y - trail, w, trail)
    ctx.fillStyle = flash ? '#b8ffffbc' : '#76f7ff2e'
    ctx.fillRect(0, y, w, flash ? 1.55 : 0.85)
  }
}
