import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalize, overlaps, parseLayout, place } from '../src/placement'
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
