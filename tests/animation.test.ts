import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FrameBudget } from '../src/hud/animation.ts'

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
