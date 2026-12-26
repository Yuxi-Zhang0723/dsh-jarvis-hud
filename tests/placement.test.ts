import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  fitPanel,
  magnet,
  normalize,
  overlaps,
  parseLayout,
  place,
  topInset,
  visibleArea,
} from '../src/placement'
test('only finite normalized panel coordinates are restored', () => {
  assert.deepEqual(
    parseLayout('{"console":{"x":-1,"y":1.7,"text":"ignored"},"instruments":{"x":"3"},"voice":true}'),
    { console: { x: 0, y: 1 } },
  )
  assert.deepEqual(parseLayout('null'), {})
  assert.deepEqual(parseLayout('{'), {})
})
test('host controls win under pressure; dragged anchors adapt on resize', () => {
  const size = { width: 263, height: 215 }
  for (const width of [315, 390, 800, 1240, 1920]) {
    const view = { width, height: 725 }
    const input = { x: 0, y: 552, width, height: 160 }
    const target = normalize({ x: 999, y: 666 }, size, view)
    const primary = place('console', size, view, [input], target)!
    assert.ok(primary && !overlaps(primary, input))
    const next = place('instruments', { width: 250, height: 120 }, view, [input, primary], target)!
    assert.ok(next && !overlaps(primary, next) && !overlaps(next, input))
    assert.ok(next.x >= 0 && next.x + next.width <= width)
    assert.equal(place('console', size, view, [{ x: 0, y: 0, ...view }]), undefined)
  }
})

test('visual viewport offsets, pinch and scrollbars remain in CSS coordinates', () => {
  const view = { width: 1280, height: 720 }
  assert.deepEqual(visibleArea(view), { ...view, x: 0, y: 0 })
  const zoom = { offsetLeft: 227.25, offsetTop: 96.5, width: 640, height: 360 }
  assert.deepEqual(visibleArea(view, zoom), { x: 227.25, y: 96.5, width: 640, height: 360 })
  assert.deepEqual(visibleArea(view, { ...zoom, offsetLeft: 675, offsetTop: 420 }), {
    x: 675,
    y: 420,
    width: 605,
    height: 300,
  })
  assert.deepEqual(visibleArea(view, { ...zoom, offsetLeft: -2, offsetTop: -6 }), {
    x: 0,
    y: 0,
    width: 640,
    height: 360,
  })
})
test('restoring a dragged panel after viewport scaling respects the title bar and editor', () => {
  const size = { width: 263, height: 243 }
  const at = normalize({ x: 1250, y: 573 }, size, { width: 1536, height: 864 })
  for (const [width, height] of [
    [1536, 864],
    [1280, 720],
    [1280, 800],
    [1440, 900],
    [389.5, 485.5],
  ]) {
    const view = { width, height, clearance: 77.5 }
    const input = { x: 0, y: height - 148, width, height: 148 }
    const fitted = fitPanel('console', size, view, [input], at)
    assert.ok(fitted && !overlaps(fitted, input))
    assert.ok(fitted.y >= topInset(view) && fitted.x + size.width <= width - 8)
    assert.equal(magnet({ x: 12, y: 81 }, size, view, 8).y, 77.5)
  }
})
test('compact console yields to a busy composer, never silently shrinking active voice controls', () => {
  const view = { width: 320, height: 450 }
  const body = { width: 263, height: 355 }
  const editor = { x: 0, y: 260, width: 320, height: 190 }
  assert.equal(fitPanel('console', body, view, [editor])?.height, 168)
  assert.equal(fitPanel('console', body, view, [editor], undefined, false), undefined)
  assert.equal(fitPanel('instruments', body, view, [editor]), undefined)
  assert.equal(fitPanel('console', body, view, [{ ...editor, y: 126 }]), undefined)
  assert.equal(place('console', body, { width: 315, height: 370 }, []), undefined)
})
