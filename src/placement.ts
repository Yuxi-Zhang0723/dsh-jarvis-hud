/** Geometry only. No text, form value, file name, account or screen capture. */
export const panelNames = ['console', 'instruments', 'journal'] as const
export type PanelId = (typeof panelNames)[number]
export type Point = { x: number; y: number }
export type Size = { width: number; height: number }
export type Box = Point & Size
export type View = Size & { clearance?: number }

/** Work in CSS pixels within the visible portion of the layout viewport.
 * Browser pinch zoom can move its origin. No display identity or scale is stored. */
export function visibleArea(
  layout: Size,
  visual?: { offsetLeft: number; offsetTop: number; width: number; height: number } | null,
): Box {
  const x = Math.max(0, visual?.offsetLeft ?? 0)
  const y = Math.max(0, visual?.offsetTop ?? 0)
  return {
    x,
    y,
    width: Math.max(0, Math.min(layout.width - x, visual?.width ?? layout.width)),
    height: Math.max(0, Math.min(layout.height - y, visual?.height ?? layout.height)),
  }
}

export function topInset(view: View) {
  return Math.max(view.height < 420 ? 8 : 62, view.clearance ?? 0)
}
export type Layout = Partial<Record<PanelId, Point>>
export const layoutKey = 'dsh.jarvis.layout.v1'
const unit = (v: number) => Math.max(0, Math.min(1, v))
export function parseLayout(value: string | null): Layout {
  const result: Layout = {}
  try {
    const data = JSON.parse(value || '{}')
    for (const key of panelNames) {
      const point = data?.[key]
      if (Number.isFinite(point?.x) && Number.isFinite(point?.y))
        result[key] = { x: unit(point.x), y: unit(point.y) }
    }
  } catch {
    /* Malformed positions never affect controls. */
  }
  return result
}
export type Preferences = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
export function readLayout(store?: Preferences): Layout {
  try {
    return parseLayout((store ?? localStorage).getItem(layoutKey))
  } catch {
    return {}
  }
}
export function saveLayout(value: Layout, store?: Preferences) {
  try {
    if (Object.keys(value).length) (store ?? localStorage).setItem(layoutKey, JSON.stringify(value))
    else (store ?? localStorage).removeItem(layoutKey)
  } catch {
    /* Current-window layout still works without storage. */
  }
}
export function normalize(pos: Point, box: Size, view: Size): Point {
  return {
    x: unit(pos.x / Math.max(1, view.width - box.width)),
    y: unit(pos.y / Math.max(1, view.height - box.height)),
  }
}
export function overlaps(a: Box, b: Box, gap = 8) {
  return (
    a.x < b.x + b.width + gap &&
    a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap &&
    a.y + a.height + gap > b.y
  )
}

/** Prefer the nearest safe edge. If no safe space is available, yield to the host. */
export function place(
  id: PanelId,
  size: Size,
  view: View,
  obstacles: readonly Box[],
  preferred?: Point,
): Box | undefined {
  const w = view.width - size.width,
    h = view.height - size.height
  const top = topInset(view)
  if (![w, h, top].every(Number.isFinite) || w < 16 || h < top + 8 || size.width < 1 || size.height < 1)
    return
  const x = Math.min(w - 8, Math.max(8, preferred ? preferred.x * w : w - 22))
  const y = Math.min(
    h - 8,
    Math.max(top, preferred ? preferred.y * h : id === 'console' ? 78 : id === 'instruments' ? 355 : 570),
  )
  const box = (x: number, y: number): Box => ({ x, y, ...size })
  const free = (a: Box) => !obstacles.some((b) => overlaps(a, b))
  const target = box(x, y)
  if (free(target)) return target
  const xs = new Set([x, 8, w - 8]),
    ys = new Set([y, top, h - 8])
  // Bound worst-case work on large conversations. Always check all visible obstacles.
  for (const b of obstacles.slice(0, 64)) {
    for (const n of [b.x - size.width - 8, b.x + b.width + 8]) if (n >= 8 && n <= w - 8) xs.add(n)
    for (const n of [b.y - size.height - 8, b.y + b.height + 8]) if (n >= top && n <= h - 8) ys.add(n)
  }
  const byDistance = (axis: number) => (a: number, b: number) => Math.abs(a - axis) - Math.abs(b - axis)
  const sortedX = [...xs].sort(byDistance(x)).slice(0, 32)
  const sortedY = [...ys].sort(byDistance(y)).slice(0, 32)
  let best: Box | undefined,
    min = Infinity
  for (const left of sortedX)
    for (const above of sortedY) {
      const distance = (left - x) ** 2 + (above - y) ** 2
      if (distance >= min) break
      const next = box(left, above)
      if (free(next)) {
        best = next
        min = distance
      }
    }
  return best
}

/** Attract matching edges, or align beside a neighbour. Safety placement still has the last word. */
export function magnet(pos: Point, size: Size, view: View, distance: number, peer?: Box): Point {
  if (!distance) return pos
  const xs = [8, view.width - size.width - 8],
    ys = [topInset(view), view.height - size.height - 8]
  if (peer) {
    xs.push(peer.x, peer.x + peer.width - size.width, peer.x - size.width - 8, peer.x + peer.width + 8)
    ys.push(peer.y, peer.y + peer.height - size.height, peer.y - size.height - 8, peer.y + peer.height + 8)
  }
  function snap(v: number, choices: number[]) {
    const best = choices.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a))
    return Math.abs(v - best) <= distance ? best : v
  }
  return { x: snap(pos.x, xs), y: snap(pos.y, ys) }
}
/** Keep a short scrollable console available when a composer takes up most
 * of a small window. Active voice controls must fit in full or be stopped. */
export function fitPanel(
  id: PanelId,
  size: Size,
  view: View,
  obstacles: readonly Box[],
  preferred?: Point,
  canScroll = true,
): Box | undefined {
  const full = place(id, size, view, obstacles, preferred)
  if (full || !canScroll || id !== 'console') return full
  for (const height of [210, 168, 122]) {
    if (height >= size.height) continue
    const fitted = place(id, { width: size.width, height }, view, obstacles, preferred)
    if (fitted) return fitted
  }
}

export function groupSize(a: Size, b: Size) {
  return { width: Math.max(a.width, b.width), height: a.height + 8 + b.height }
}

/** Offsets remain independent of CSS animation progress. If a group doesn't fit,
 * layout will place the primary console first and let the host trump the rest. */
export function stacked(sizes: readonly Size[]) {
  const offsets: number[] = []
  let height = 0,
    width = 0
  for (const item of sizes) {
    offsets.push(height)
    height += item.height + 8
    width = Math.max(width, item.width)
  }
  return { size: { width, height: Math.max(0, height - 8) }, offsets }
}
