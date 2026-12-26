import { modalVisible } from './layout'

export type HostAction =
  | 'scrollUp'
  | 'scrollDown'
  | 'top'
  | 'bottom'
  | 'sendDraft'
  | 'clear'
  | 'model'
  | 'screenshot'

// Exact accessible names from DSH 0.3/0.4. The same primary button may instead
// stop a run, steer, resume, or retry. Never infer Send from position or icon.
const sendLabels = [
  '发送消息',
  'Send message',
  'メッセージを送信',
  'Enviar mensaje',
  'Envoyer le message',
  'Nachricht senden',
  'Отправить сообщение',
  'Enviar mensagem',
]
const newLabels = [
  '新建会话',
  'New session',
  '新規セッション',
  'Nueva sesión',
  'Nouvelle séance',
  'Neue Sitzung',
  'Новая сессия',
  'Nova sessão',
]
const buttons = (labels: string[], extra = '') =>
  labels.map((label) => 'button[type="button"][aria-label="' + label + '"]' + extra).join(',')
const primary = buttons(sendLabels, '[aria-busy="false"]:not([data-sending])')
const create = buttons(newLabels)

function visible(node: HTMLElement): boolean {
  if (!node.isConnected || node.closest('[hidden],[inert],[aria-hidden="true"]')) return false
  const { x, y, width, height } = node.getBoundingClientRect()
  if (!width || !height || x + width <= 0 || y + height <= 0 || x >= innerWidth || y >= innerHeight)
    return false
  const style = getComputedStyle(node)
  return style.visibility === 'visible' && style.opacity !== '0' && style.pointerEvents !== 'none'
}

function single<T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string): T | undefined {
  const matches = [...root.querySelectorAll<T>(selector)].filter(visible)
  return matches.length === 1 ? matches[0] : undefined
}

function activate(button?: HTMLButtonElement): boolean {
  if (!button || button.disabled || button.matches(':disabled,[aria-disabled="true"]')) return false
  // Do not click through an approval, overlay, tooltip or another plugin.
  const box = button.getBoundingClientRect()
  const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  if (!hit || !button.contains(hit)) return false
  button.click()
  return true
}

/**
 * Called in the foreground after the caller's own confirmation. Recheck the
 * retained conversation id at execution time. No draft, transcript, clipboard
 * or attachment contents are read. True means the host control was activated,
 * not that its operation was accepted or that a message was delivered.
 */
export function dshAction(action: HostAction, expectedId?: string): boolean {
  try {
    if (document.hidden || !document.hasFocus() || modalVisible()) return false
    const body = single(document, '[data-conversation-content][data-conversation-variant="main"]')
    const current = body?.dataset.conversationSession
    if (!body || !current || (expectedId !== undefined && expectedId !== current)) return false
    const scroll = single(body, '[data-conversation-scroll]')
    if (!scroll || scroll.closest('[data-conversation-content]') !== body) return false
    if (action === 'screenshot') return false
    if (action === 'model') {
      if (!expectedId) return false
      const card = single(scroll, '[data-composer-card]')
      if (!card || (card.dataset.composerSession !== undefined && card.dataset.composerSession !== current))
        return false
      const select = single<HTMLButtonElement>(
        card,
        ['请选择模型', '选择模型', 'Select model']
          .map(
            (name) =>
              'button[type="button"][aria-haspopup="menu"][aria-expanded="false"][aria-label^="' +
              name +
              '"]:not([aria-busy="true"])',
          )
          .join(','),
      )
      return activate(select)
    }
    if (action !== 'sendDraft' && action !== 'clear') {
      const max = scroll.scrollHeight - scroll.clientHeight
      if (max <= 0) return false
      const page = Math.round(scroll.clientHeight * 0.8)
      const target = {
        top: 0,
        bottom: max,
        scrollUp: Math.max(0, scroll.scrollTop - page),
        scrollDown: Math.min(max, scroll.scrollTop + page),
      }[action]
      if (!Number.isFinite(target) || Math.abs(scroll.scrollTop - target) < 1) return false
      scroll.scrollTo({ top: target, behavior: 'instant' })
      return true
    }

    if (!expectedId) return false
    const card = single(scroll, '[data-composer-card]')
    if (!card || card.closest('[data-conversation-content]') !== body) return false
    // 0.3 identifies the session on the conversation only. 0.4 duplicates
    // that id on its composer. A disagreement is a navigation in progress.
    if (card.dataset.composerSession !== undefined && card.dataset.composerSession !== current) return false
    const editor = single(card, '[data-composer-input][contenteditable="true"][data-phase="plain"]')
    if (!editor || editor.matches('[aria-disabled="true"]') || card.querySelector('[data-composer-command]'))
      return false
    const send = single<HTMLButtonElement>(card, primary)
    if (!send) return false
    // The host shows this sibling only for an empty editor with no attachments
    // and no active command claim. Absence alone never authorizes a click.
    const blank = !!editor.closest('[data-input-scroll]')?.querySelector('[data-composer-placeholder]')
    if (action === 'sendDraft') return !blank && activate(send)

    // "Clear" only requests DSH's New session. No discard, reset or delete.
    if (!blank || !send.disabled || card.querySelector('[data-composer-chip],[data-composer-quote]'))
      return false
    const sidebar = single(document, '[data-sidebar-scrollport]')?.parentElement?.parentElement
    if (!sidebar?.querySelector('[data-sidebar-toggle]')) return false
    // DSH also offers a brand/logo shortcut. Exclude the entire title strip.
    const targets = [...sidebar.querySelectorAll<HTMLButtonElement>(create)].filter(
      (node) => !node.closest('[data-window-drag],[data-sidebar-scrollport]') && visible(node),
    )
    return targets.length === 1 && activate(targets[0])
  } catch {
    // Unsupported host markup, a stale DOM node or a closing renderer.
    return false
  }
}
