import React, { useLayoutEffect, useRef } from 'react'
import {
  fitPanel,
  normalize,
  topInset,
  visibleArea,
  magnet,
  stacked,
  panelNames,
  place,
  readLayout,
  saveLayout,
  type Box,
  type PanelId,
  type Point,
  type View,
} from './placement'
import type { Runtime } from './runtime'

const dialogs =
  '[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],[role="menu"],[role="listbox"],[data-menu-popup]' +
  (typeof CSS !== 'undefined' && CSS.supports('selector(:popover-open)') ? ',[popover]:popover-open' : '')
function viewport(parent?: HTMLElement): Box & View {
  // Page zoom, OS scaling and monitor changes are already reflected in CSS pixels.
  // A trackpad pinch may additionally move the visual viewport within the page.
  const page = document.documentElement
  const area = visibleArea(
    {
      width: Math.min(innerWidth, page.clientWidth || innerWidth),
      height:
        document.compatMode === 'CSS1Compat'
          ? Math.min(innerHeight, page.clientHeight || innerHeight)
          : innerHeight,
    },
    window.visualViewport,
  )
  const frame = parent && getComputedStyle(parent).getPropertyValue('--dsh-frame-top-clearance').trim()
  return {
    ...area,
    clearance:
      frame?.endsWith('px') && Number.isFinite(parseFloat(frame))
        ? parseFloat(frame) * (parent?.currentCSSZoom || 1) + 8
        : undefined,
  }
}
export function modalVisible(except?: Element) {
  // A host dialog remains modal even if pinch zoom pans it outside the visible portion.
  const area = { x: 0, y: 0, width: innerWidth, height: innerHeight }
  return [...document.querySelectorAll(dialogs)].some(
    (node) => !except?.contains(node) && !!visibleBox(node, area),
  )
}
const editors =
  '[contenteditable]:not([contenteditable=false]),[data-composer-card],textarea,[role=textbox],[role=searchbox],[role=combobox]'
const controls =
  editors +
  ',iframe,input:not([type=hidden]),select,button,a[href],summary,[role=button],[role=menuitem],[role=switch],[role=slider],[aria-haspopup],[data-approval]'
function localBox(node: Element, area: Box): Box {
  const { x, y, width, height } = node.getBoundingClientRect()
  return { x: x - area.x, y: y - area.y, width, height }
}
function visibleBox(node: Element, area: Box): Box | undefined {
  const box = localBox(node, area)
  const { x, y, width, height } = box
  if (!width || !height || x + width <= 0 || y + height <= 0 || x >= area.width || y >= area.height) return
  if (getComputedStyle(node).visibility !== 'visible') return
  return box
}

