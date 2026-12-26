/**
 * Narrow Client contract shared by DSH 0.3.0-rc.5 and 0.4.0-alpha.2.
 * Only borrow a binding already retained by the main composer. Never open
 * history, enumerate sessions, call an Agent tool or inspect a chat DOM tree.
 */
type Stop = () => void
interface Source<T> {
  getSnapshot(): T
  subscribe(listener: () => void): Stop
}
interface Snapshot {
  sessionId: string
  openState: string
  running: boolean
  removed: boolean
  subagent: unknown
  awaitingFirstTurn?: boolean
}
interface Entry {
  event: { type: string; data: unknown; surfaceOp?: string }
}
type Change =
  | { kind: 'append'; entries: readonly Entry[] }
  | { kind: 'settle-assistant'; entry?: Entry }
  | { kind: 'replace' | 'prepend' }
interface Binding {
  sessionId: string
  session: Source<Snapshot> & {
    prompt(
      parts: { type: 'text'; text: string }[],
      mode: 'queue',
      signal: AbortSignal,
    ): Promise<{
      ok: boolean
      value?: { accepted: boolean }
    }>
  }
  eventSource: Source<{ revision: number; change: Change }>
}
export interface SessionContext {
  sessions: {
    binding(id: string): Binding | undefined
    retainInfo(id: string): Source<{ retainedBy: { mainView?: number } }>
  }
}
export type SessionStatus = 'offline' | 'idle' | 'busy' | 'streaming'
interface Hooks {
  status(status: SessionStatus): void
  scan(): void
  canRead(): boolean
  read(text: string): void
  onSwitch(): void
  blocked?(id: string): boolean
}
interface Candidate {
  id: string
  binding: Binding
  canPrompt: boolean
  main(): boolean
  release: Stop
}
const noop = () => {}
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

// Only the final visible assistant text is eligible. Never read drafts,
// reasoning, tool arguments, attachments, or an interrupted attempt.
function replyText(data: unknown): string {
  if (!record(data) || data.interrupted === true) return ''
  const message = data.message
  if (!record(message) || message.role !== 'assistant' || !Array.isArray(message.content)) return ''
  const parts: string[] = []
  for (const block of message.content) {
    if (!record(block) || block.type === 'tool-call') return ''
    if (block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
  }
  return parts.join('\n').trim()
}

export function createSession(ctx: SessionContext, hooks: Hooks) {
  const candidates = new Set<Candidate>()
  let active: Candidate | undefined
  let release: Stop = noop
  let pending: AbortController | undefined
  let disposed = false

  function valid(c: Candidate): boolean {
    return !disposed && active === c && c.main() && ctx.sessions.binding(c.id) === c.binding
  }
  function open(c: Candidate): boolean {
    if (!valid(c)) return false
    const s = c.binding.session.getSnapshot()
    return s.sessionId === c.id && s.openState === 'open' && !s.removed && s.subagent === null
  }

  function observe(c: Candidate): Stop {
    const { session, eventSource } = c.binding
    let revision = eventSource.getSnapshot().revision
    let online = open(c)
    let turn: number | undefined
    let streaming = false
    // Do not extend the lifetime of a host event or retain any reply string.
    let final: WeakRef<object> | undefined
    function reset() {
      turn = undefined
      streaming = false
      final = undefined
    }
    function status() {
      if (active !== c) return
      const available = open(c)
      if (available !== online) {
        online = available
        pending?.abort()
        pending = undefined
        hooks.onSwitch()
      }
      if (!available) {
        reset()
        hooks.status('offline')
        return
      }
      const s = session.getSnapshot()
      hooks.status(
        streaming ? 'streaming' : s.running || s.awaitingFirstTurn || turn !== undefined ? 'busy' : 'idle',
      )
    }
    function accept({ event }: Entry) {
      const { type, data } = event
      if (!record(data) || typeof data.turn !== 'number') return
      if (type === 'turn/start') {
        reset()
        turn = data.turn
        status()
      } else if (type === 'assistant/live-chunk' || type === 'assistant/message') {
        if (turn !== data.turn) {
          reset()
          turn = data.turn
        }
        if (!streaming) {
          streaming = true
          status()
          hooks.scan()
        }
        if (type === 'assistant/message') {
          final = event.surfaceOp === 'append' && hooks.canRead() ? new WeakRef(data) : undefined
        }
      } else if (type === 'turn/end' && data.turn === turn) {
        const candidate = final
        reset()
        status()
        if (candidate && record(data.reason) && data.reason.kind === 'completed' && hooks.canRead()) {
          const text = replyText(candidate.deref())
          if (text) hooks.read(text)
        }
      }
    }
    const offEvents = eventSource.subscribe(() => {
      if (!open(c)) {
        reset()
        return
      }
      const next = eventSource.getSnapshot()
      if (next.revision <= revision) return
      revision = next.revision
      const { change } = next
      // Baselines and older pages must never trigger read-aloud.
      if (change.kind === 'replace') {
        reset()
        status()
      }
      if (change.kind === 'append') for (const entry of change.entries) accept(entry)
      if (change.kind === 'settle-assistant' && change.entry) accept(change.entry)
    })
    const offSession = session.subscribe(status)
    status()
    return () => {
      offEvents()
      offSession()
      reset()
    }
  }

  function choose() {
    const visible = [...candidates].filter((c) => c.main())
    // During a transition, refuse every target until exactly one remains.
    const next = visible.length === 1 ? visible[0] : undefined
    if (next === active) return
    active = undefined
    release()
    release = noop
    pending?.abort()
    pending = undefined
    // Also discard input captured before the first composer was selected.
    hooks.onSwitch()
    active = next
    if (next) release = observe(next)
    else hooks.status('offline')
  }

  function bind(id: string, canPrompt: boolean): Stop {
    if (disposed || !id) return noop
    const binding = ctx.sessions?.binding?.(id)
    const retention = ctx.sessions?.retainInfo?.(id)
    if (!binding?.eventSource || binding.sessionId !== id || !retention) return noop
    const c: Candidate = {
      id,
      binding,
      canPrompt,
      main: () => (retention.getSnapshot().retainedBy.mainView ?? 0) > 0,
      release: retention.subscribe(choose),
    }
    candidates.add(c)
    choose()
    return () => {
      if (!candidates.delete(c)) return
      c.release()
      choose()
    }
  }

  async function send(text: string): Promise<boolean> {
    const c = active
    if (!c?.canPrompt || pending || !text.trim()) return false
    const request = new AbortController()
    try {
      if (!open(c) || hooks.blocked?.(c.id)) return false
      pending = request
      // Network boundary: only the explicit send flow reaches DSH. DSH controls the model and any tools.
      const result = await c.binding.session.prompt([{ type: 'text', text }], 'queue', request.signal)
      return !request.signal.aborted && result.ok && result.value?.accepted === true
    } catch {
      // Never log the remote failure: it may embed the submitted text.
      return false
    } finally {
      if (pending === request) pending = undefined
    }
  }

  function dispose() {
    disposed = true
    for (const c of candidates) c.release()
    candidates.clear()
    choose()
  }
  return { bind, send, dispose }
}
