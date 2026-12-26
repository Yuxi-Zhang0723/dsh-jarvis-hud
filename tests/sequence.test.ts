import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Sequence } from '../src/hud/sequence'
import { showMeter } from '../src/hud/instrument'
import { defaults } from '../src/settings'

const opt = { ...defaults, bootSequence: true, bootDuration: 1800, targeting: true, reticleSpeed: 1 }
test('calibration is a local one-shot with a stable lock, independent of frame rate', () => {
  for (const fps of [12, 30, 60, 144]) {
    const cue = new Sequence()
    assert.equal(cue.active, false)
    cue.start()
    for (let i = 0; i < fps * 2; i++) {
      cue.step(1 / fps, opt)
      if (i + 1 === Math.round(1.25 * fps)) assert.equal(cue.lock, 1)
    }
    assert.equal(cue.boot, 1)
    assert.equal(cue.lock, 0)
    assert.ok(!cue.active)
    assert.ok(Math.abs(cue.bearing - 2) < 1e-8)
  }
})
test('lock pulse, reduced motion, and disabling during calibration leave no pending work', () => {
  const cue = new Sequence()
  cue.start()
  cue.step(0.2, { ...opt, bootSequence: false, reticleSpeed: 0 })
  assert.equal(cue.boot, 1)
  assert.equal(cue.bearing, 0)
  cue.target()
  cue.step(0.23, opt)
  assert.equal(cue.lock, 1)
  cue.step(0.13, { ...opt, targeting: false })
  assert.equal(cue.lock, 0)
  assert.equal(cue.active, false)
  cue.start()
  cue.target()
  cue.step(0.2, opt)
  cue.finish()
  assert.equal(cue.boot, 1)
  assert.equal(cue.active, false)
  assert.equal(cue.lock, 0)
  cue.step(0.2, opt)
  assert.equal(cue.lock, 0)
})

test('synthetic readouts never borrow space from a second sidebar or a conversation', () => {
  const stage = { w: 1600, h: 900, cx: 820, cy: 274, side: 430, floating: false, light: false }
  assert.ok(showMeter({ ...stage, stageWidth: 1140 }, opt))
  assert.equal(showMeter({ ...stage, stageWidth: 760 }, opt), false)
  assert.equal(showMeter({ ...stage, cx: 275 }, opt), false)
  assert.equal(showMeter({ ...stage, cy: 450 }, opt), false)
  assert.equal(showMeter({ ...stage, floating: true }, opt), false)
  assert.equal(showMeter(stage, { ...opt, simulatedMeters: false }), false)
})
