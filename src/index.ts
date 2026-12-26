import type { Context } from '@deepseek-ai/cordis'
import { installWindowsRoutes, type DesktopVoiceHost } from './desktopVoiceRoutes'

export const name = 'jarvis-hud'
export function apply(ctx: Context): void {
  // Only the Windows desktop Host is an IPC child of Electron. Web profiles
  // and the desktop CLI do not register or invoke speech engines.
  if (process.platform !== 'win32' || !process.connected || process.env.ELECTRON_RUN_AS_NODE !== '1') return
  ctx.inject(['profileContext', 'connection'], (scope) => {
    installWindowsRoutes(scope as unknown as DesktopVoiceHost)
  })
}
