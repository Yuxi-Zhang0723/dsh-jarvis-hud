import { strict as assert } from 'node:assert'
import { test, type TestContext } from 'node:test'
import { dshAction } from '../src/hostActions.ts'

// Structural controls only. Reading an editor, a message, or an attachment's
// contents would fail these tests even on a successful action.
class Control {
  dataset: Record<string, string> = {}
  options = new Map<string, Control[]>()
  ancestors = new Map<string, Control>()
  parentElement?: Control
  isConnected = true
  hidden = false
  disabled = false
  clicks = 0
  scrollTop = 200
  scrollHeight = 1400
  clientHeight = 400
  get textContent(): never {
    throw Error('content access')
  }
  get innerText(): never {
    throw Error('content access')
  }
  get value(): never {
    throw Error('draft access')
  }
  getBoundingClientRect() {
    return { x: 10, y: 10, width: 48, height: 32 }
  }
  closest(selector: string) {
    return this.ancestors.get(selector)
  }
  querySelectorAll(selector: string) {
    for (const [key, controls] of this.options) if (selector.includes(key)) return controls
    return []
  }
  querySelector(selector: string) {
    return this.querySelectorAll(selector)[0]
  }
  matches() {
    return false
  }
  contains(node: unknown) {
    return node === this
  }
  click() {
    this.clicks++
  }
  scrollTo({ top }: { top: number }) {
    this.scrollTop = top
  }
}

function setup(t: TestContext) {
  const doc = Object.assign(new Control(), {
    documentElement: { clientWidth: 1400, clientHeight: 900 },
    hasFocus: () => true,
    elementFromPoint: () => hit,
  })
  const body = new Control()
  const scroll = new Control()
  const card = new Control()
  const editor = new Control()
  const send = new Control()
  const side = new Control()
  const create = new Control()
  const sidebarPort = new Control()
  const title = new Control()
  const input = new Control()
  let hit = send
  const globals: Record<string, unknown> = {
    document: doc,
    window: { visualViewport: null },
    innerWidth: 1400,
    innerHeight: 900,
    getComputedStyle: (node: Control) => ({
      visibility: node.hidden ? 'hidden' : 'visible',
      opacity: '1',
      pointerEvents: 'auto',
    }),
  }
  for (const [name, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name)
    Object.defineProperty(globalThis, name, { value, configurable: true })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous)
      else Reflect.deleteProperty(globalThis, name)
    })
  }
  doc.options.set('[data-conversation-content][data-conversation-variant="main"]', [body])
  doc.options.set('[data-sidebar-scrollport]', [sidebarPort])
  body.dataset.conversationSession = 'main'
  body.options.set('[data-conversation-scroll]', [scroll])
  scroll.ancestors.set('[data-conversation-content]', body)
  scroll.options.set('[data-composer-card]', [card])
  card.dataset.composerSession = 'main'
  card.ancestors.set('[data-conversation-content]', body)
  card.options.set('[data-composer-input][contenteditable="true"][data-phase="plain"]', [editor])
  card.options.set('[aria-label="发送消息"][aria-busy="false"]:not([data-sending])', [send])
  editor.ancestors.set('[data-input-scroll]', input)
  sidebarPort.parentElement = new Control()
  sidebarPort.parentElement.parentElement = side
  title.ancestors.set('[data-window-drag],[data-sidebar-scrollport]', side)
  side.options.set('[data-sidebar-toggle]', [new Control()])
  side.options.set('[aria-label="新建会话"]', [title, create])
  return {
    doc,
    body,
    scroll,
    card,
    send,
    editor,
    input,
    side,
    create,
    title,
    hit: (node: Control) => {
      hit = node
    },
  }
}

test('scroll only the active primary conversation, clamp at each boundary', (t) => {
  const f = setup(t)
  assert(dshAction('scrollDown'))
  assert.equal(f.scroll.scrollTop, 520)
  assert(dshAction('scrollUp', 'main'))
  assert.equal(f.scroll.scrollTop, 200)
  assert(dshAction('bottom'))
  assert.equal(f.scroll.scrollTop, 1000)
  assert(!dshAction('bottom'))
  assert(dshAction('top'))
  assert(!dshAction('scrollUp'))
  assert(!dshAction('bottom', 'other'))
  assert.equal(f.scroll.scrollTop, 0)
  f.body.options.set('[data-conversation-scroll]', [f.scroll, new Control()])
  assert(!dshAction('bottom'))
})

test('send invokes only a confirmed, visible native button for the same session', (t) => {
  const f = setup(t)
  assert(!dshAction('sendDraft'))
  assert(!dshAction('sendDraft', 'other'))
  f.card.dataset.composerSession = 'incoming'
  assert(!dshAction('sendDraft', 'main'))
  delete f.card.dataset.composerSession // DSH 0.3
  assert(dshAction('sendDraft', 'main'))
  f.card.dataset.composerSession = 'main'
  assert(dshAction('sendDraft', 'main'))
  f.send.disabled = true
  assert(!dshAction('sendDraft', 'main'))
  f.send.disabled = false
  f.hit(new Control())
  assert(!dshAction('sendDraft', 'main'))
  f.hit(f.send)
  f.card.options.set('[data-composer-command]', [new Control()])
  assert(!dshAction('sendDraft', 'main'))
  f.card.options.delete('[data-composer-command]')
  f.card.options.delete('[aria-label="发送消息"][aria-busy="false"]:not([data-sending])')
  f.card.options.set('[aria-label="停止"]', [new Control()])
  assert(!dshAction('sendDraft', 'main'))
  assert.equal(f.send.clicks, 2)
})

test('clear requests only New session when DSH proves the composer has no draft', (t) => {
  const f = setup(t)
  f.hit(f.create)
  assert(!dshAction('clear', 'main'))
  f.send.disabled = true
  assert(!dshAction('clear', 'main'))
  f.input.options.set('[data-composer-placeholder]', [new Control()])
  assert(!dshAction('clear'))
  assert(!dshAction('clear', 'other'))
  assert(dshAction('clear', 'main'))
  f.card.options.set('[data-composer-chip]', [new Control()])
  assert(!dshAction('clear', 'main'))
  f.card.options.delete('[data-composer-chip]')
  f.side.options.set('[aria-label="新建会话"]', [f.create, new Control()])
  assert(!dshAction('clear', 'main'))
  assert.equal(f.create.clicks, 1)
  assert.equal(f.title.clicks + f.send.clicks, 0)
})

test('refuse modal, hidden, ambiguous and embedded conversation surfaces', (t) => {
  const f = setup(t)
  f.doc.options.set('[role="dialog"]', [new Control()])
  assert(!dshAction('sendDraft', 'main'))
  assert(!dshAction('top'))
  f.doc.options.delete('[role="dialog"]')
  f.doc.hidden = true
  assert(!dshAction('sendDraft', 'main'))
  f.doc.hidden = false
  f.editor.hidden = true
  assert(!dshAction('sendDraft', 'main'))
  f.editor.hidden = false
  f.card.ancestors.set('[data-conversation-content]', new Control())
  assert(!dshAction('sendDraft', 'main'))
  f.doc.options.set('[data-conversation-content][data-conversation-variant="main"]', [new Control(), f.body])
  assert(!dshAction('bottom'))
  assert.equal(f.send.clicks, 0)
})
