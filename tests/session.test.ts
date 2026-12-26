import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { createSession, type SessionContext, type SessionStatus } from '../src/session.ts'

function store<T>(state: T) {
  const listeners = new Set<() => void>()
  return {
    count: () => listeners.size,
    getSnapshot: () => state,
    subscribe(fn: () => void) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    set(next: T) {
      state = next
      for (const fn of listeners) fn()
    },
  }
}

type Binding = NonNullable<ReturnType<SessionContext['sessions']['binding']>>
type Window = ReturnType<Binding['eventSource']['getSnapshot']>
const event = (type: string, data: unknown) => ({ event: { type, data, surfaceOp: 'append' } })
const answer = (text = 'Answer', turn = 1) =>
  event('assistant/message', {
    turn,
    message: {
      role: 'assistant',
      content: [
        { type: 'reasoning', text: 'not visible' },
        { type: 'text', text },
      ],
    },
  })
const end = (kind = 'completed', turn = 1) => event('turn/end', { turn, reason: { kind } })
function fixture(live = false) {
  const id = 'main'
  const events = store<Window>({ revision: 0, change: { kind: 'replace' } })
  const session = store({ sessionId: id, openState: 'open', running: false, removed: false, subagent: null })
  const retention = store({ retainedBy: { mainView: 1 } })
  const submissions: unknown[] = []
  const prompt: Binding['session']['prompt'] = async (parts, mode) => {
    submissions.push([parts, mode])
    return { ok: true, value: { accepted: true } }
  }
  const binding: Binding = { sessionId: id, eventSource: events, session: { ...session, prompt } }
  const ctx = {
    sessions: {
      binding: (key: string) => (key === id ? binding : undefined),
      retainInfo: () => retention,
    },
  }
  const state = { scans: 0, switches: 0, consent: true, blocked: false, live }
  const speech: string[] = []
  const flow: string[] = []
  const statuses: SessionStatus[] = []
  const client = createSession(ctx, {
    status: (s) => statuses.push(s),
    scan: () => state.scans++,
    canRead: () => state.consent,
    canStream: () => state.live,
    beginStream: () => flow.push('begin'),
    stream: (text) => flow.push('part:' + text),
    finish: (text) => flow.push('finish:' + text),
    cancelStream: () => flow.push('cancel'),
    read: (text) => speech.push(text),
    onSwitch: () => state.switches++,
    blocked: () => state.blocked,
  })
  function change(change: Window['change']) {
    events.set({ revision: events.getSnapshot().revision + 1, change })
  }
  const append = (...entries: Array<ReturnType<typeof event> | ReturnType<typeof chunk>>) =>
    change({ kind: 'append', entries })
  return {
    client,
    state,
    speech,
    flow,
    submissions,
    statuses,
    change,
    append,
    binding,
    events,
    retention,
    session,
  }
}

test('live stream scans once and reads only the last completed text', () => {
  const f = fixture()
  f.client.bind('main', true)
  f.append(event('turn/start', { turn: 1 }))
  assert.equal(f.statuses.at(-1), 'busy')
  f.append(event('assistant/live-chunk', { turn: 1 }), event('assistant/live-chunk', { turn: 1 }))
  assert.equal(f.statuses.at(-1), 'streaming')
  f.append(answer('before tool'), event('tool/result', { turn: 1 }))
  f.change({ kind: 'settle-assistant', entry: answer() })
  assert.deepEqual(f.speech, [])
  f.append(end(), end())
  assert.equal(f.state.scans, 1)
  assert.deepEqual(f.speech, ['Answer'])
  assert.equal(f.statuses.at(-1), 'idle')
})

test('no history replay, aborted or interrupted output, tools, or reads after consent is withdrawn', () => {
  const f = fixture()
  f.append(answer('old'), end())
  f.client.bind('main', true)
  f.change({ kind: 'prepend' })
  assert.equal(f.state.scans, 0)
  f.append(start(), answer())
  f.change({ kind: 'replace' })
  f.append(end(), start(), answer(), end('error'), start(), answer(), end('cancelled'))
  f.append(
    start(),
    event('assistant/message', {
      turn: 1,
      interrupted: true,
      message: { role: 'assistant', content: [{ type: 'text', text: 'partial' }] },
    }),
    end(),
  )
  f.append(
    start(),
    event('assistant/message', {
      turn: 1,
      message: { role: 'assistant', content: [{ type: 'text', text: 'tools' }, { type: 'tool-call' }] },
    }),
    end(),
  )
  f.append(start(), answer())
  f.state.consent = false
  f.append(
    end(),
    start(),
    event('assistant/message', {
      turn: 1,
      get message() {
        throw Error('read without consent')
      },
    }),
  )
  f.state.consent = true
  f.append(end())
  assert.deepEqual(f.speech, [])
})

