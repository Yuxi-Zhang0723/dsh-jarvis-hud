import { localVoice, pairHint, type PairStatus } from './localVoice'
import { captureFrame, saveCapture } from './snapshot'
import { type SessionStatus } from './session'
import { VoiceController, idleVoice, type VoiceAction, type VoiceState } from './voice'
import { encode, permissionsOff, preferenceKey, restore, shortcut, keyNames, type Settings } from './settings'
import { composing, detectDesktop, editablePath, hostClaims, activeProfile, problem } from './keyboard'
import { modalVisible } from './layout'
import { saveLayout } from './placement'
import type { Platform } from './platform'

import { record, type JournalEntry, type EventName } from './journal'

interface Pending {
  kind: 'sendDraft' | 'clear' | 'model' | 'screenshot'
  target: string
}
interface Snapshot {
  service?: PairStatus
  pairing?: boolean
  pairMessage?: string
  audioLog?: readonly JournalEntry[]
  settings: Settings
  voice: VoiceState
  status: SessionStatus
  scan: number
  quick: boolean
  layoutRevision: number
  pending?: Pending
  notice?: string
  clipCount: number
  alert: string
  journal: readonly JournalEntry[]
  failure: string
}
export function createRuntime(platform: Platform) {
  const { web, scope, storage, layer } = platform
  // DSH reports the local keyboard platform. A remote WebUI server's OS is irrelevant.
  const hostKeys = () => {
    try {
      return platform.shortcuts?.()
    } catch {
      return undefined
    }
  }
  const device = detectDesktop(
    hostKeys()?.platform || (!web ? document.documentElement.dataset.platform : undefined),
  )
  const windowsDesktop = () => !web && device === 'windows' && platform.windowsDesktop?.() === true
  const claimed = (key: string) => hostClaims(hostKeys(), key)
  let s: Settings
  try {
    s = restore(storage.getItem(preferenceKey), device)
  } catch {
    s = restore(null, device)
  }
  let state: Snapshot = {
    settings: s,
    voice: idleVoice,
    status: 'offline',
    scan: 0,
    quick: false,
    layoutRevision: 0,
    clipCount: 0,
    alert: '',
    journal: [],
    failure: '',
  }
  let alertSource: 'microphone' | 'graphics' | undefined
  let disposed = false
  // Voice names may reveal installed software. Keep both language selections in memory only.
  let clips = new Map<string, Blob>()
  const timbres = new Map<Settings['language'], string>()
  const listeners = new Set<() => void>()
  function publish(delta: Partial<Snapshot>) {
    if (disposed) return
    state = { ...state, ...delta }
    for (const f of listeners) f()
  }
  const local = localVoice((kind, mode) => {
    if (disposed || !s.enabled || !s.voice || !s.panel || document.hidden || !document.hasFocus())
      return false
    if (kind === 'tts') return s.tts === mode && !s.muted
    return mode === 'offline' ? s.offlineAsr || (s.remoteAsr && !!state.service?.asr) : s.remoteAsr
  }, windowsDesktop)
  let pairId = 0
  function forgetService() {
    ++pairId
    local.disconnect()
    publish({ service: undefined, pairing: false, pairMessage: '' })
  }
  function disconnect() {
    forgetService()
    patch({
      offlineAsr: false,
      remoteAsr: false,
      ...(s.tts === 'offline' || s.tts === 'remote' ? { tts: 'system' as const } : {}),
    })
  }
  function nativeDefaults(features: NonNullable<PairStatus['native']>, language: Settings['language']) {
    return {
      offlineAsr: features.asr.includes(language),
      remoteAsr: false,
      cloudAsr: false,
      cloudTts: false,
      tts: features.tts.includes(language) ? ('offline' as const) : ('system' as const),
    }
  }
  function windowsHint(features: NonNullable<PairStatus['native']>, language: Settings['language']) {
    const { offlineAsr, tts } = nativeDefaults(features, language)
    if (offlineAsr && tts === 'offline') return 'Windows 本机语音已就绪'
    const missing = !offlineAsr && tts === 'system' ? '识别和朗读' : offlineAsr ? '朗读' : '识别'
    return (
      'Windows 缺少' +
      (language === 'zh-CN' ? '中文' : '英文') +
      missing +
      '组件。请切换语言，或在 Windows 语言选项中添加语音组件后重新检测。'
    )
  }
  // Explicit foreground opt-in. Never probe the microphone, discover ports,
  // request downloads or silently fall back to a remote provider.
  async function checkWindows() {
    if (
      !windowsDesktop() ||
      !s.enabled ||
      !s.voice ||
      disposed ||
      !document.hasFocus() ||
      document.hidden ||
      state.pairing
    )
      return
    stop()
    disconnect()
    const id = pairId
    publish({ pairing: true, pairMessage: '正在检测 Windows 离线语音…' })
    try {
      const service = await local.windows()
      if (id !== pairId || disposed || !s.voice) return
      if (!service.native) throw new Error('Unsupported voice provider')
      if (document.hidden || !document.hasFocus()) {
        forgetService()
        return
      }
      publish({ service, pairing: false })
      patch(nativeDefaults(service.native, s.language))
      event('native')
    } catch {
      if (id !== pairId || disposed) return
      publish({
        pairing: false,
        pairMessage:
          'Windows 语音检测失败。请从托盘完全退出并重启 DSH，再检查系统语音组件和 PowerShell 权限。',
      })
      event('fault')
    }
  }
  async function pair(token: string) {
    if (!s.enabled || !s.voice || disposed || !document.hasFocus() || document.hidden) return
    disconnect()
    const id = pairId
    publish({ pairing: true, pairMessage: '正在核对本机服务…' })
    try {
      const service = await local.pair(token)
      if (id !== pairId || !s.voice || disposed) return
      publish({ service, pairing: false, pairMessage: '配对成功。状态仅表示已配置，请分别试听和听写。' })
      // Pairing explicitly authorizes available local engines only.
      patch({
        offlineAsr: !!service.asr,
        cloudAsr: false,
        cloudTts: false,
        tts: service.tts ? 'offline' : 'system',
      })
      event('paired')
    } catch (e) {
      if (!disposed && id === pairId) {
        publish({ pairing: false, pairMessage: pairHint(e) })
        event('fault')
      }
    }
  }
  let screenshot: AbortController | undefined
  function cancelCapture() {
    screenshot?.abort()
    screenshot = undefined
  }
  function event(kind: EventName) {
    if (!disposed && s.enabled && s.voice)
      publish({ audioLog: record(state.audioLog ?? [], kind).slice(0, 8) })
    if (!disposed && s.enabled && s.journal) publish({ journal: record(state.journal, kind) })
  }
  function clearJournal() {
    publish({ journal: [] })
  }
  function degrade(message: string) {
    if (disposed || !s.enabled) return
    alertSource = 'graphics'
    publish({ alert: message })
    event('flat')
  }
  function micDenied() {
    if (disposed || !s.enabled) return
    patch({ voice: false })
    alertSource = 'microphone'
    publish({ alert: '麦克风未获授权。已关闭语音，界面与键盘仍可使用。' })
    event('fault')
  }
  let lockTimer: ReturnType<typeof setTimeout> | undefined
  function scan() {
    if (s.enabled && s.hud && s.effects && s.motion && !document.hidden && document.hasFocus()) {
      event('scan')
      publish({ scan: state.scan + 1 })
      if (s.sound) voice.scanTone()
      clearTimeout(lockTimer)
      if (s.targeting)
        lockTimer = setTimeout(
          () => {
            if (
              disposed ||
              !s.enabled ||
              !s.hud ||
              !s.effects ||
              !s.motion ||
              !s.targeting ||
              document.hidden ||
              !document.hasFocus()
            )
              return
            event('lock')
            if (s.sound) voice.lockTone()
          },
          380 / (s.speed * s.interactionSpeed),
        )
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
    fallback: micDenied,
    voiceFor: (lang) => timbres.get(lang),
    localClip: (text) => (s.enabled && s.voice && s.localReply && !s.muted ? clips.get(text) : undefined),
    event,
    update: (v) => publish({ voice: v }),
    pairedLocalAsr: () => !!state.service?.asr,
    offlineRecognize: local.recognize('offline'),
    remoteRecognize: local.recognize('remote'),
    offlineSpeak: local.speak('offline'),
    remoteSpeak: local.speak('remote'),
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
        !s.muted &&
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
        publish({ pending: undefined, notice: '', journal: [], audioLog: undefined })
      },
    },
    () => s,
    () => patch({ ...permissionsOff, pageAccess: false }),
  )

  function command(kind: VoiceAction) {
    if (
      kind === 'screenshot' &&
      s.enabled &&
      s.voice &&
      !modalVisible() &&
      document.hasFocus() &&
      !document.hidden
    ) {
      publish({ pending: { kind, target: location.href }, notice: '' })
      return
    }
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
    if (kind === 'sendDraft' || kind === 'clear' || kind === 'model')
      publish({ pending: { kind, target }, notice: '' })
    else publish({ notice: platform.action(kind, target) ? '' : '未找到可滚动的对话区。' })
  }
  function resolveCommand(item: Pending, yes: boolean) {
    if (item !== state.pending) return
    publish({ pending: undefined })
    if (!yes) return
    if (item.kind === 'screenshot') {
      if (
        disposed ||
        !s.enabled ||
        !s.voice ||
        item.target !== location.href ||
        document.hidden ||
        !document.hasFocus()
      )
        return
      cancelCapture()
      const task = (screenshot = new AbortController())
      const valid = () =>
        !disposed && !task.signal.aborted && s.enabled && s.voice && item.target === location.href
      // Preserve transient user activation for the system picker.
      void captureFrame(task.signal)
        .then((blob) => {
          if (!valid()) return
          saveCapture(blob)
          publish({ notice: '已请求在本机保存一帧。' })
        })
        .catch(() => {
          if (valid())
            publish({
              notice:
                '未截图。可用 ' +
                (device === 'mac' ? '⇧⌘4' : device === 'windows' ? 'Win + Shift + S' : '系统截图工具') +
                '。',
            })
        })
      return
    }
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
  let ime = false,
    deadKey = false,
    altRight = false
  function beganComposition() {
    ime = true
  }
  function endedComposition() {
    ime = false
  }
  function keyUp(e: KeyboardEvent) {
    if (e.code === 'AltRight') altRight = false
  }
  function lostFocus() {
    if (state.pairing) forgetService()
    clearTimeout(lockTimer)
    ime = deadKey = altRight = false
    clearPulses()
    stop()
  }
  function fallback(message: string) {
    if (disposed || !s.enabled) return
    // Keep only the native settings entry so the user can choose how to retry.
    s = { ...s, ...permissionsOff, enabled: false, pageAccess: false, tts: 'system' }
    forgetService()
    cancelCapture()
    timbres.clear()
    clips.clear()
    clearPulses()
    voice.sync()
    session.syncAccess(true)
    layer.dispose()
    try {
      storage.setItem(preferenceKey, encode(s, device))
    } catch {
      /* blocked storage */
    }
    publish({
      settings: s,
      quick: web,
      pending: undefined,
      audioLog: undefined,
      failure: message,
      clipCount: 0,
      alert: '',
      journal: [],
    })
  }
  function resetLayout() {
    saveLayout({}, storage)
    publish({ layoutRevision: state.layoutRevision + 1 })
  }
  function patch(delta: Partial<Settings>) {
    if (disposed) return
    const before = s
    s = { ...s, ...delta }
    const native = state.service?.native
    if (native && s.language !== before.language) Object.assign(s, nativeDefaults(native, s.language))
    if (delta.cloudAsr) {
      s.offlineAsr = false
      s.remoteAsr = false
    }
    if (delta.offlineAsr) {
      s.cloudAsr = false
      s.remoteAsr = false
    }
    if (delta.remoteAsr) {
      s.cloudAsr = false
      s.offlineAsr = false
    }
    // Neither imported preferences nor a lost pairing can enable a service.
    if (!state.service?.asr || (native && !native.asr.includes(s.language))) s.offlineAsr = false
    if (!state.service?.remoteAsr) s.remoteAsr = false
    if (
      (s.tts === 'remote' && !state.service?.remoteTts) ||
      (s.tts === 'offline' && (!state.service?.tts || (native && !native.tts.includes(s.language))))
    )
      s.tts = 'system'
    if (s.tts !== 'system') s.cloudTts = false
    if (delta.cloudTts !== undefined || delta.tts !== undefined) {
      timbres.clear()
      s.systemVoice = ''
    } else if (delta.language && delta.language !== before.language) {
      timbres.set(before.language, before.systemVoice)
      s.systemVoice = timbres.get(s.language) ?? ''
    }
    if (!s.enabled) s.pageAccess = false
    if (web) {
      s.autoSend = false
      if (!s.pageAccess) s.autoRead = false
      if (before.pageAccess && !s.pageAccess) Object.assign(s, permissionsOff)
    }
    if (!s.autoRead) s.streamRead = false
    if (!s.bargeIn) s.listenAfterBreak = false
    if (!s.voice || !s.enabled) s = { ...s, ...permissionsOff, tts: 'system' }
    if (delta.voice === true) s.collapsed = false
    if (delta.collapsed || !s.enabled || !s.panel) cancelCapture()
    if (s.voice && !s.panel) {
      if (delta.panel === false) Object.assign(s, permissionsOff, { tts: 'system' })
      else s.panel = true
    }
    if (!s.voice) {
      if (state.service || state.pairing || state.pairMessage) forgetService()
      cancelCapture()
      timbres.clear()
    }
    if (!s.localReply) clips.clear()
    if (
      !s.panel ||
      s.collapsed ||
      !s.voice ||
      (before.autoRead && !s.autoRead) ||
      (before.streamRead && !s.streamRead)
    )
      voice.stop()
    session.syncAccess()

    if (!s.enabled || !s.effects || !s.hud || !s.motion || !s.click) clearPulses()
    voice.sync()
    try {
      layer.update(s)
    } catch {
      fallback('主题接口异常，已恢复原生界面。')
      return
    }
    try {
      storage.setItem(preferenceKey, encode(s, device))
    } catch {
      /* memory only */
    }
    publish({
      settings: s,
      pairMessage: s.voice && native ? windowsHint(native, s.language) : state.pairMessage,
      audioLog: s.voice ? state.audioLog : undefined,
      clipCount: clips.size,
      failure: s.enabled ? '' : state.failure,
      alert:
        !s.enabled ||
        (delta.voice === true && alertSource === 'microphone') ||
        (delta.reactor === false && alertSource === 'graphics')
          ? ''
          : state.alert,
      journal: !s.enabled || !s.journal ? [] : state.journal,
      pending: s.enabled && s.panel && !s.collapsed && s.voice ? state.pending : undefined,
      notice: s.voice ? state.notice : '',
      quick: state.quick && (web || (s.enabled && s.panel && !s.collapsed)),
    })
    if (!before.voice && s.voice && windowsDesktop()) void checkWindows()
    if (before.muted !== s.muted) event(s.muted ? 'mute' : 'unmute')
  }
  function start(wake = false) {
    if (
      state.pairing ||
      !s.enabled ||
      !s.voice ||
      modalVisible() ||
      (web && state.quick) ||
      !scope.querySelector('[data-jv-panel=console]:not([inert])')
    )
      return
    if (s.collapsed || !s.panel) patch({ panel: true, collapsed: false })
    stop()
    event('mic')
    void voice.start(wake)
  }
  function onKey(e: KeyboardEvent) {
    if (!s.enabled || !e.isTrusted || document.hidden || !document.hasFocus()) return
    if (e.code === 'AltRight') altRight = true
    const wasDead = deadKey
    deadKey = e.key === 'Dead'
    if (
      e.defaultPrevented ||
      e.repeat ||
      ime ||
      wasDead ||
      composing(e) ||
      (device === 'windows' && altRight)
    )
      return
    const key = shortcut(e)
    if (
      !key ||
      !keyNames.some((k) => s[k] === key) ||
      editablePath(e.composedPath()) ||
      state.quick ||
      state.pending ||
      scope.querySelector('dialog.jv-notice[open]') ||
      modalVisible() ||
      problem(key, activeProfile(s.keyProfile, device), claimed)
    )
      return
    if (key === s.optionsKey) {
      e.preventDefault()
      toggleQuick()
      return
    }
    if (key === s.muteKey) {
      e.preventDefault()
      patch({ muted: !s.muted })
      return
    }
    if (key === s.wakeKey && s.voice) {
      e.preventDefault()
      if (state.voice.phase === 'wake') stop()
      else start(true)
      return
    }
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
      matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches ||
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
  function boot(e: PointerEvent) {
    if (!e.isTrusted || !s.enabled || document.hidden || !document.hasFocus()) return
    window.removeEventListener('pointerdown', boot)
    if (s.bootSequence && s.bootSound && s.effects && s.hud) voice.bootTone()
  }
  function dispose() {
    if (disposed) return
    clearTimeout(lockTimer)
    disposed = true
    cancelCapture()
    forgetService()
    window.removeEventListener('pointerdown', boot)
    window.removeEventListener('blur', lostFocus)
    document.removeEventListener('visibilitychange', hidden)
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('keyup', keyUp, true)
    window.removeEventListener('compositionstart', beganComposition, true)
    window.removeEventListener('compositionend', endedComposition, true)
    window.removeEventListener('pagehide', lostFocus)
    window.removeEventListener('pointerdown', pulse)
    clearPulses()
    listeners.clear()
    timbres.clear()
    clips.clear()
    state = {
      ...state,
      clipCount: 0,
      journal: [],
      pending: undefined,
      service: undefined,
      audioLog: undefined,
      voice: idleVoice,
      settings: { ...s, ...permissionsOff, pageAccess: false },
    }
    voice.dispose()
    session.dispose()
    layer.dispose()
  }
  try {
    layer.update(s)
    window.addEventListener('pointerdown', boot, { passive: true })
    window.addEventListener('blur', lostFocus)
    document.addEventListener('visibilitychange', hidden)
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', keyUp, true)
    window.addEventListener('compositionstart', beganComposition, true)
    window.addEventListener('compositionend', endedComposition, true)
    window.addEventListener('pagehide', lostFocus)
    window.addEventListener('pointerdown', pulse, { passive: true })
  } catch (e) {
    dispose()
    throw e
  }
  function toggleQuick() {
    stop()
    if (platform.openSettings?.()) return
    if (!web && (!s.panel || s.collapsed)) patch({ panel: true, collapsed: false })
    publish({ quick: !state.quick })
  }
  return {
    device,
    windowsDesktop,
    checkWindows,
    claimed,
    snapshot: () => state,
    subscribe(f: () => void) {
      listeners.add(f)
      return () => {
        listeners.delete(f)
      }
    },
    patch,
    fallback,
    loadClips(next: Map<string, Blob>) {
      if (disposed || !s.enabled || !s.voice || !s.localReply) return
      stop()
      clips.clear()
      clips = next
      publish({ clipCount: clips.size })
    },
    clearJournal,
    pair,
    disconnect,
    testMic() {
      event('meter')
      void voice.testMic()
    },
    clearAudioLog: () => publish({ audioLog: [] }),
    degrade,
    dismiss: () => publish({ alert: '' }),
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
    toggleQuick,
    hasBridge: () => !!platform.hasBridge?.(),
    openNative: () => !!platform.openNative?.(),
    reset() {
      publish({ alert: '', journal: [] })
      voice.stop()
      resetLayout()
      patch(restore(null, device))
      try {
        storage.removeItem(preferenceKey)
      } catch {
        /* storage unavailable */
      }
    },
  }
}
export type Runtime = ReturnType<typeof createRuntime>
