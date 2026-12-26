import type { VoiceAction } from '../voice'
import { modalVisible } from '../layout'

/** Versioned DOM contracts. Never call a site's JS, request its API or probe authenticated state. */
export function selectors(chatGPT: boolean) {
  return chatGPT
    ? {
        user: '[data-message-author-role="user"]',
        assistant: '[data-message-author-role="assistant"]',
        composer: '#prompt-textarea',
        send: 'button[data-testid="send-button"]',
        stop: 'button[data-testid="stop-button"]',
        newChat: 'a[data-testid="create-new-chat-button"],button[data-testid="create-new-chat-button"]',
        text: '.markdown,[data-message-content]',
      }
    : {
        user: '[data-message-author-role="user"],[data-message-role="user"],[data-role="user"]',
        assistant:
          '[data-message-author-role="assistant"],[data-message-role="assistant"],[data-role="assistant"]',
        composer: 'form textarea,form [contenteditable="true"][role="textbox"],[data-chat-input]',
        send: 'button[data-testid="send-button"],button[data-action="send"],button[aria-label="发送消息"],button[aria-label="Send message"]',
        stop: '[data-streaming="true"],button[data-action="stop"],button[data-testid="stop-button"]',
        newChat: 'button[data-action="new-chat"],button[data-testid="new-chat"]',
        text: '[data-message-content],.markdown,.message-content',
      }
}
export type Site = ReturnType<typeof selectors>

function visible(n: HTMLElement) {
  return (
    !n.closest('[hidden],[inert],[aria-hidden="true"]') &&
    n.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) &&
    n.getClientRects().length > 0
  )
}
function control(sel: string) {
  const nodes = [...document.querySelectorAll<HTMLElement>(sel)].filter(visible)
  if (nodes.length !== 1) return
  const node = nodes[0]
  if (node.closest('[disabled],[aria-disabled="true"],[aria-busy="true"],[readonly]')) return
  return node
}
function editor(site: Site) {
  const node = control(site.composer)
  if (node instanceof HTMLTextAreaElement || node?.isContentEditable) return node
}
function empty(node: HTMLElement) {
  // Only test emptiness after the user requests a draft operation. Never copy a site's draft.
  return node instanceof HTMLTextAreaElement
    ? node.value.length === 0
    : !node.textContent?.trim() && !node.querySelector('img,video,audio,[contenteditable=false]')
}
export function fill(site: Site, text: string) {
  const node = editor(site)
  if (!node || !text.trim() || !empty(node) || modalVisible() || !document.hasFocus() || document.hidden)
    return false
  // Explicit confirmation required. The receiving site can upload even unsent input.
  node.focus({ preventScroll: true })
  if (!node.isConnected || !empty(node) || node !== editor(site)) return false
  if (node instanceof HTMLTextAreaElement) {
    if (node.maxLength >= 0 && text.length > node.maxLength) return false
    node.value = text
    node.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }))
    return node.value === text
  }
  // Use the browser editor's undo path. Never paste and never synthesize an Enter key.
  if (document.activeElement !== node || !document.queryCommandSupported('insertText')) return false
  const selection = document.getSelection()
  if (!selection) return false
  selection.collapse(node, 0)
  return document.execCommand('insertText', false, text)
}
export function perform(site: Site, kind: VoiceAction, arm: () => void) {
  if (document.hidden || !document.hasFocus() || modalVisible()) return false
  if (kind === 'screenshot') return false
  if (kind === 'model') {
    const picker = control(
      'button[data-testid="model-switcher-dropdown-button"],button[data-action="select-model"][aria-haspopup="menu"]',
    )
    if (
      !picker ||
      picker.closest(site.assistant + ',' + site.user) ||
      picker.getAttribute('aria-expanded') === 'true'
    )
      return false
    picker.click()
    return true
  }
  if (kind === 'clear' || kind === 'sendDraft') {
    const input = editor(site)
    if (!input || document.querySelector(site.stop)) return false
    const send = kind === 'sendDraft'
    const node = control(send ? site.send : site.newChat)
    if (!node || empty(input) === send || node.closest(site.assistant + ',' + site.user)) return false
    if (send && (!(node instanceof HTMLButtonElement) || node.closest('form') !== input.closest('form')))
      return false
    if (!send && document.querySelector('[data-testid*="attachment"],[data-attachment],[data-uploading]'))
      return false
    if (
      node instanceof HTMLAnchorElement &&
      (node.origin !== location.origin || node.pathname !== '/' || node.search || node.hash)
    )
      return false
    // Network boundary: this one native click can send the draft or navigate. Consent is per command.
    if (send) arm()
    node.click()
    return true
  }
  let n: HTMLElement | null =
    document.querySelector<HTMLElement>(site.assistant)?.parentElement ?? document.querySelector('main')
  while (n && (n.scrollHeight <= n.clientHeight || !/auto|scroll/.test(getComputedStyle(n).overflowY)))
    n = n.parentElement
  n ??= document.scrollingElement as HTMLElement | null
  if (!n || n.scrollHeight <= n.clientHeight) return false
  const target =
    kind === 'top'
      ? 0
      : kind === 'bottom'
        ? n.scrollHeight
        : n.scrollTop + n.clientHeight * (kind === 'scrollUp' ? -0.8 : 0.8)
  n.scrollTo({ top: target, behavior: 'instant' })
  return true
}

const skip =
  '[hidden],[aria-hidden="true"],[inert],script,style,template,svg,form,textarea,input,button,[role=button],details,[contenteditable=true],[data-reasoning],[data-tool],pre,[data-message-author-role="tool"]'
/** Called only for the new assistant node after both reading grants. No cloning or innerHTML. */
export function answerText(node: HTMLElement, site: Site, chatGPT: boolean) {
  const parts = [...node.querySelectorAll<HTMLElement>(site.text)].filter(
    (n) => !n.parentElement?.closest(site.text),
  )
  if (!parts.length && !chatGPT) parts.push(node)
  let out = ''
  let count = 0
  function add(n: Node) {
    if (++count > 12000 || out.length > 65536) return
    if (n.nodeType === Node.TEXT_NODE) out += n.nodeValue?.slice(0, 65537) ?? ''
    if (
      !(n instanceof HTMLElement) ||
      n.matches(skip) ||
      getComputedStyle(n).display === 'none' ||
      getComputedStyle(n).visibility !== 'visible'
    )
      return
    const block = /^(P|LI|DIV|H[1-6]|BR|BLOCKQUOTE)$/.test(n.tagName)
    if (block && out) out += '\n'
    for (const child of n.childNodes) add(child)
    if (block) out += '\n'
  }
  for (const root of parts) if (visible(root) && !root.closest(skip)) add(root)
  if (count > 12000 || out.length > 65536) return
  return out.replace(/\s+/gu, ' ').trim()
}
