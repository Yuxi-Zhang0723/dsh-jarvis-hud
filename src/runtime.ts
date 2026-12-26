import { type SessionStatus } from './session'
import { VoiceController, idleVoice, type VoiceAction, type VoiceState } from './voice'
import { defaults, encode, permissionsOff, preferenceKey, restore, shortcut, type Settings } from './settings'
import { modalVisible } from './layout'
import { saveLayout } from './placement'
import type { Platform } from './platform'

interface Pending {
  kind: 'sendDraft' | 'clear'
  target: string
}
interface Snapshot {
  settings: Settings
  voice: VoiceState
  status: SessionStatus
  scan: number
  quick: boolean
  layoutRevision: number
  pending?: Pending
  notice?: string
  failure: string
}
export function createRuntime(platform: Platform) {
  const { web, scope, storage, layer } = platform
  let s: Settings
  try {
    s = restore(storage.getItem(preferenceKey))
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

  const voice: VoiceController = new VoiceController({
    web,
    command,
    interrupted: () => session.syncAccess(true),
    settings: () => s,
    patch,
    scan,
    // Network boundary. DSH may reach a model. A web page can see a draft even before it is sent.
    send: (text) =>
      s.enabled && s.voice && !s.collapsed && s.panel && (!web || s.pageAccess) && session.send(text),
    fallback,
    update: (v) => publish({ voice: v }),
    bridge: platform.bridge,
  })
  const session = platform.connect(
    {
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
        !(web && state.quick) &&
        !!scope.querySelector('[data-jv-panel=console]:not([inert])'),
      canStream: () => s.streamRead,
      beginStream: () => voice.beginStream(),
      stream: (delta) => voice.stream(delta),
      finish: (text) => voice.finish(text),
      cancelStream: () => voice.cancelStream(),
      read: (text) => voice.reply(text),
      onSwitch: () => {
        voice.stop()
        publish({ pending: undefined, notice: '' })
      },
    },
    () => s,
    () => patch({ ...permissionsOff, pageAccess: false }),
  )

  function command(kind: VoiceAction) {
    const target = session.activeId()
    if (
      !target ||
      !s.voice ||
      !s.enabled ||
      (web && !s.pageAccess) ||
      !document.hasFocus() ||
      modalVisible()
    ) {
      publish({ notice: web ? '请先允许当前页面适配，并关闭弹窗。' : '当前会话不可操作。' })
      return
    }
    if (kind === 'sendDraft' || kind === 'clear') publish({ pending: { kind, target }, notice: '' })
    else publish({ notice: platform.action(kind, target) ? '' : '未找到可滚动的对话区。' })
  }
  function resolveCommand(item: Pending, yes: boolean) {
    if (item !== state.pending) return
    publish({ pending: undefined })
    if (!yes) return
    // Close our native modal before checking the host. A route switch or revoked permission invalidates the action.
    requestAnimationFrame(() => {
      if (
        disposed ||
        !document.hasFocus() ||
        document.hidden ||
        modalVisible() ||
        !s.enabled ||
        !s.voice ||
        (web && (!s.pageAccess || state.quick)) ||
        session.activeId() !== item.target
      )
        return
      // May invoke the site's own network actions. Never dispatch an unconfirmed Enter or delete history.
      publish({
        notice: platform.action(item.kind, item.target)
          ? '已交给当前页面处理。'
          : '未找到唯一且可用的原生控件，未执行。',
      })
    })
  }
  function stop() {
    voice.stop()
    session.syncAccess(true)
    publish({ pending: undefined, notice: '' })
  }
  function hidden() {
    if (document.hidden) lostFocus()
  }
  function lostFocus() {
    clearPulses()
    stop()
  }
  function fallback(message: string) {
    if (disposed || !s.enabled) return
    // Keep only the native settings entry so the user can choose how to retry.
    s = { ...s, ...permissionsOff, enabled: false, pageAccess: false, tts: 'system' }
    clearPulses()
    voice.sync()
    session.syncAccess(true)
    layer.dispose()
    try {
      storage.setItem(preferenceKey, encode(s))
    } catch {
      /* blocked storage */
    }
    publish({ settings: s, quick: web, pending: undefined, failure: message })
  }
  function resetLayout() {
    saveLayout({}, storage)
    publish({ layoutRevision: state.layoutRevision + 1 })
  }
  function patch(delta: Partial<Settings>) {
    if (disposed) return
    if (delta.language !== undefined || delta.cloudTts !== undefined || delta.tts !== undefined)
      s = { ...s, systemVoice: '' }
    const before = s
    s = { ...s, ...delta }
    if (!s.enabled) s.pageAccess = false
    if (web) {
      s.autoSend = false
      if (!s.pageAccess) s.autoRead = false
      if (before.pageAccess && !s.pageAccess) Object.assign(s, permissionsOff)
    }
    if (!s.autoRead) s.streamRead = false
    if (!s.bargeIn) s.listenAfterBreak = false
    if (!s.voice || !s.enabled) s = { ...s, ...permissionsOff, tts: 'system' }
    if (s.voice && !s.panel) {
      if (delta.panel === false) Object.assign(s, permissionsOff, { tts: 'system' })
      else s.panel = true
    }
    if (
      !s.panel ||
      s.collapsed ||
      !s.voice ||
      (before.autoRead && !s.autoRead) ||
      (before.streamRead && !s.streamRead)
    )
      voice.stop()
    session.syncAccess()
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
      storage.setItem(preferenceKey, encode(s))
    } catch {
      /* memory only */
    }
    publish({
      settings: s,
      failure: s.enabled ? '' : state.failure,
      pending: s.enabled && s.panel && !s.collapsed && s.voice ? state.pending : undefined,
      notice: s.voice ? state.notice : '',
      quick: state.quick && (web || (s.enabled && s.panel && !s.collapsed)),
    })
  }
  function start(wake = false) {
    if (
      !s.enabled ||
      !s.voice ||
      modalVisible() ||
      (web && state.quick) ||
      !scope.querySelector('[data-jv-panel=console]:not([inert])')
    )
      return
    if (s.collapsed || !s.panel) patch({ panel: true, collapsed: false })
    stop()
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
      else stop()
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
    ;(web ? (scope as ShadowRoot) : document.body).append(ring)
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
    window.removeEventListener('blur', lostFocus)
    document.removeEventListener('visibilitychange', hidden)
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
    window.addEventListener('blur', lostFocus)
    document.addEventListener('visibilitychange', hidden)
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
    web,
    scope,
    storage,
    resolveCommand,
    stop,
    toggleQuick() {
      if (platform.openSettings?.()) return
      if (web) stop()
      publish({ quick: !state.quick })
    },
    hasBridge: () => !!platform.hasBridge?.(),
    openNative: () => !!platform.openNative?.(),
    reset() {
      voice.stop()
      resetLayout()
      patch({ ...defaults })
      try {
        storage.removeItem(preferenceKey)
      } catch {
        /* storage unavailable */
      }
    },
  }
}
export type Runtime = ReturnType<typeof createRuntime>
