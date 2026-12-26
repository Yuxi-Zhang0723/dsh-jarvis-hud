import type { HostKeys } from './keyboard'
import type { createSession } from './session'
import type { VoiceAction, VoiceOptions } from './voice'
import type { Preferences } from './placement'
import type { Settings } from './settings'

export type Hooks = Parameters<typeof createSession>[1]
export interface Platform {
  web: boolean
  windowsDesktop?: () => boolean
  shortcuts?(): HostKeys | undefined
  scope: Document | ShadowRoot
  storage: Preferences
  layer: { update(s: Settings): void; dispose(): void }
  connect(hooks: Hooks, current: () => Settings, revoke: () => void): ReturnType<typeof createSession>
  action(action: VoiceAction, expectedId?: string): boolean
  bridge?: VoiceOptions['bridge']
  hasBridge?(): boolean
  openNative?(): boolean
  openSettings?(): boolean
}
