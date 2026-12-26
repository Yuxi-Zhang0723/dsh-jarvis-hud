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
function fixture() {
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
  const state = { scans: 0, switches: 0, consent: true, blocked: false }
  const speech: string[] = []
  const statuses: SessionStatus[] = []
  const client = createSession(ctx, {
    status: (s) => statuses.push(s),
    scan: () => state.scans++,
    canRead: () => state.consent,
    read: (text) => speech.push(text),
    onSwitch: () => state.switches++,
    blocked: () => state.blocked,
  })
  function change(change: Window['change']) {
    events.set({ revision: events.getSnapshot().revision + 1, change })
  }
  const append = (...entries: ReturnType<typeof event>[]) => change({ kind: 'append', entries })
  return { client, state, speech, submissions, statuses, change, append, binding, events, retention, session }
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
  f.append(answer())
  f.change({ kind: 'replace' })
  f.append(end(), answer(), end('error'), answer(), end('cancelled'))
  f.append(
    event('assistant/message', {
      turn: 1,
      interrupted: true,
      message: { role: 'assistant', content: [{ type: 'text', text: 'partial' }] },
    }),
    end(),
  )
  f.append(
    event('assistant/message', {
      turn: 1,
      message: { role: 'assistant', content: [{ type: 'text', text: 'tools' }, { type: 'tool-call' }] },
    }),
    end(),
  )
  f.append(answer())
  f.state.consent = false
  f.append(
    end(),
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
  f.append(answer())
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
  f.append(answer())
  f.session.set({ ...f.session.getSnapshot(), openState: 'loading' })
  assert.equal(f.statuses.at(-1), 'offline')
  f.session.set({ ...f.session.getSnapshot(), openState: 'open' })
  f.append(end())
  assert.equal(f.state.switches, 3)
  assert.deepEqual(f.speech, [])
})
