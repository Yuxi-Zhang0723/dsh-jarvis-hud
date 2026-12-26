import type { Settings } from './settings'

export interface Entrance {
  start(): void
  stop(): void
  dispose(): void
}

// DSH also marks reasoning summaries as streaming. Accept only the live
// AssistantMarkdown container belonging to the primary conversation.
const main = '[data-conversation-content][data-conversation-variant="main"]'
const assistant = '[data-chat-flow] [data-chat-flow-kind="assistant-step"] div[data-streaming="true"]'
const prose = 'p,li,h1,h2,h3,h4,h5,h6'
const exclude =
  '[hidden],[inert],[aria-hidden="true"],[contenteditable="true"],[role="button"],button,form,details,pre,' +
  '[data-conversation-variant="embedded"],[data-chat-group-part="reasoning"],[data-turn-process-hidden],[data-turn-process-inline],' +
  '[data-variant="think"],[data-markdown-variant="compact"],[data-reasoning],[data-tool],' +
  '[data-message-author-role="tool"],[data-role="tool"],[data-message-role="tool"],' +
  '[data-message-author-role="user"],[data-message-role="user"],[data-role="user"]'

type Surface = { root: HTMLElement; selector: string; direct?: boolean }
type Size = { width: number; rows: number }

// A narrow leading edge followed by a much dimmer, wider phosphor trail.
// Only backgrounds change. No opacity, clipping masks, typography or transforms
// touch the host's glyphs. The browser discards all layers after the animation.
function sweep(
  node: HTMLElement,
  s: Settings,
  width: number,
  line: number,
  y: number,
  count: number,
  index: number,
) {
  const gain = Math.min(2, s.streamBoost)
  const edge =
    'linear-gradient(90deg, transparent, rgba(0,232,255,' +
    0.13 * gain +
    ') 55%, rgba(156,247,255,' +
    0.46 * gain +
    ') 90%, transparent)'
  const glow = s.glow ? Math.min(0.18, 0.078 * gain * s.intensity) : 0
  const trail = 'radial-gradient(ellipse at 72% 50%, rgba(0,220,255,' + glow + '), transparent 75%)'
  const radius = Math.min(width, Math.max(70, width * 0.52))
  const rate = Math.max(0.15, s.interactionSpeed * s.speed)
  const frames: Keyframe[] = []
  for (let i = 0; i < count; i++) {
    const mid = y + (i + 0.64) * line
    // Consecutive lines meet off the edge, never across the intervening text.
    for (const end of [0, 1]) {
      const x = end ? width : -radius * 1.5
      frames.push({
        offset: (i + end) / count,
        backgroundImage: edge + ', ' + trail,
        backgroundRepeat: 'no-repeat',
        backgroundOrigin: 'border-box',
        backgroundSize: radius + 'px 1px, ' + radius * 1.5 + 'px ' + line + 'px',
        backgroundPosition:
          x + 'px ' + Math.round(mid) + 'px, ' + (x - radius * 0.45) + 'px ' + (mid - line / 2) + 'px',
      })
    }
  }
  return node.animate(frames, {
    id: 'jarvis-line-entrance',
    duration: Math.min(1900, Math.max(180, Math.min(1350, 480 * count) / rate)),
    delay: Math.min(240, (index * 78) / rate),
    easing: 'linear',
  })
}

/** Track layout boxes only. No text extraction, ranges, clones, injected
 * wrappers, host attributes, or character-data mutation records. */
