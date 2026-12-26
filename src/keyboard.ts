/** Rendering and keyboard hints require a family only. Never ask for deviceInfo,
 * a UA string, architecture, model, OS version or high-entropy client hints. */
export type Desktop = 'windows' | 'mac' | 'classic'
export type KeyProfile = 'auto' | Desktop
export const keyNames = ['hudKey', 'speakKey', 'wakeKey', 'muteKey', 'optionsKey'] as const
export type KeyName = (typeof keyNames)[number]
export type Bindings = Record<KeyName, string>
export const keyLabels: Bindings = {
  hudKey: '切换 HUD 背景',
  speakKey: '语音输入 / 停止',
  wakeKey: '唤醒 Jarvis',
  muteKey: '静音 / 恢复朗读',
  optionsKey: '打开设置',
}
export const desktopLabels = { windows: 'Windows', mac: 'macOS', classic: '通用' }
export function desktopFrom(value: string | undefined): Desktop {
  if (/^(?:darwin|mac)/i.test(value ?? '')) return 'mac'
  if (/^win/i.test(value ?? '')) return 'windows'
  return 'classic'
}
export function detectDesktop(hint?: string): Desktop {
  if (hint) return desktopFrom(hint)
  try {
    const browser = navigator as Navigator & { userAgentData?: { platform?: string } }
    return desktopFrom(browser.userAgentData?.platform || browser.platform)
  } catch {
    return 'classic'
  }
}
export const activeProfile = (choice: KeyProfile, device: Desktop): Desktop =>
  choice === 'auto' ? device : choice

/** Avoid Alt+Shift on Windows IMEs, Ctrl+Alt+W (DSH close), and
 * Cmd+Option+H/J/M (hide other apps, devtools, minimize all). */
export function systemKeys(os: Desktop): Bindings {
  const mod = os === 'mac' ? 'Ctrl+Meta+' : os === 'windows' ? 'Ctrl+Alt+' : 'Alt+Shift+'
  return {
    hudKey: mod + 'H',
    speakKey: mod + 'J',
    wakeKey: mod + (os === 'classic' ? 'W' : 'U'),
    muteKey: mod + 'M',
    optionsKey: mod + 'L',
  }
}

type Modifiers = Pick<KeyboardEvent, 'ctrlKey' | 'metaKey' | 'altKey' | 'shiftKey' | 'code'>
export function shortcut(e: Modifiers) {
  if (!(e.ctrlKey || e.metaKey || e.altKey) || !/^(Key[A-Z]|Digit[0-9])$/.test(e.code)) return ''
  return [
    e.ctrlKey && 'Ctrl',
    e.metaKey && 'Meta',
    e.altKey && 'Alt',
    e.shiftKey && 'Shift',
    e.code.slice(-1),
  ]
    .filter(Boolean)
    .join('+')
}
export const validKey = (key: unknown): key is string =>
  typeof key === 'string' &&
  (key === '' || /^(?=Ctrl|Meta|Alt)(Ctrl\+)?(Meta\+)?(Alt\+)?(Shift\+)?[A-Z0-9]$/.test(key))
export function duplicates(keys: Bindings) {
  const active = keyNames.map((k) => keys[k]).filter(Boolean)
  return new Set(active).size !== active.length
}
export function formatKey(key: string, os: Desktop, long = false) {
  if (!key) return '未设置'
  if (os !== 'mac') return key.replace('Meta+', os === 'windows' ? 'Win+' : 'Meta+')
  const tokens = key.split('+')
  const names = long ? ['Control', 'Option', 'Shift', 'Command'] : ['⌃', '⌥', '⇧', '⌘']
  return [
    ...['Ctrl', 'Alt', 'Shift', 'Meta'].flatMap((k, i) => (tokens.includes(k) ? [names[i]] : [])),
    tokens.at(-1),
  ].join(long ? ' + ' : '')
}
export interface HostKeys {
  platform?: string
  describeBinding?(binding: { code: string; modifiers: string[] }): { conflicts: readonly string[] }
}
/** Only query whether this candidate is taken. No catalog or config is read or changed. */
export function hostClaims(host: HostKeys | undefined, key: string): boolean {
  if (!host?.describeBinding || !key) return false
  const parts = key.split('+')
  const symbol = parts.pop()!
  try {
    return !!host.describeBinding({
      code: (/[0-9]/.test(symbol) ? 'Digit' : 'Key') + symbol,
      modifiers: parts.map((m) => (m === 'Ctrl' ? 'control' : m.toLowerCase())),
    }).conflicts.length
  } catch {
    return true
  }
}
export function problem(key: string, os: Desktop, occupied?: (key: string) => boolean) {
  if (key === '') return ''
  if (!validKey(key)) return '请选择组合键。'
  const parts = key.split('+')
  if (parts.length < 3) return '请按两个修饰键，加一个字母或数字。'
  if (os === 'windows' && parts.includes('Meta')) return '请避开 Windows 徽标键。'
  if (
    /^(?:Ctrl|Meta)\+Shift\+[ABCDGHJLMNOPQRTUVWYZ]$/.test(key) ||
    /^Meta\+Alt\+[HIJLMNUW]$/.test(key) ||
    /^Ctrl\+Meta\+[FQ]$/.test(key) ||
    /^Ctrl\+Alt\+[WR]$/.test(key)
  )
    return '此组合可能被系统或浏览器占用。'
  if (occupied?.(key)) return '此组合已分配给 DSH。'
  return ''
}
export function composing(e: KeyboardEvent) {
  return (
    e.isComposing ||
    e.keyCode === 229 ||
    e.key === 'Process' ||
    e.key === 'Dead' ||
    e.getModifierState?.('AltGraph')
  )
}
/** Keyboard events crossing a shadow root can have a retargeted host. Reject
 * inputs and terminals anywhere on the event path, including nested editors. */
export function editablePath(path: EventTarget[]) {
  return path.some(
    (node) =>
      node instanceof Element &&
      ((node instanceof HTMLElement && node.isContentEditable) ||
        node.matches(
          'input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=textbox],[role=searchbox],[role=combobox],[role=dialog],[role=menu],[role=listbox],dialog,.xterm,[data-menu-popup],[data-jv-capture],.jv-settings,.cm-editor,.monaco-editor',
        )),
  )
}
