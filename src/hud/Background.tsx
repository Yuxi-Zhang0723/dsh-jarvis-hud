import React, { useLayoutEffect, useRef } from 'react'
import type { Settings } from '../settings'
import { drawMotion, drawPlate, type Trace, type View } from './plate'
import { createReactor, type Reactor } from './reactor'

interface Props {
  settings: Settings
  /** Increment on a wake or a fresh assistant response. */
  scan: number
}

const full: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
}

function mount(host: HTMLDivElement, plate: HTMLCanvasElement, overlay: HTMLCanvasElement, initial: Props) {
  const base = plate.getContext('2d', { alpha: false })
  const fx = overlay.getContext('2d')
  if (!base || !fx) return
  let { settings, scan } = initial
  let traces: Trace[] = []
  let view: View = { w: 0, h: 0, dpr: 1, side: 0, cx: 0, cy: 0 }
  // Only measure our own CSS anchor, never inspect conversation text or file names.
  const zone = host.parentElement?.querySelector('[data-jv-zone]')
  let renderer: Reactor | null = null
  let surface: HTMLCanvasElement | null = null
  let pending = 0
  let time = 0
  let scanStart = -Infinity
  let previous = 0
  let deadline = 0
  let dirty = true
  let disposed = false
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  function dropRenderer() {
    if (!surface) return
    surface.removeEventListener('webglcontextlost', onLost)
    surface.remove()
    renderer?.dispose()
    renderer = null
    surface = null
  }

  function onLost() {
    dropRenderer()
    invalidate()
  }

  function createSurface() {
    const canvas = document.createElement('canvas')
    canvas.style.cssText =
      'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none'
    try {
      renderer = createReactor(canvas)
    } catch {
      renderer = null
    }
    if (!renderer) return
    surface = canvas
    canvas.addEventListener('webglcontextlost', onLost)
    host.insertBefore(canvas, overlay)
  }

  function resize() {
    const w = host.clientWidth
    const h = host.clientHeight
    const area = zone?.getBoundingClientRect()
    const compact = area && area.height > 0 && area.height < h
    const cx = compact ? area.left + area.width / 2 : w / 2
    const cy = compact ? area.height / 2 : h / 2
    const side = compact ? Math.min(area.height * 0.87, area.width * 0.65) : Math.min(h * 0.68, w * 0.65)
    // Bound texture memory on high-resolution screens, including ultrawides.
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      1.75,
      Math.sqrt(3_300_000 / (w * h)),
      4096 / Math.max(w, h),
    )
    view = { w, h, side, dpr, cx, cy }
    if (w && h) {
      for (const canvas of [plate, overlay]) {
        const ratio = canvas === plate ? dpr : Math.min(1, dpr)
        const idle = canvas === overlay && !settings.effects
        canvas.width = idle ? 1 : Math.round(w * ratio)
        canvas.height = idle ? 1 : Math.round(h * ratio)
        canvas.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      if (renderer && surface) {
        surface.style.left = cx + 'px'
        surface.style.top = cy + 'px'
        surface.style.width = surface.style.height = side + 'px'
        renderer.resize(side, Math.min(dpr, 1.6))
      }
    }
    invalidate()
  }

  function invalidate() {
    dirty = true
    if (disposed || document.hidden || !view.w || !view.h) {
      if (pending) cancelAnimationFrame(pending)
      pending = previous = deadline = 0
    } else if (!pending) pending = requestAnimationFrame(frame)
  }

  function frame(now: number) {
    pending = 0
    if (disposed || document.hidden || !view.w || !view.h || !base || !fx) return
    const animate = settings.effects && settings.motion && !reduced.matches
    if (!animate) scanStart = -Infinity
    if (dirty || now + 0.75 >= deadline) {
      if (previous && animate) time += Math.min(0.1, (now - previous) / 1000) * settings.speed
      previous = animate ? now : 0
      const interval = 1000 / settings.fps
      deadline = Math.max(now - interval / 2, Math.min(now + 1, deadline || now)) + interval
      if (renderer) {
        try {
          renderer.draw(time * settings.spin, settings.glow ? settings.intensity : 0)
        } catch {
          dropRenderer()
          dirty = true
        }
      }
      if (dirty) {
        traces = drawPlate(base, view, settings, !renderer)
        dirty = false
      }
      if (settings.effects) {
        drawMotion(fx, view, settings, traces, time, ((time - scanStart) * settings.scanSpeed) / 0.95)
      }
    }
    if (
      animate &&
      (renderer ||
        settings.scanlines ||
        settings.particles ||
        settings.grid ||
        (time - scanStart) * settings.scanSpeed <= 0.95)
    ) {
      pending = requestAnimationFrame(frame)
    }
  }

  if (settings.effects && settings.reactor) createSurface()
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  if (zone) observer.observe(zone)
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', invalidate)
  reduced.addEventListener('change', invalidate)
  resize()
  return {
    update(next: Props) {
      const old = settings
      settings = next.settings
      const hadCore = old.effects && old.reactor
      const hasCore = settings.effects && settings.reactor
      if (hasCore !== hadCore) {
        if (hasCore) createSurface()
        else dropRenderer()
      }
      if (scan !== next.scan && settings.effects) {
        scanStart = time
        if (!pending && !document.hidden && view.w && view.h) pending = requestAnimationFrame(frame)
      }
      scan = next.scan
      if (hasCore !== hadCore || settings.effects !== old.effects) resize()
      else if (old !== settings) invalidate()
    },
    dispose() {
      disposed = true
      observer.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', invalidate)
      reduced.removeEventListener('change', invalidate)
      if (pending) cancelAnimationFrame(pending)
      dropRenderer()
      plate.width = overlay.width = 1
    },
  }
}

function Stage(props: Props) {
  const host = useRef<HTMLDivElement>(null)
  const plate = useRef<HTMLCanvasElement>(null)
  const overlay = useRef<HTMLCanvasElement>(null)
  const engine = useRef<ReturnType<typeof mount>>(undefined)
  useLayoutEffect(() => {
    const stage = mount(host.current!, plate.current!, overlay.current!, props)
    engine.current = stage
    return () => {
      stage?.dispose()
      engine.current = undefined
    }
  }, [])
  useLayoutEffect(() => engine.current?.update(props), [props.settings, props.scan])
  return (
    <div
      aria-hidden="true"
      data-jarvis-hud=""
      ref={host}
      style={{ ...full, overflow: 'hidden', background: '#030711', contain: 'strict' }}
    >
      <canvas ref={plate} style={full} />
      <canvas ref={overlay} style={full} />
    </div>
  )
}

export function Background(props: Props) {
  return props.settings.enabled && props.settings.hud ? <Stage {...props} /> : null
}
