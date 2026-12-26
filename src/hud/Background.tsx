import React, { useLayoutEffect, useRef, useState } from 'react'
import type { Settings } from '../settings'
import { FrameBudget, Motion } from './animation'
import { drawMotion, drawPlate, type View } from './plate'
import type { Track } from './signals'
import { showMeter } from './instrument'
import { Sequence } from './sequence'
import { createReactor, type Reactor } from './reactor'

interface Props {
  settings: Settings
  /** Render atop an existing page without a backdrop or page queries. */
  overlay?: boolean
  light?: boolean
  /** The renderer only receives a phase bit, never a message. */
  streaming?: boolean
  /** Increment on a wake or a fresh assistant response. */
  scan: number
  /** Nonfatal, with the two-dimensional instrument already selected. */
  onDegrade?: (message: string) => void
  onFailure: (message: string) => void
}

const full: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
}

const canvasFailure = '全息画布不可用，请检查浏览器或桌面端的图形设置。'
const reactorFailure = '三维反应堆不可用，已切换到二维仪表。关闭再开启三维可重试。'
const activityEvents = ['pointerdown', 'pointermove', 'wheel', 'keydown'] as const

function mount(host: HTMLDivElement, plate: HTMLCanvasElement, overlay: HTMLCanvasElement, initial: Props) {
  let { settings, scan, onFailure, onDegrade } = initial
  let streaming = !!initial.streaming
  let floating = !!initial.overlay
  let light = floating && !!initial.light
  let base: CanvasRenderingContext2D | null = null
  let fx: CanvasRenderingContext2D | null = null
  let traces: Track[] = []
  let view: View = { w: 0, h: 0, side: 0, cx: 0, cy: 0, floating, light }
  // Only measure our own CSS anchor, never inspect conversation text or file names.
  const zone = floating ? null : host.parentElement?.querySelector('[data-jv-zone]')
  let renderer: Reactor | null = null
  let surface: HTMLCanvasElement | null = null
  let fallback = false
  let renderScale = 1
  let quality = 1
  let pending: number | undefined
  let timer: number | undefined
  const clock = new Motion()
  const sequence = new Sequence()
  if (settings.bootSequence) sequence.start()
  let scanStart = -Infinity
  let dirty = true
  let layout = true
  let painted = false
  let disposed = false
  let focused = document.hasFocus()
  const budget = new FrameBudget()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const observer = new ResizeObserver(resize)

  function dropRenderer() {
    if (!surface) return
    // Detach before requesting context release so deliberate teardown never
    // looks like an unexpected GPU failure.
    surface.removeEventListener('webglcontextlost', lost)
    surface.remove()
    surface = null
    const previous = renderer
    renderer = null
    try {
      previous?.dispose()
    } catch {
      // The graphics context may already be gone; always finish DOM cleanup.
    }
  }

  function cancel() {
    if (pending !== undefined) cancelAnimationFrame(pending)
    if (timer !== undefined) window.clearTimeout(timer)
    pending = timer = undefined
  }

  function dispose() {
    if (disposed) return
    disposed = true
    cancel()
    observer.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('blur', blur)
    window.removeEventListener('focus', focus)
    window.removeEventListener('pointerdown', select, true)
    for (const event of activityEvents) window.removeEventListener(event, activity, true)
    document.removeEventListener('visibilitychange', visibility)
    reduced.removeEventListener('change', motion)
    plate.removeEventListener('contextlost', lost)
    overlay.removeEventListener('contextlost', lost)
    dropRenderer()
    plate.width = overlay.width = 1
    base = fx = null
  }

  function fail(message: string) {
    if (disposed) return
    dispose()
    onFailure(message)
  }

  function degrade() {
    if (disposed || fallback) return
    fallback = true
    dropRenderer()
    dirty = true
    // A failed context is not retried on every resize or phase transition.
    host.dataset.jvRenderer = '2d'
    try {
      onDegrade?.(reactorFailure)
    } catch {
      // A notification failure must not disable the working 2D instrument.
    }
  }

  function lost(event: Event) {
    if (event.type !== 'webglcontextlost') return fail(canvasFailure)
    degrade()
    invalidate()
  }

  function createSurface() {
    surface = document.createElement('canvas')
    surface.style.cssText =
      'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none'
    surface.addEventListener('webglcontextlost', lost)
    renderer = createReactor(surface)
    host.insertBefore(surface, overlay)
    host.dataset.jvRenderer = 'webgl'
  }

  function measure() {
    const w = host.clientWidth
    const h = host.clientHeight
    const anchor = floating ? undefined : zone?.getBoundingClientRect()
    let stageWidth = w,
      cx = w / 2,
      cy = h / 2,
      side = Math.min(h * 0.68, w * 0.65)
    // Bounding rectangles include CSS zoom while canvas coordinates do not.
    // Derive the local stage from these two plugin-owned boxes alone.
    if (anchor?.width && anchor.height) {
      const stage = host.getBoundingClientRect()
      if (stage.width && stage.height && anchor.height < stage.height) {
        const sx = w / stage.width,
          sy = h / stage.height
        cx = (anchor.left - stage.left + anchor.width / 2) * sx
        cy = (anchor.top - stage.top + anchor.height / 2) * sy
        stageWidth = anchor.width * sx
        side = Math.min(anchor.height * sy * 0.87, stageWidth * 0.65)
      }
    }
    view = { w, h, side, cx, cy, stageWidth, floating, light }
    if (!w || !h) return
    // A fixed supersampling ceiling and a CSS-area budget, no device queries.
    const scale = Math.min(1.5, Math.sqrt(3_300_000 / (w * h)), 4096 / Math.max(w, h))
    // A narrow page may place text directly against either viewport edge.
    plate.style.opacity = overlay.style.opacity = floating && w < 660 ? '0.38' : '1'
    base ??= plate.getContext('2d', { alpha: true })
    fx ??= overlay.getContext('2d')
    if (!base || !fx) return fail(canvasFailure)
    for (const [canvas, context] of [
      [plate, base],
      [overlay, fx],
    ] as const) {
      const ratio = canvas === plate ? scale : Math.min(1, scale)
      const idle = canvas === overlay && !settings.effects
      canvas.width = idle ? 1 : Math.max(1, Math.round(w * ratio))
      canvas.height = idle ? 1 : Math.max(1, Math.round(h * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    if (settings.effects && settings.reactor && !fallback) {
      try {
        if (!renderer) createSurface()
        if (renderer && surface) {
          surface.style.left = cx + 'px'
          surface.style.top = cy + 'px'
          surface.style.width = surface.style.height = side + 'px'
          // Keep text legible on arbitrary sites, regardless of their palette.
          surface.style.opacity = floating ? (light ? '0.055' : '0.085') : '1'
          renderScale = floating ? Math.min(1, scale) : scale
          quality = budget.quality
          renderer.resize(side, renderScale * Math.sqrt(quality))
        }
      } catch {
        degrade()
      }
    }
    layout = false
    dirty = true
  }

  function schedule() {
    timer = undefined
    if (disposed || document.hidden || (!focused && painted) || pending !== undefined) return
    pending = requestAnimationFrame(frame)
  }

  function invalidate() {
    dirty = true
    cancel()
    schedule()
  }

  function resize() {
    layout = true
    invalidate()
  }

  // Deliberately ignore the input event, its target, key and coordinates.
  function activity() {
    if (focused && settings.adaptive && budget.activity(performance.now())) {
      cancel()
      schedule()
    }
  }

  function select() {
    if (
      !focused ||
      document.hidden ||
      reduced.matches ||
      !settings.effects ||
      !settings.motion ||
      !settings.click ||
      !settings.targeting ||
      !settings.reactor
    )
      return
    sequence.target()
    cancel()
    schedule()
  }

  function suspend() {
    sequence.finish()
    cancel()
    budget.pause()
    scanStart = -Infinity
  }

  function blur() {
    focused = false
    suspend()
    if (!painted) schedule()
  }

  function focus() {
    focused = true
    suspend()
    budget.activity(performance.now())
    invalidate()
  }

  function visibility() {
    if (document.hidden) suspend()
    else if (document.hasFocus()) focus()
    else blur()
  }

  function motion() {
    suspend()
    invalidate()
  }

  function frame(now: number) {
    pending = undefined
    // An unfocused but visible Electron window still needs one initial frame.
    if (disposed || document.hidden || (!focused && painted)) return
    try {
      if (layout) measure()
      if (disposed || !view.w || !view.h || !base || !fx) return
      const animate = focused && settings.effects && settings.motion && !reduced.matches
      const elapsed = budget.tick(now, settings, dirty)
      if (elapsed !== null) {
        const transitioning = sequence.active
        if (animate) {
          clock.advance(elapsed, settings, streaming, budget.quality)
          sequence.step(elapsed, settings)
        } else {
          sequence.finish()
          scanStart = -Infinity
        }
        if (
          renderer &&
          (dirty || transitioning || settings.spin > 0 || (settings.pulse && settings.ripple))
        ) {
          try {
            // Resize once per ceiling change, never for each transition frame.
            if (quality !== budget.quality) {
              quality = budget.quality
              renderer.resize(view.side, renderScale * Math.sqrt(quality))
            }
            renderer.draw(clock, settings, light, sequence)
          } catch {
            degrade()
          }
        }
        if (dirty) {
          traces = drawPlate(base, view, settings, fallback)
          dirty = false
        }
        if (settings.effects) {
          drawMotion(
            fx,
            view,
            settings,
            traces,
            clock,
            ((clock.time - scanStart) * settings.scanSpeed) / 0.95,
            fallback,
            sequence,
          )
        }
        painted = true
      }
      const moving =
        sequence.active ||
        ((renderer || fallback) &&
          (settings.spin ||
            (settings.targeting && settings.reticleSpeed) ||
            showMeter(view, settings) ||
            (((!floating && settings.glow) || settings.ripple) && settings.pulse))) ||
        settings.scanlines ||
        (settings.particles && settings.density && settings.drift) ||
        (settings.grid && settings.flow) ||
        (clock.time - scanStart) * settings.scanSpeed <= 0.95
      if (!animate || !moving) {
        budget.pause()
        return
      }
      const wait = budget.sleep(performance.now())
      if (wait >= 8) timer = window.setTimeout(schedule, wait)
      else schedule()
    } catch {
      fail(canvasFailure)
    }
  }

  observer.observe(host)
  if (zone) observer.observe(zone)
  window.addEventListener('resize', resize)
  window.addEventListener('blur', blur)
  window.addEventListener('focus', focus)
  window.addEventListener('pointerdown', select, { capture: true, passive: true })
  for (const event of activityEvents)
    window.addEventListener(event, activity, { capture: true, passive: true })
  document.addEventListener('visibilitychange', visibility)
  reduced.addEventListener('change', motion)
  plate.addEventListener('contextlost', lost)
  overlay.addEventListener('contextlost', lost)
  schedule()
  return {
    update(next: Props) {
      if (disposed) return
      const old = settings
      settings = next.settings
      onFailure = next.onFailure
      onDegrade = next.onDegrade
      if (
        !old.bootSequence &&
        settings.bootSequence &&
        settings.effects &&
        settings.motion &&
        focused &&
        !document.hidden &&
        !reduced.matches
      )
        sequence.start()
      const hadCore = old.effects && old.reactor
      const hasCore = settings.effects && settings.reactor
      if (hadCore && !hasCore) {
        dropRenderer()
        fallback = false
        delete host.dataset.jvRenderer
      }
      const changedMode = floating !== !!next.overlay || light !== (!!next.overlay && !!next.light)
      floating = !!next.overlay
      light = floating && !!next.light
      const changedPhase = streaming !== !!next.streaming
      streaming = !!next.streaming
      const trigger = scan !== next.scan
      if ((trigger || changedPhase) && focused && !document.hidden && settings.effects) {
        if (trigger) {
          scanStart = clock.time
          if (settings.targeting && settings.reactor) sequence.target()
        }
        activity()
        cancel()
        schedule()
      }
      scan = next.scan
      if (changedMode || hasCore !== hadCore || settings.effects !== old.effects) resize()
      else if (old !== settings) invalidate()
    },
    dispose,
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
      stage.dispose()
      engine.current = undefined
    }
  }, [])
  useLayoutEffect(
    () => engine.current?.update(props),
    [
      props.settings,
      props.scan,
      props.onFailure,
      props.onDegrade,
      props.overlay,
      props.light,
      props.streaming,
    ],
  )
  return (
    <div
      aria-hidden="true"
      data-jarvis-hud=""
      ref={host}
      style={{
        ...full,
        position: props.overlay ? 'fixed' : 'absolute',
        overflow: 'hidden',
        background: props.overlay ? 'transparent' : '#030711',
        contain: 'strict',
      }}
    >
      <canvas ref={plate} style={full} />
      <canvas ref={overlay} style={full} />
    </div>
  )
}

export function Background(props: Props) {
  // Forced-colors does not remap canvas pixels. Release decorative layers
  // and GPU resources immediately, then restore with the same settings.
  const [contrast, setContrast] = useState(() => window.matchMedia('(forced-colors: active)').matches)
  useLayoutEffect(() => {
    const colors = window.matchMedia('(forced-colors: active)')
    const change = () => setContrast(colors.matches)
    change()
    colors.addEventListener('change', change)
    return () => colors.removeEventListener('change', change)
  }, [])
  return !contrast && props.settings.enabled && props.settings.hud ? <Stage {...props} /> : null
}
