import { createSession, type SessionContext, type SessionStatus } from './session'
import { VoiceController, idleVoice, type VoiceOptions, type VoiceState } from './voice'
import { defaults, encode, permissionsOff, preferenceKey, restore, shortcut, type Settings } from './settings'
import { modalVisible } from './layout'
import { saveLayout } from './placement'
import { themeLayer, type Theme } from './theme'

export interface Services extends SessionContext {
  theme: Theme
  get(key: 'pluginNavigation'): { openBundle(name: string): void } | undefined
  get(key: 'settingsNavigation'): { open(options: { section: string }): void } | undefined
  get(key: 'conversation'): { blocks: { storeFor(id: string): { getSnapshot(): unknown } } } | undefined
  // Optional, user-provided service. This interface belongs to the skin, not to DSH.
  get(key: 'jarvisLocalVoice'): { synthesize: NonNullable<VoiceOptions['bridge']> } | undefined
}
interface Snapshot {
  settings: Settings
  voice: VoiceState
  status: SessionStatus
  scan: number
  quick: boolean
  layoutRevision: number
  failure: string
}
export function createRuntime(ctx: Services) {
  let s: Settings
  try {
    s = restore(localStorage.getItem(preferenceKey))
  } catch {
    s = { ...defaults }
  }
  let state: Snapshot = {
    settings: s,
    voice: idleVoice,
    status: 'offline',
    scan: 0,
    quick: false,
    layoutRevision: 0,
    failure: '',
  }
  let disposed = false
  const listeners = new Set<() => void>()
  function publish(delta: Partial<Snapshot>) {
    if (disposed) return
    state = { ...state, ...delta }
    for (const f of listeners) f()
  }
  function scan() {
    if (s.enabled && s.hud && s.effects && s.motion && !document.hidden && document.hasFocus()) {
      publish({ scan: state.scan + 1 })
      if (s.sound) voice.scanTone()
    }
  }
  const layer = themeLayer(ctx.theme)
  const voice: VoiceController = new VoiceController({
    settings: () => s,
    patch,
    scan,
    // DSH may connect to an online model. Only after consent for this text or for auto-send.
    send: (text) => s.enabled && s.voice && !s.collapsed && s.panel && session.send(text),
    fallback,
    update: (v) => publish({ voice: v }),
    bridge: async (text, options) => {
      // A separate user-selected provider receives this text. Its networking is outside our control.
      const local = ctx.get('jarvisLocalVoice')
      if (!local) throw Error('Local voice bridge unavailable')
      return local.synthesize(text, options)
    },
  })
  const session = createSession(ctx, {
    status: (status) => publish({ status }),
    scan: () => {
      if (s.replyScan) scan()
    },
    canRead: () =>
      s.enabled &&
      s.voice &&
      s.panel &&
      !s.collapsed &&
      s.autoRead &&
      !document.hidden &&
      document.hasFocus() &&
      !modalVisible() &&
      !!document.querySelector('[data-jv-panel=console]:not([inert])'),
    read: (text) => voice.reply(text),
    onSwitch: voice.stop,
    blocked: (id) => ctx.get('conversation')?.blocks.storeFor(id).getSnapshot() !== undefined,
  })
  function fallback(message: string) {
    if (disposed || !s.enabled) return
    // Keep only the native settings entry so the user can choose how to retry.
    s = { ...s, ...permissionsOff, enabled: false, tts: 'system' }
    clearPulses()
    voice.sync()
    layer.dispose()
    try {
      localStorage.setItem(preferenceKey, encode(s))
    } catch {
      /* blocked storage */
    }
    publish({ settings: s, quick: false, failure: message })
  }
  function resetLayout() {
    saveLayout({})
    publish({ layoutRevision: state.layoutRevision + 1 })
  }
  function patch(delta: Partial<Settings>) {
    if (disposed) return
    if (delta.language !== undefined || delta.cloudTts !== undefined || delta.tts !== undefined)
      s = { ...s, systemVoice: '' }
    s = { ...s, ...delta }
    if (!s.voice || !s.enabled) s = { ...s, ...permissionsOff, tts: 'system' }
    if (s.voice && !s.panel) {
      if (delta.panel === false) Object.assign(s, permissionsOff, { tts: 'system' })
      else s.panel = true
    }
    if (!s.panel || s.collapsed) voice.stop()
    if (s.tts === 'bridge') s.cloudTts = false
    if (!s.enabled || !s.effects || !s.hud || !s.motion || !s.click) clearPulses()
    voice.sync()
    try {
      layer.update(s)
    } catch {
      fallback('主题接口异常，已恢复原生界面。')
      return
    }
    try {
      localStorage.setItem(preferenceKey, encode(s))
    } catch {
      /* memory only */
    }
    publish({
      settings: s,
      failure: s.enabled ? '' : state.failure,
      quick: state.quick && s.enabled && s.panel && !s.collapsed,
    })
  }
  function start(wake = false) {
    if (
      !s.enabled ||
      !s.voice ||
      modalVisible() ||
      !document.querySelector('[data-jv-panel=console]:not([inert])')
    )
      return
    if (s.collapsed || !s.panel) patch({ panel: true, collapsed: false })
    void voice.start(wake)
  }
  function onKey(e: KeyboardEvent) {
    if (!s.enabled || e.defaultPrevented || e.isComposing || e.repeat || !e.isTrusted) return
    if (
      e.target instanceof Element &&
      e.target.closest(
        'input,textarea,select,[contenteditable=true],[role=textbox],[role=dialog],[data-jv-capture]',
      )
    )
      return
    const key = shortcut(e)
    if (!key || (key !== s.hudKey && key !== s.speakKey) || modalVisible()) return
    if (key === s.hudKey) {
      e.preventDefault()
      patch({ hud: !s.hud })
    }
    if (key === s.speakKey && s.voice) {
      e.preventDefault()
      if (['idle', 'error'].includes(state.voice.phase)) start()
      else voice.stop()
    }
  }
  const pulses = new Set<HTMLElement>()
  function pulse(e: PointerEvent) {
    if (
      !s.enabled ||
      document.hidden ||
      !document.hasFocus() ||
      !s.hud ||
      !s.effects ||
      !s.motion ||
      !s.click ||
      !e.isPrimary ||
      e.button !== 0 ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      pulses.size >= 5
    )
      return
    const ring = document.createElement('div')
    ring.setAttribute('aria-hidden', 'true')
    ring.style.cssText =
      'pointer-events:none;position:fixed;z-index:30;box-sizing:border-box;width:54px;height:54px;border:1px solid #5beaff;border-radius:50%;left:' +
      (e.clientX - 27) +
      'px;top:' +
      (e.clientY - 27) +
      'px'
    document.body.append(ring)
    pulses.add(ring)
    const a = ring.animate(
      [
        { opacity: 0.86, transform: 'scale(.1)' },
        { opacity: 0, transform: 'scale(1.5)' },
      ],
      { duration: 490 / (s.speed * s.interactionSpeed), easing: 'ease-out' },
    )
    a.oncancel = a.onfinish = () => {
      ring.remove()
      pulses.delete(ring)
    }
  }
  function clearPulses() {
    for (const p of pulses) {
      p.getAnimations().forEach((a) => a.cancel())
      p.remove()
    }
    pulses.clear()
  }
  function dispose() {
    if (disposed) return
    disposed = true
    window.removeEventListener('blur', clearPulses)
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('pointerdown', pulse)
    clearPulses()
    listeners.clear()
    voice.dispose()
    session.dispose()
    layer.dispose()
  }
  try {
    layer.update(s)
    window.addEventListener('blur', clearPulses)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', pulse, { passive: true })
  } catch (e) {
    dispose()
    throw e
  }
  return {
    snapshot: () => state,
    subscribe(f: () => void) {
      listeners.add(f)
      return () => {
        listeners.delete(f)
      }
    },
    patch,
    fallback,
    resetLayout,
    voice,
    session,
    start,
    scan,
    dispose,
    toggleQuick() {
      const navigation = ctx.get('settingsNavigation')
      if (navigation) {
        navigation.open({ section: 'jarvis-hud' })
        return
      }
      publish({ quick: !state.quick })
    },
    hasBridge: () => !!ctx.get('jarvisLocalVoice'),
    openNative() {
      const nav = ctx.get('pluginNavigation')
      if (!nav) return false
      nav.openBundle('@deepseek-ai/dsh-experimental-voice-input-bundle')
      return true
    },
    reset() {
      voice.stop()
      resetLayout()
      patch({ ...defaults })
      try {
        localStorage.removeItem(preferenceKey)
      } catch {
        /* storage unavailable */
      }
    },
  }
}
export type Runtime = ReturnType<typeof createRuntime>