/** Geometry changes are ephemeral. Only deliberate panel moves persist. */
export function useSafetyLayout(r: Runtime, active: boolean, revision: number, grouped: boolean) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!root.current || !active) return
    const parent = root.current
    const positions = readLayout(r.storage)
    let frame = 0,
      timer = 0,
      last = 0
    let together = false
    let drag:
      | {
          id: PanelId
          grip: HTMLElement
          previous?: Point
          pointer: number
          dx: number
          dy: number
          startX: number
          startY: number
        }
      | undefined
    let wantsUpdate = false
    const bounds = new ResizeObserver(() => schedule(true))
    const measured = new Set<Element>()
    function run() {
      try {
        measure()
      } catch {
        r.fallback('窗口布局不可用，已恢复原生界面。')
      }
    }
    function measure() {
      frame = 0
      last = performance.now()
      if (!parent.isConnected) return
      const panels = parent.querySelectorAll<HTMLElement>('[data-jv-panel]')
      const area = viewport(r.web ? undefined : parent)
      const modal = modalVisible(parent) || (r.web && r.snapshot().quick)
      if (drag && (modal || !parent.contains(drag.grip))) cancelDrag()
      const seen = new Set<Element>([document.documentElement, ...panels])
      // CSS zoom is distinct from browser zoom. Reapply the limit only on size changes.
      const scale = panels[0]?.currentCSSZoom || 1
      function limit(key: string, n: number) {
        const value = Math.max(0, n / scale) + 'px'
        if (parent.style.getPropertyValue(key) !== value) parent.style.setProperty(key, value)
      }
      limit('--jv-max-width', area.width - 20)
      limit('--jv-max-height', area.height - topInset(area) - 10)
      for (const body of parent.querySelectorAll('.jv-body')) seen.add(body)
      const obstacles: Box[] = []
      if (!modal)
        for (const n of document.querySelectorAll(controls)) {
          if (!r.web && n.closest('.jv')) continue
          const rect = visibleBox(n, area)
          if (rect) {
            obstacles.push(rect)
            if (n.matches(editors)) seen.add(n)
          }
        }
      for (const n of measured)
        if (!seen.has(n)) {
          bounds.unobserve(n)
          measured.delete(n)
        }
      for (const n of seen)
        if (!measured.has(n)) {
          bounds.observe(n)
          measured.add(n)
        }
      // Removing max-height here would reset scrollTop on every wheel event.
      // Estimate the unclipped box from CSS scroll geometry instead.
      const rects = Array.from(panels, (p) => {
        const { width, height } = p.getBoundingClientRect()
        const extra = p.dataset.jvPanel === 'console' ? p.scrollHeight - p.clientHeight : 0
        return { width, height: height + Math.max(0, extra) * scale }
      })
      const { size: stackSize, offsets } = stacked(rects)
      const anchor = panels[0]?.dataset.jvPanel as PanelId
      const stack =
        !modal && grouped && panels.length > 1
          ? place(anchor, stackSize, area, obstacles, positions[anchor])
          : undefined
      together = !!stack
      // The primary console always wins. Fall back to safe independent boxes when space runs out.
      for (const [index, panel] of panels.entries()) {
        const id = panel.dataset.jvPanel as PanelId
        const { width, height } = rects[index]
        const size = { width, height }
        const box = modal
          ? undefined
          : stack
            ? { ...size, x: stack.x, y: stack.y + offsets[index] }
            : fitPanel(id, size, area, obstacles, positions[id], !panel.hasAttribute('data-live'))
        panel.style.visibility = box ? 'visible' : 'hidden'
        panel.toggleAttribute('inert', !box)
        if (!box) {
          // Never continue unseen recording behind a menu or on a tiny screen.
          if (
            id === 'console' &&
            ['starting', 'listening', 'wake', 'confirm', 'speaking'].includes(r.snapshot().voice.phase) &&
            (!r.scope.querySelector('.jv-settings') ||
              (!['starting', 'speaking'].includes(r.snapshot().voice.phase) &&
                r.snapshot().voice.micLevel === undefined))
          )
            r.stop()
          continue
        }
        panel.toggleAttribute('data-compact', box.height < height)
        if (box.height < height) panel.style.setProperty('--jv-fit-height', box.height / scale + 'px')
        else panel.style.removeProperty('--jv-fit-height')
        panel.style.left = (box.x + area.x) / scale + 'px'
        panel.style.top = (box.y + area.y) / scale + 'px'
        panel.style.right = 'auto'
        obstacles.push(box)
      }
    }
    function schedule(urgent = false) {
      if (frame || document.hidden) return
      const delay = urgent ? 0 : 110 - (performance.now() - last)
      if (delay <= 0) {
        clearTimeout(timer)
        timer = 0
        frame = requestAnimationFrame(run)
      } else if (!timer)
        timer = window.setTimeout(() => {
          timer = 0
          schedule(true)
        }, delay)
    }
    const changed = new MutationObserver((records) => {
      // Ignore streaming text and our own animated nodes. Recheck native
      // menus immediately, including those opened via CSS or the popover API.
      let normal = false
      for (const m of records) {
        const el = m.target
        if (!(el instanceof Element)) continue
        if (el === parent) {
          if (m.type === 'childList') return schedule(true)
          continue
        }
        if (m.attributeName === 'data-live' && parent.contains(el)) return schedule(true)
        if (el.closest('.jv,[data-jv-back]')) continue
        if (m.type === 'attributes') {
          if (
            el === document.body ||
            el === document.documentElement ||
            el.matches(dialogs) ||
            el.matches(editors) ||
            m.attributeName === 'aria-expanded'
          )
            return schedule(true)
          if (
            (m.attributeName === 'class' || m.attributeName === 'style') &&
            !el.matches(controls) &&
            !el.querySelector(dialogs)
          )
            continue
          normal = true
        } else {
          for (const n of [...m.addedNodes, ...m.removedNodes]) {
            if (!(n instanceof Element)) continue
            if (n.matches(dialogs) || n.matches(editors) || n.querySelector(dialogs)) return schedule(true)
            normal = true
          }
        }
      }
      if (normal) schedule()
    })
    changed.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: [
        'style',
        'class',
        'data-live',
        'open',
        'hidden',
        'aria-expanded',
        'aria-hidden',
        'role',
      ],
    })
    changed.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] })
    if (r.web)
      changed.observe(parent, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['data-live'],
      })
    function grip(e: Event) {
      const g = e.target instanceof Element ? e.target.closest<HTMLElement>('.jv-grip') : null
      const panel = g?.closest<HTMLElement>('[data-jv-panel]')
      if (g && panel) return { g, panel, id: panel.dataset.jvPanel as PanelId }
    }
    // Group movement follows the actual fitted stack. If the stack had to
    // split in a narrow window, each remaining grip moves its own panel.
    function movement(panel: HTMLElement) {
      const area = viewport(r.web ? undefined : parent)
      const visible = [...parent.querySelectorAll<HTMLElement>('[data-jv-panel]:not([inert])')]
      const base = together ? visible[0] : panel
      if (!base || !visible.includes(panel)) return
      const box = localBox(base, area)
      const neighbour = visible.find((n) => n !== base)
      return {
        id: base.dataset.jvPanel as PanelId,
        area,
        box,
        peer: !together && neighbour ? localBox(neighbour, area) : undefined,
        size: together ? stacked(visible.map((p) => localBox(p, area))).size : box,
      }
    }
    function start(e: PointerEvent) {
      const hit = grip(e)
      if (!hit || !e.isPrimary || e.button !== 0 || e.ctrlKey || drag) return
      const target = movement(hit.panel)
      if (!target) return
      try {
        hit.g.setPointerCapture(e.pointerId)
      } catch {
        return // A touchpad gesture may have ended before dispatch.
      }
      parent.dataset.dragging = 'true'
      drag = {
        id: target.id,
        grip: hit.g,
        previous: positions[target.id],
        pointer: e.pointerId,
        dx: e.clientX - target.area.x - target.box.x,
        dy: e.clientY - target.area.y - target.box.y,
        startX: e.clientX,
        startY: e.clientY,
      }
    }
    function move(e: PointerEvent) {
      if (!drag || drag.pointer !== e.pointerId) return
      if (!wantsUpdate && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 3) return
      const hit = grip(e)
      const target = hit && movement(hit.panel)
      if (!target || target.id !== drag.id) return cancelDrag()
      const { area, size, peer } = target
      const pos = magnet(
        { x: e.clientX - area.x - drag.dx, y: e.clientY - area.y - drag.dy },
        size,
        area,
        r.snapshot().settings.snap,
        peer,
      )
      positions[drag.id] = normalize(pos, size, area)
      wantsUpdate = true
      schedule(true)
    }
    function finish(commit: boolean) {
      if (!drag) return
      const { id, previous, grip, pointer } = drag
      drag = undefined
      delete parent.dataset.dragging
      if (grip.hasPointerCapture(pointer)) grip.releasePointerCapture(pointer)
      if (!wantsUpdate) return
      wantsUpdate = false
      if (commit) saveLayout(positions, r.storage)
      else {
        if (previous) positions[id] = previous
        else delete positions[id]
        schedule(true)
      }
    }
    function end(e: PointerEvent) {
      if (drag && drag.pointer === e.pointerId) finish(e.type === 'pointerup')
    }
    function cancelDrag() {
      finish(false)
    }
    function reset(e: Event) {
      const hit = grip(e)
      if (hit) {
        delete positions[hit.id]
        if (together) {
          for (const name of panelNames) delete positions[name]
        }
        saveLayout(positions, r.storage)
        schedule(true)
      }
    }
    function keys(e: KeyboardEvent) {
      const hit = grip(e)
      if (!hit || e.target !== hit.g || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || drag) return
      const target = movement(hit.panel)
      if (!target) return
      const { id, box, size, area } = target
      const step = e.shiftKey ? 32 : 8
      const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0
      const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0
      if (!dx && !dy && e.key !== 'Home') return
      e.preventDefault()
      e.stopPropagation()
      if (e.key === 'Home') return reset(e)
      // Bypass magnetic snapping so keyboard users can leave a snapped edge.
      positions[id] = normalize({ x: box.x + dx, y: box.y + dy }, size, area)
      saveLayout(positions, r.storage)
      schedule(true)
    }
    function soon() {
      schedule(true)
    }
    function resized() {
      cancelDrag()
      soon()
    }
    const controller = new AbortController()
    const opts = { signal: controller.signal }
    parent.addEventListener('pointerdown', start, opts)
    parent.addEventListener('pointermove', move, opts)
    parent.addEventListener('pointerup', end, opts)
    parent.addEventListener('pointercancel', end, opts)
    parent.addEventListener('lostpointercapture', end, opts)
    parent.addEventListener('keydown', keys, opts)
    parent.addEventListener('dblclick', reset, opts)
    const unsubscribe = r.subscribe(() => {
      if (r.web && r.snapshot().quick !== previousQuick) {
        previousQuick = r.snapshot().quick
        schedule(true)
      }
    })
    let previousQuick = r.snapshot().quick
    window.addEventListener('resize', resized, opts)
    window.visualViewport?.addEventListener('resize', resized, opts)
    window.visualViewport?.addEventListener('scroll', resized, opts)
    window.addEventListener('blur', cancelDrag, opts)
    window.addEventListener('pageshow', soon, opts)
    window.addEventListener('scroll', soon, { ...opts, capture: true, passive: true })
    window.addEventListener('focus', soon, opts)
    document.addEventListener('visibilitychange', resized, opts)
    document.addEventListener('toggle', soon, { ...opts, capture: true })
    // An off-canvas drawer may keep role=dialog even after its closing transition.
    function settled(e: Event) {
      if (
        e.target instanceof Element &&
        !e.target.closest('.jv') &&
        (e.target.closest(dialogs) || e.target.querySelector(dialogs) || parent.querySelector('[inert]'))
      )
        schedule(true)
    }
    for (const name of ['transitionend', 'transitioncancel', 'animationend', 'animationcancel']) {
      document.addEventListener(name, settled, { ...opts, capture: true })
    }
    const afterResize = () => {
      clearTimeout(settle)
      settle = window.setTimeout(soon, 460)
    }
    let settle = 0
    window.addEventListener('resize', afterResize, opts)
    afterResize()
    run()
    return () => {
      clearTimeout(settle)
      cancelDrag()
      unsubscribe()
      controller.abort()
      bounds.disconnect()
      changed.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [r, active, revision, grouped])
  return root
}
