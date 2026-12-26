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
  type?: 'event' | 'transient'
  event: { type: string; data: unknown; surfaceOp?: string }
}
type Change =
  | { kind: 'append'; entries: readonly Entry[] }
  | { kind: 'settle-assistant'; attemptId?: string; entry?: Entry }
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
  canStream?(): boolean
  beginStream?(): void
  stream?(delta: string): void
  finish?(fullText: string): void
  cancelStream?(): void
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
const observed = new Set([
  'turn/start',
  'step/start',
  'assistant/live-chunk',
  'assistant/message',
  'assistant/attempt',
  'turn/end',
])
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
    if (!record(block) || (typeof block.type === 'string' && block.type.startsWith('tool-'))) return ''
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
  let checkAccess: (cancel?: boolean) => void = noop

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
    let step: number | undefined
    let attempt: string | undefined
    let streaming = false
    let eligible = false
    let live = false
    let speaking = false
    let draining = false
    let abandoned = false
    // Only the host retains the text. Never hold a transcript or a history page.
    let final: WeakRef<object> | undefined

    function abandon() {
      abandoned = true
      final = undefined
      if (!speaking && !draining) return
      speaking = draining = false
      hooks.cancelStream?.()
    }
    function nextStep(id?: number) {
      abandon()
      step = id
      attempt = undefined
      abandoned = false
    }
    function reset() {
      turn = undefined
      streaming = eligible = live = false
      nextStep()
    }
    // Grants are latched once, at turn/start. Later changes can only revoke.
    // A reader joining a running turn must wait for the next turn.
    function check(cancel = false) {
      if (draining && (cancel || !hooks.canRead() || !hooks.canStream?.())) abandon()
      if (!eligible) return
      if (cancel || !hooks.canRead() || (live && !hooks.canStream?.())) {
        eligible = live = false
        abandon()
      }
    }
    checkAccess = check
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
      check()
      const s = session.getSnapshot()
      hooks.status(
        streaming ? 'streaming' : s.running || s.awaitingFirstTurn || turn !== undefined ? 'busy' : 'idle',
      )
    }
    function delta(data: Record<string, unknown>) {
      if (!live || typeof data.attemptId !== 'string' || !data.attemptId || typeof data.step !== 'number')
        return
      if (step !== undefined && step !== data.step) return
      if (attempt !== undefined && attempt !== data.attemptId) nextStep(data.step)
      if (abandoned || final) return
      step = data.step
      attempt = data.attemptId
      const chunk = data.chunk
      if (!record(chunk)) return
      // A block-end may contain a complete reasoning trace, tool payload or
      // duplicate text. Never expand it, including the host's compact stream.
      if (
        chunk.type === 'tool-call-delta' ||
        (chunk.type === 'block-start' && chunk.blockType === 'tool-call')
      ) {
        abandon()
        return
      }
      if (chunk.type === 'finish' && (!record(chunk.reason) || chunk.reason.kind !== 'stop')) {
        abandon()
        return
      }
      if (chunk.type !== 'text-delta') return
      const text = chunk.text
      if (typeof text !== 'string' || !text) return
      if (!speaking) {
        speaking = true
        hooks.beginStream?.()
      }
      if (speaking) hooks.stream?.(text)
    }
    function accept(entry: Entry) {
      const { event } = entry
      const { type } = event
      if (!observed.has(type)) return
      const data = event.data
      if (!record(data) || typeof data.turn !== 'number') return
      if (type === 'turn/start') {
        reset()
        turn = data.turn
        eligible = hooks.canRead()
        live =
          eligible && !!hooks.stream && !!hooks.finish && !!hooks.cancelStream && hooks.canStream?.() === true
        status()
        return
      }
      if (turn !== data.turn) return
      check()
      if (type === 'step/start') {
        nextStep(typeof data.step === 'number' ? data.step : undefined)
      } else if (type === 'assistant/attempt') {
        // A retry can produce a normal durable answer without any live frames.
        nextStep(step)
      } else if (type === 'assistant/live-chunk' || type === 'assistant/message') {
        if (!streaming) {
          streaming = true
          status()
          hooks.scan()
        }
        if (!eligible) return
        if (type === 'assistant/live-chunk') {
          if (entry.type === 'transient') delta(data)
          return
        }
        if (
          abandoned ||
          event.surfaceOp !== 'append' ||
          data.interrupted === true ||
          (step !== undefined && data.step !== step)
        ) {
          abandon()
          return
        }
        final = new WeakRef(data)
      } else if (type === 'turn/end') {
        const text =
          eligible && final && record(data.reason) && data.reason.kind === 'completed'
            ? replyText(final.deref())
            : ''
        const streamed = speaking
        if (text) speaking = false
        reset()
        status()
        if (!text) return
        if (!open(c) || !hooks.canRead() || (streamed && !hooks.canStream?.())) {
          if (streamed) hooks.cancelStream?.()
          return
        }
        if (streamed) {
          // Sentence playback can outlive turn/end. Stop the old queue at the
          // next turn even when no new visible tokens have arrived yet.
          draining = true
          hooks.finish?.(text)
        } else hooks.read(text)
      }
    }
    const offEvents = eventSource.subscribe(() => {
      if (!open(c)) {
        reset()
        return
      }
      const next = eventSource.getSnapshot()
      if (next.revision <= revision) return
      if (next.revision !== revision + 1) reset()
      revision = next.revision
      const { change } = next
      // Baselines and older pages must never trigger read-aloud.
      if (change.kind === 'replace') {
        reset()
        status()
      }
      if (change.kind === 'append') for (const entry of change.entries) accept(entry)
      if (change.kind === 'settle-assistant') {
        if (change.attemptId && attempt && change.attemptId !== attempt) return
        if (change.entry) accept(change.entry)
        // DSH also retires successful transient rows after step/end. A durable
        // message is then already pending; only a missing settlement is a loss.
        else if (!final && attempt) abandon()
      }
    })
    const offSession = session.subscribe(status)
    status()
    return () => {
      checkAccess = noop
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
  function activeId(): string | undefined {
    const c = active
    try {
      return c?.canPrompt && open(c) && !pending && !hooks.blocked?.(c.id) ? c.id : undefined
    } catch {
      return undefined
    }
  }

  return { bind, send, dispose, activeId, syncAccess: (cancel?: boolean) => checkAccess(cancel) }
}
