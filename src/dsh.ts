import type { HostKeys } from './keyboard'
import { dshEntrance } from './entrance'
import { createSession, type SessionContext } from './session'
import { themeLayer, type Theme } from './theme'
import type { VoiceOptions } from './voice'
import { dshAction } from './hostActions'
import { createRuntime } from './runtime'

export interface Services extends SessionContext {
  theme: Theme
  get(key: 'shortcuts'): HostKeys | undefined
  get(key: 'pluginNavigation'): { openBundle(name: string): void } | undefined
  get(key: 'settingsNavigation'): { open(options: { section: string }): void } | undefined
  get(key: 'conversation'): { blocks: { storeFor(id: string): { getSnapshot(): unknown } } } | undefined
  get(key: 'jarvisLocalVoice'): { synthesize: NonNullable<VoiceOptions['bridge']> } | undefined
}
export function dshRuntime(ctx: Services) {
  const runtime = createRuntime({
    web: false,
    // Never send desktop speech to a remote WebUI, an iframe, or a website.
    windowsDesktop: () => window.top === window.self && location.origin === 'dsh-app://app',
    shortcuts: () => ctx.get('shortcuts'),
    scope: document,
    layer: themeLayer(ctx.theme),
    storage: {
      getItem: (k) => localStorage.getItem(k),
      setItem: (k, v) => localStorage.setItem(k, v),
      removeItem: (k) => localStorage.removeItem(k),
    },
    connect: (hooks) =>
      createSession(ctx, {
        ...hooks,
        blocked: (id) => ctx.get('conversation')?.blocks.storeFor(id).getSnapshot() !== undefined,
      }),
    action: dshAction,
    // Optional external provider. It receives text only after explicit consent and controls its own network use.
    bridge: async (text, options) => {
      const local = ctx.get('jarvisLocalVoice')
      if (!local) throw Error('Local voice bridge unavailable')
      return local.synthesize(text, options)
    },
    hasBridge: () => !!ctx.get('jarvisLocalVoice'),
    openSettings() {
      const nav = ctx.get('settingsNavigation')
      if (!nav) return false
      nav.open({ section: 'jarvis-hud' })
      return true
    },
    openNative() {
      const nav = ctx.get('pluginNavigation')
      if (!nav) return false
      nav.openBundle('@deepseek-ai/dsh-experimental-voice-input-bundle')
      return true
    },
  })
  const entrance = dshEntrance(() => runtime.snapshot().settings)
  let last = runtime.snapshot()
  const unlisten = runtime.subscribe(() => {
    const next = runtime.snapshot()
    if (next.status === last.status && next.settings === last.settings) return
    last = next
    if (next.status === 'streaming' && next.settings.enabled) entrance.start()
    else entrance.stop()
  })
  const release = runtime.dispose
  runtime.dispose = () => {
    unlisten()
    entrance.dispose()
    release()
  }
  return runtime
}