test('only a single open, retained main composer may submit a plain queued text block', async () => {
  const f = fixture()
  assert.equal(await f.client.send('none'), false)
  f.client.bind('missing', true)
  const stopReadOnly = f.client.bind('main', false)
  assert.equal(await f.client.send('denied'), false)
  stopReadOnly()
  f.client.bind('main', true)
  f.state.blocked = true
  assert.equal(await f.client.send('disabled'), false)
  f.state.blocked = false
  const stopOther = f.client.bind('main', true)
  assert.equal(await f.client.send('ambiguous'), false)
  stopOther()
  assert.equal(await f.client.send('  '), false)
  assert.equal(await f.client.send('question'), true)
  f.retention.set({ retainedBy: { mainView: 0 } })
  assert.equal(await f.client.send('background'), false)
  f.retention.set({ retainedBy: { mainView: 1 } })
  f.session.set({ ...f.session.getSnapshot(), removed: true })
  assert.equal(await f.client.send('removed'), false)
  assert.deepEqual(f.submissions, [[[{ type: 'text', text: 'question' }], 'queue']])
})

test('switch aborts in-flight admission and releases subscriptions without retry', async () => {
  const f = fixture()
  f.client.bind('main', true)
  f.binding.session.prompt = (_parts, _mode, signal) =>
    new Promise((resolve) => signal.addEventListener('abort', () => resolve({ ok: false }), { once: true }))
  const waiting = f.client.send('pending')
  assert.equal(await f.client.send('duplicate'), false)
  f.append(start(), answer())
  f.client.dispose()
  f.client.dispose()
  f.append(end())
  assert.equal(await waiting, false)
  assert.equal(f.state.switches, 2)
  assert.deepEqual(f.speech, [])
  assert.equal(f.events.count() + f.retention.count() + f.session.count(), 0)
})

test('an input captured without an active composer cannot follow it across connection changes', () => {
  const f = fixture()
  f.client.bind('main', true)
  assert.equal(f.state.switches, 1)
  f.append(start(), answer())
  f.session.set({ ...f.session.getSnapshot(), openState: 'loading' })
  assert.equal(f.statuses.at(-1), 'offline')
  f.session.set({ ...f.session.getSnapshot(), openState: 'open' })
  f.append(end())
  assert.equal(f.state.switches, 3)
  assert.deepEqual(f.speech, [])
})

const start = (turn = 1) => event('turn/start', { turn })
const step = (step = 1) => event('step/start', { turn: 1, step })
const chunk = (chunk: unknown, attemptId = 'a', step = 1) => ({
  type: 'transient' as const,
  event: { type: 'assistant/live-chunk', data: { turn: 1, step, attemptId, chunk } },
})
const part = (text: string, id = 'a', step = 1) => chunk({ type: 'text-delta', index: 1, text }, id, step)
const settled = (step = 1, text = 'Hello') =>
  event('assistant/message', {
    turn: 1,
    step,
    message: { role: 'assistant', content: [{ type: 'text', text }] },
    get stream(): never {
      throw Error('durable stream must never be expanded')
    },
  })
const sensitive = {
  get text(): never {
    throw Error('private text accessed')
  },
  get block(): never {
    throw Error('private block accessed')
  },
}

test('only visible transient text is streamed and successful retirement is not an interruption', () => {
  const f = fixture(true)
  f.client.bind('main', true)
  f.append(
    start(),
    step(),
    chunk({
      type: 'reasoning-delta',
      get text() {
        return sensitive.text
      },
    }),
    chunk({
      type: 'block-end',
      get block() {
        return sensitive.block
      },
    }),
    chunk({ type: 'block-start', blockType: 'text', index: 1 }),
    part(''),
    part('He'),
  )
  f.append(
    part('llo'),
    chunk({ type: 'finish', reason: { kind: 'stop' } }),
    settled(),
    event('step/end', { turn: 1, step: 1 }),
  )
  f.change({ kind: 'settle-assistant', attemptId: 'a' })
  assert.deepEqual(f.flow, ['begin', 'part:He', 'part:llo'])
  f.append(end(), end())
  assert.deepEqual(f.flow, ['begin', 'part:He', 'part:llo', 'finish:Hello'])
  assert.deepEqual(f.speech, [])
  f.append(start(2), answer('complete only', 2), end('completed', 2))
  assert.deepEqual(f.speech, ['complete only'])
})