function create(current: () => Settings, select: () => Surface | undefined): Entrance {
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
  const active = new Map<HTMLElement, Animation>()
  const watched = new Set<HTMLElement>()
  let seen = new WeakMap<HTMLElement, Size>()
  let surface: Surface | undefined
  let changes: MutationObserver | undefined
  let resize: ResizeObserver | undefined
  let frame = 0,
    disposed = false,
    dirty = false

  function enabled(s: Settings) {
    return (
      !disposed &&
      !document.hidden &&
      document.hasFocus() &&
      !reduced.matches &&
      s.enabled &&
      s.effects &&
      s.motion &&
      s.stream &&
      s.hud &&
      s.streamBoost > 0
    )
  }
  function cancel(node: HTMLElement) {
    const animation = active.get(node)
    if (!animation) return
    animation.onfinish = null
    active.delete(node)
    animation.cancel()
  }
  function stop() {
    changes?.disconnect()
    resize?.disconnect()
    changes = resize = surface = undefined
    window.removeEventListener('blur', stop)
    document.removeEventListener('visibilitychange', stop)
    reduced.removeEventListener('change', stop)
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    dirty = false
    for (const node of active.keys()) cancel(node)
    watched.clear()
    seen = new WeakMap()
  }
  function discover({ root, selector, direct }: Surface) {
    const next = new Set<HTMLElement>()
    const regions = root.querySelectorAll<HTMLElement>(selector)
    const add = (node: HTMLElement) => {
      if (node.closest(exclude) || node.querySelector(prose)) return
      // Only keep the latest visible prose blocks during large Markdown bursts.
      const oldest = next.values().next().value
      if (next.size >= 6 && oldest) next.delete(oldest)
      next.add(node)
    }
    for (const region of regions.length ? regions : direct ? [root] : []) {
      if (region.closest(exclude)) continue
      const boxes = region.querySelectorAll<HTMLElement>(prose)
      // Web adapters may render plain text directly in their content slot.
      // DSH always renders Markdown and may put other UI inside its wrapper.
      if (direct !== undefined && !boxes.length && !region.querySelector(exclude + ',code,svg,img,video'))
        add(region)
      for (let i = Math.max(0, boxes.length - 6); i < boxes.length; i++) add(boxes[i])
    }
    for (const node of watched) {
      if (next.has(node)) continue
      resize?.unobserve(node)
      cancel(node)
    }
    for (const node of next) if (!watched.has(node)) resize?.observe(node)
    watched.clear()
    for (const node of next) watched.add(node)
  }
  function paint() {
    frame = 0
    try {
      const s = current()
      if (!surface?.root.isConnected || !enabled(s)) return stop()
      if (dirty) discover(surface)
      dirty = false
      let index = 0
      for (const node of watched) {
        if (active.has(node)) continue
        const box = node.getBoundingClientRect()
        if (!node.isConnected || !box.width || !box.height) continue
        const style = getComputedStyle(node)
        if (
          style.visibility !== 'visible' ||
          style.backgroundImage !== 'none' ||
          style.backgroundClip === 'text'
        )
          continue
        const line = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.45
        if (!Number.isFinite(line) || line <= 0) continue
        const top = parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth)
        const bottom = parseFloat(style.paddingBottom) + parseFloat(style.borderBottomWidth)
        const rows = Math.max(1, Math.round((box.height - top - bottom) / line))
        const old = seen.get(node)
        seen.set(node, { width: box.width, rows })
        if (old && Math.abs(old.width - box.width) > 1) continue // a reflow is not a new answer
        const last = Math.min(rows, Math.ceil((innerHeight - box.top - top) / line))
        const first = Math.max(old?.rows ?? 0, last - 6, Math.floor((-box.top - top) / line))
        if (last <= first || box.right <= 0 || box.left >= innerWidth) continue
        const animation = sweep(node, s, box.width, line, top + line * first, last - first, index++)
        active.set(node, animation)
        animation.onfinish = () => {
          if (active.get(node) !== animation) return
          active.delete(node)
          // A paragraph may have gained wrapped lines during its last sweep.
          schedule()
        }
      }
    } catch {
      stop()
    } // A missing browser feature must not affect the conversation.
  }
  function schedule() {
    if (surface && !frame) frame = requestAnimationFrame(paint)
  }
  function refresh() {
    dirty = true
    schedule()
  }
  function start() {
    try {
      if (!enabled(current()) || !Element.prototype.animate) return stop()
      const next = select()
      if (!next?.root.isConnected) return stop()
      if (next.root === surface?.root) return refresh()
      stop()
      surface = next
      resize = new ResizeObserver(schedule)
      changes = new MutationObserver(refresh)
      changes.observe(next.root, {
        subtree: true,
        childList: true,
        attributeFilter: ['data-streaming', 'hidden', 'aria-hidden', 'inert'],
      })
      window.addEventListener('blur', stop)
      document.addEventListener('visibilitychange', stop)
      reduced.addEventListener('change', stop)
      refresh()
    } catch {
      stop()
    }
  }
  return {
    start,
    stop,
    dispose() {
      disposed = true
      stop()
    },
  }
}

export function dshEntrance(current: () => Settings): Entrance {
  return create(current, () => {
    const roots = document.querySelectorAll<HTMLElement>(main)
    if (roots.length === 1) return { root: roots[0], selector: assistant }
  })
}

/** This adapter is constructed only after a page grant and a new assistant turn. */
export function webEntrance(
  current: () => Settings,
  reply: HTMLElement,
  selector: string,
  direct: boolean,
): Entrance {
  return create(current, () => (current().pageAccess ? { root: reply, selector, direct } : undefined))
}
