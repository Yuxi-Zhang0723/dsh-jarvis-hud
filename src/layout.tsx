import React, { useLayoutEffect, useRef } from 'react'
import {
  normalize,
  magnet,
  stacked,
  panelNames,
  place,
  readLayout,
  saveLayout,
  type Box,
  type PanelId,
} from './placement'
import type { Runtime } from './runtime'

const dialogs =
  '[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open],[role="menu"],[role="listbox"]' +
  (typeof CSS !== 'undefined' && CSS.supports('selector(:popover-open)') ? ',[popover]:popover-open' : '')
export function modalVisible(except?: Element) {
  return [...document.querySelectorAll(dialogs)].some((node) => !except?.contains(node) && !!visibleBox(node))
}
const controls =
  'iframe,[contenteditable]:not([contenteditable=false]),[data-composer-card],[data-composer-seat] [contenteditable=true],input:not([type=hidden]),textarea,select,button,a[href],[role=button],[role=textbox],[role=menuitem],[data-approval]'
const view = () => ({ width: innerWidth, height: innerHeight })
function visibleBox(node: Element): Box | undefined {
  const { x, y, width, height } = node.getBoundingClientRect()
  if (!width || !height || x + width <= 0 || y + height <= 0 || x >= innerWidth || y >= innerHeight) return
  if (getComputedStyle(node).visibility !== 'visible') return
  return { x, y, width, height }
}

/** One scheduler for both panels. Geometry changes are ephemeral; only a user drag persists. */
export function useSafetyLayout(r: Runtime, active: boolean, revision: number, grouped: boolean) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!root.current || !active) return
    const parent = root.current
    const positions = readLayout(r.storage)
    let frame = 0,
      timer = 0,
      last = 0
    let drag:
      | { id: PanelId; pointer: number; dx: number; dy: number; startX: number; startY: number }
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
      const seen = new Set<Element>([...panels, ...document.querySelectorAll('[data-composer-card]')])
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
      const modal = modalVisible(parent) || (r.web && r.snapshot().quick)
      const obstacles: Box[] = []
      if (!modal)
        for (const n of document.querySelectorAll(controls)) {
          if (!r.web && n.closest('.jv')) continue
          const rect = visibleBox(n)
          if (rect) obstacles.push(rect)
        }
      const rects = Array.from(panels, (p) => p.getBoundingClientRect())
      const { size: stackSize, offsets } = stacked(rects)
      const anchor = panels[0]?.dataset.jvPanel as PanelId
      const stack =
        !modal && grouped && panels.length > 1
          ? place(anchor, stackSize, view(), obstacles, positions[anchor])
          : undefined
      // The primary console always wins. Fall back to safe independent boxes when space runs out.
      for (const [index, panel] of panels.entries()) {
        const id = panel.dataset.jvPanel as PanelId
        const { width, height } = rects[index]
        const size = { width, height }
        const box = modal
          ? undefined
          : stack
            ? { ...size, x: stack.x, y: stack.y + offsets[index] }
            : place(id, size, view(), obstacles, positions[id])
        panel.style.visibility = box ? 'visible' : 'hidden'
        panel.toggleAttribute('inert', !box)
        if (!box) {
          // Never continue unseen recording behind a menu or on a tiny screen.
          if (
            id === 'console' &&
            ['starting', 'listening', 'wake', 'confirm', 'speaking'].includes(r.snapshot().voice.phase) &&
            (!r.scope.querySelector('.jv-settings') ||
              !['starting', 'speaking'].includes(r.snapshot().voice.phase))
          )
            r.stop()
          continue
        }
        panel.style.left = box.x + 'px'
        panel.style.top = box.y + 'px'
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
      // Ignore streaming text, animated styles and our own UI except mount / unmount.
      if (
        records.some(
          (m) =>
            m.target === parent ||
            (!(m.target instanceof Element && m.target.closest('.jv')) &&
              (m.type === 'attributes' ||
                [...m.addedNodes, ...m.removedNodes].some((n) => n instanceof Element))),
        )
      )
        schedule()
    })
    changed.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['open', 'hidden', 'aria-expanded', 'aria-hidden', 'role'],
    })
    if (r.web) changed.observe(parent, { childList: true })
    function grip(e: Event) {
      const g = e.target instanceof Element ? e.target.closest<HTMLElement>('.jv-grip') : null
      const panel = g?.closest<HTMLElement>('[data-jv-panel]')
      if (g && panel) return { g, panel, id: panel.dataset.jvPanel as PanelId }
    }
    function start(e: PointerEvent) {
      const hit = grip(e)
      if (!hit || !e.isPrimary || e.button !== 0 || drag) return
      const base = grouped
        ? (parent.querySelector<HTMLElement>('[data-jv-panel]:not([inert])') ?? hit.panel)
        : hit.panel
      const b = base.getBoundingClientRect()
      parent.dataset.dragging = 'true'
      hit.g.setPointerCapture(e.pointerId)
      drag = {
        id: base.dataset.jvPanel as PanelId,
        pointer: e.pointerId,
        dx: e.clientX - b.x,
        dy: e.clientY - b.y,
        startX: e.clientX,
        startY: e.clientY,
      }
    }
    function move(e: PointerEvent) {
      if (!drag || drag.pointer !== e.pointerId) return
      if (!wantsUpdate && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 3) return
      const panel = parent.querySelector<HTMLElement>('[data-jv-panel="' + drag.id + '"]')
      if (!panel) return
      const neighbour = parent.querySelector<HTMLElement>(
        '[data-jv-panel]:not([data-jv-panel="' + drag.id + '"]):not([inert])',
      )
      const peer = neighbour?.getBoundingClientRect()
      const size = grouped
        ? stacked(
            Array.from(parent.querySelectorAll<HTMLElement>('[data-jv-panel]:not([inert])'), (p) =>
              p.getBoundingClientRect(),
            ),
          ).size
        : panel.getBoundingClientRect()
      const pos = magnet(
        { x: e.clientX - drag.dx, y: e.clientY - drag.dy },
        size,
        view(),
        r.snapshot().settings.snap,
        grouped ? undefined : peer,
      )
      positions[drag.id] = normalize(pos, size, view())
      wantsUpdate = true
      schedule(true)
    }
    function end(e: PointerEvent) {
      if (!drag || drag.pointer !== e.pointerId) return
      if (wantsUpdate) saveLayout(positions, r.storage)
      wantsUpdate = false
      drag = undefined
      delete parent.dataset.dragging
    }
    function reset(e: MouseEvent) {
      const hit = grip(e)
      if (hit) {
        delete positions[hit.id]
        if (grouped) {
          for (const name of panelNames) delete positions[name]
        }
        saveLayout(positions, r.storage)
        schedule(true)
      }
    }
    function soon() {
      schedule(true)
    }
    function scroll() {
      schedule(true)
    }
    const controller = new AbortController()
    const opts = { signal: controller.signal }
    parent.addEventListener('pointerdown', start, opts)
    parent.addEventListener('pointermove', move, opts)
    parent.addEventListener('lostpointercapture', end, opts)
    parent.addEventListener('dblclick', reset, opts)
    const unsubscribe = r.subscribe(() => {
      if (r.web && r.snapshot().quick !== previousQuick) {
        previousQuick = r.snapshot().quick
        schedule(true)
      }
    })
    let previousQuick = r.snapshot().quick
    window.addEventListener('resize', soon, opts)
    window.addEventListener('scroll', scroll, { ...opts, capture: true, passive: true })
    window.addEventListener('focus', soon, opts)
    document.addEventListener('visibilitychange', soon, opts)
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
      delete parent.dataset.dragging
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