test('tool, abandonment, failed retry and interrupted streams cancel without reading their data', () => {
  const f = fixture(true)
  f.client.bind('main', true)
  f.append(
    start(),
    step(),
    part('one'),
    chunk({
      type: 'tool-call-delta',
      get argumentsDelta() {
        return sensitive.text
      },
    }),
    part('never'),
  )
  f.append(step(2), part('two', 'b', 2))
  f.change({ kind: 'settle-assistant', attemptId: 'b' })
  f.append(part('retry', 'c', 2))
  f.change({ kind: 'settle-assistant', attemptId: 'b' })
  f.change({
    kind: 'settle-assistant',
    attemptId: 'c',
    entry: event('assistant/attempt', {
      turn: 1,
      step: 2,
      get stream() {
        return sensitive.text
      },
    }),
  })
  f.append(part('final', 'd', 2), settled(2, 'final'), end())
  assert.deepEqual(f.flow, [
    'begin',
    'part:one',
    'cancel',
    'begin',
    'part:two',
    'cancel',
    'begin',
    'part:retry',
    'cancel',
    'begin',
    'part:final',
    'finish:final',
  ])
  assert.deepEqual(f.speech, [])
})

test('late grants and reconnects cannot read a suffix or a completed message for a missed turn', () => {
  const f = fixture(true)
  f.client.bind('main', true)
  const forbidden = chunk({
    type: 'text-delta',
    get text() {
      return sensitive.text
    },
  })
  f.append(forbidden, settled(), end())
  f.state.consent = false
  f.append(start(), step(), forbidden)
  f.state.consent = true
  f.append(forbidden, settled(), end())
  f.state.live = false
  f.append(start(), step(), forbidden)
  f.state.live = true
  f.append(forbidden, settled(), end())
  assert.deepEqual(f.flow, [])
  assert.deepEqual(f.speech, ['Hello'])
  f.append(start(), step(), part('A'))
  f.state.live = false
  f.client.syncAccess()
  f.state.live = true
  f.append(forbidden, settled(), end())
  f.append(start(), step(), part('B'))
  f.client.syncAccess(true)
  f.append(forbidden, settled(), end())
  f.append(start(), step(), part('C'))
  f.change({ kind: 'replace' })
  f.append(forbidden, settled(), end())
  assert.deepEqual(f.flow, [
    'begin',
    'part:A',
    'cancel',
    'begin',
    'part:B',
    'cancel',
    'begin',
    'part:C',
    'cancel',
  ])
  assert.deepEqual(f.speech, ['Hello'])
})

test('each invalid end, interrupted delivery, switch or disposal cancels exactly once', () => {
  const f = fixture(true)
  f.client.bind('main', true)
  for (const reason of ['error', 'aborted', 'max-tokens', 'interrupted', 'blocked']) {
    f.append(start(), step(), part('A'), settled(), end(reason))
  }
  f.append(
    start(),
    step(),
    part('A'),
    event('assistant/message', {
      turn: 1,
      step: 1,
      interrupted: true,
      get message() {
        return sensitive.text
      },
    }),
    end(),
  )
  f.append(start(), step(), part('A'), start(2))
  f.append(start(), step(), part('A'))
  f.retention.set({ retainedBy: { mainView: 0 } })
  f.retention.set({ retainedBy: { mainView: 1 } })
  f.append(start(), step(), part('A'))
  f.client.dispose()
  f.client.dispose()
  assert.deepEqual(f.flow, Array.from({ length: 9 }, () => ['begin', 'part:A', 'cancel']).flat())
  assert.deepEqual(f.speech, [])
})

test('current id is unavailable without a single ready, permitted main session', () => {
  const f = fixture()
  assert.equal(f.client.activeId(), undefined)
  const stop = f.client.bind('main', false)
  assert.equal(f.client.activeId(), undefined)
  stop()
  f.client.bind('main', true)
  assert.equal(f.client.activeId(), 'main')
  const extra = f.client.bind('main', true)
  assert.equal(f.client.activeId(), undefined)
  extra()
  f.state.blocked = true
  assert.equal(f.client.activeId(), undefined)
  f.state.blocked = false
  f.session.set({ ...f.session.getSnapshot(), removed: true })
  assert.equal(f.client.activeId(), undefined)
  f.client.dispose()
  assert.equal(f.client.activeId(), undefined)
})

test('cancel a draining speech queue at the next turn and allow final-only retries', () => {
  const f = fixture(true)
  f.client.bind('main', true)
  f.append(start(), step(), part('Hello'), settled(), end(), start())
  assert.deepEqual(f.flow, ['begin', 'part:Hello', 'finish:Hello', 'cancel'])
  f.append(step(), event('assistant/attempt', { turn: 1, step: 1 }), settled(), end())
  assert.deepEqual(f.speech, ['Hello'])
})
