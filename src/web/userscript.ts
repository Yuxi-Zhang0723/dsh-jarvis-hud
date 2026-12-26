import type { Local } from './main'

declare function GM_registerMenuCommand(label: string, click: () => void): unknown
declare function GM_getValue(key: string): unknown
declare function GM_setValue(key: string, value: string): void
declare function GM_deleteValue(key: string): void

const store: Local = {
  async get(keys) {
    const prefs: Record<string, string> = {}
    for (const key of keys) {
      const value = GM_getValue(key)
      if (typeof value === 'string') prefs[key] = value
    }
    return prefs
  },
  async set(items) {
    for (const [key, value] of Object.entries(items)) GM_setValue(key, value)
  },
  async remove(key) {
    GM_deleteValue(key)
  },
}

// esbuild keeps the deferred module in this file. Do not initialize React,
// the HUD, preferences or DOM observers while just registering the command.
if (
  window.top === window.self &&
  ['https://chatgpt.com', 'https://chat.openai.com'].includes(location.origin)
) {
  GM_registerMenuCommand('J.A.R.V.I.S. · 开启或移除本页 HUD', () => {
    void import('./main').then(({ inject }) => inject(store)).catch(() => {})
  })
}
