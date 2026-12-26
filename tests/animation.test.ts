import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FrameBudget, Motion } from '../src/hud/animation.ts'

const auto = { fps: 60, adaptive: true } as const

test('the scheduler limits rendering even with a high callback rate', () => {
  for (const fps of [30, 60] as const) {
    const budget = new FrameBudget()
    const limit = { fps, adaptive: true }
    let draws = 0
    for (let i = 0; i < 240; i++) {
      const dt = budget.tick((i * 1000) / 240, limit)
      if (dt !== null) draws++
    }
    assert.equal(draws, fps)
  }
})

test('idle rendering has a real sleep interval and input resumes without a time jump', () => {
  const budget = new FrameBudget()
  assert.equal(budget.tick(0, auto), 0)
  budget.tick(14_999, auto)
  assert.equal(budget.fps, 60)
  budget.tick(15_030, auto)
  assert.equal(budget.fps, 12)
  assert.ok(budget.sleep(15_030) > 30)
  assert.equal(budget.tick(15_046, auto), null)
  assert.ok(budget.activity(15_047))
  assert.equal(budget.fps, 60)
  assert.equal(budget.tick(15_048, auto), 0)
  assert.equal(budget.activity(15_049), false)
})

test('suspension discards old deadlines, and a long foreground stall is bounded', () => {
  const budget = new FrameBudget()
  budget.tick(100, auto)
  assert.equal(budget.tick(117, auto), 0.017)
  budget.pause()
  budget.activity(1_000_000)
  assert.equal(budget.tick(1_000_001, auto), 0)
  assert.equal(budget.tick(1_000_002, auto), null)
  assert.equal(budget.tick(1_002_003, auto), 0.1)
  assert.equal(budget.fps, 60)
})

test('repeated slow frames throttle in steps, stable drawing restores a single step', () => {
  const budget = new FrameBudget()
  let now = 0
  budget.tick(now, auto)
  for (const rate of [30, 20, 12, 12]) {
    for (let i = 0; i < 6; i++) budget.tick((now += 140), auto)
    assert.equal(budget.fps, rate)
  }
  for (let i = 0; i < 96; i++) budget.tick((now += 84), auto)
  assert.equal(budget.fps, 20)
  budget.activity(now)
  for (let i = 0; i < 160; i++) budget.tick((now += 50), auto)
  assert.equal(budget.fps, 30)
})

test('adaptive off keeps the selected rate through stalls and inactivity', () => {
  const budget = new FrameBudget()
  const limit = { fps: 30, adaptive: false } as const
  for (let i = 0; i < 100; i++) budget.tick(i * 1000, limit)
  assert.equal(budget.fps, 30)
  assert.equal(budget.tick(99_005, limit), null)
  assert.equal(budget.tick(99_006, auto), 0)
  assert.equal(budget.fps, 60)
})

test('forced one-off repaints do not count as sustained frame pressure', () => {
  const budget = new FrameBudget()
  const limit = { fps: 30, adaptive: true } as const
  for (let i = 0; i < 50; i++) budget.tick(120 * i, limit, true)
  assert.equal(budget.fps, 30)
})

const speeds = { speed: 1, spin: 1, drift: 1, flow: 1, pulse: 1, streamBoost: 1 }

test('streaming ramps continuously without moving a frozen frame or changing user preferences', () => {
  const clock = new Motion()
  clock.advance(1, speeds, false)
  const before = { ...clock }
  clock.advance(0, speeds, true)
  assert.deepEqual({ ...clock }, before)
  clock.advance(1, speeds, true)
  assert.ok(clock.flow > 2.5)
  assert.ok(clock.density(54) > 54)
  assert.equal(clock.density(0), 0)
  assert.equal(clock.disturbance(0), 0)
  const during = clock.flow
  clock.advance(3, speeds, false)
  assert.ok(clock.flow >= during + 3)
  assert.equal(clock.density(54), 54)
  assert.equal(speeds.flow, 1)
})

test('the same response produces the same phases at different frame rates', () => {
  const at = (fps: number) => {
    const clock = new Motion()
    for (let n = 0; n < 2 * fps; n++) clock.advance(1 / fps, speeds, n < fps)
    return clock
  }
  const fast = at(60)
  const slow = at(12)
  for (const key of ['time', 'spin', 'pulse', 'drift', 'flow', 'boost'] as const) {
    assert.ok(Math.abs(fast[key] - slow[key]) < 1e-10, key)
  }
  const idle = new Motion()
  idle.advance(3, { ...speeds, streamBoost: 0 }, true)
  assert.equal(idle.density(120), 120)
  assert.equal(idle.flow, 3)
  idle.advance(4, { ...speeds, streamBoost: 2 }, true)
  assert.equal(idle.density(120), 204)
})

test('sustained pressure scales workload in steps and detail fades without changing the saved limit', () => {
  const budget = new FrameBudget()
  const clock = new Motion()
  const limits = { ...auto }
  let now = 0
  budget.tick(now, limits)
  for (const quality of [0.8, 0.6, 0.38]) {
    const before = clock.quality
    for (let i = 0; i < 6; i++) budget.tick((now += 150), limits)
    assert.equal(budget.quality, quality)
    clock.advance(0.05, speeds, false, budget.quality)
    assert.ok(clock.quality < before && clock.quality > quality)
    clock.advance(3, speeds, false, budget.quality)
    assert.ok(Math.abs(clock.quality - quality) < 0.001)
    assert.equal(clock.density(100), Math.round(quality * 100))
  }
  assert.deepEqual(limits, auto)
  budget.tick(now + 1, { fps: 30, adaptive: false })
  assert.equal(budget.quality, 1)
  assert.equal(budget.fps, 30)
})

test('energy and workload respect pauses, idle state and the requested rate', () => {
  const budget = new FrameBudget()
  const clock = new Motion()
  const limits = { fps: 30, adaptive: true } as const
  budget.tick(0, limits)
  assert.equal(budget.quality, 1)
  budget.tick(16_000, limits)
  assert.equal(budget.quality, 0.38)
  budget.activity(17_000)
  assert.equal(budget.quality, 1)
  clock.advance(1, speeds, true)
  const current = clock.energy(1)
  assert.ok(current > 0 && current <= 1)
  assert.equal(clock.energy(0), 0)
  clock.advance(0, speeds, true, 0.38)
  assert.equal(clock.quality, 1)
  assert.equal(clock.energy(1), current)
  clock.advance(0.2, { ...speeds, pulse: 0 }, true)
  assert.equal(clock.energy(1), current)
})
