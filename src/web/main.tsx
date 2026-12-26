import React, { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { createRuntime, type Runtime } from '../runtime'
import { preferenceKey } from '../settings'
import { layoutKey, type Preferences } from '../placement'
import { Background } from '../hud/Background'
import { Panels, type Props } from '../Panel'
import { SettingsPage } from '../SettingsPage'
import { pageAdapter } from './adapter'
import controls from '../controls.css'
import overlay from './overlay.css'

interface Local {
  get(keys: string[]): Promise<Record<string, string>>
  set(items: Record<string, string>): Promise<void>
  remove(key: string): Promise<void>
}
declare const chrome: { storage: { local: Local } }
type Controller = { toggle(): void }
const isolated = globalThis as typeof globalThis & { __jvOverlay?: Controller }

// Only the extension's own allowlisted, non-sensitive preferences. No site localStorage, URL or transcript.
async function preferences(): Promise<Preferences> {
  const store = chrome.storage.local
  const keys = [preferenceKey, layoutKey]
  const memory: Record<string, string> = await store.get(keys).catch(() => ({}))
  return {
    getItem: (key) => memory[key] ?? null,
    setItem: (key, value) => {
      if (!keys.includes(key)) return
      memory[key] = value
      void store.set({ [key]: value }).catch(() => {})
    },
    removeItem: (key) => {
      if (!keys.includes(key)) return
      delete memory[key]
      void store.remove(key).catch(() => {})
    },
  }
}

function lightPage() {
  for (const node of [document.body, document.documentElement]) {
    const color = getComputedStyle(node).backgroundColor
    const channels = color.match(/[\d.]+/g)?.map(Number)
    if (channels && channels.length >= 3 && (channels[3] ?? 1) > 0.5)
      return 0.213 * channels[0] + 0.715 * channels[1] + 0.072 * channels[2] > 140
  }
  return !matchMedia('(prefers-color-scheme: dark)').matches
}
function Options(props: Props & { remove(): void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const node = dialog.current!
    const scope = node.getRootNode() as ShadowRoot
    const previous = scope.activeElement ?? document.activeElement
    node.showModal()
    node.querySelector<HTMLElement>('.jv-bar button:last-of-type')?.focus()
    return () => {
      node.close()
      // Safety layout briefly keeps the launcher inert while the dialog closes.
      // Restore focus only after relayout and only if the user has not moved on.
      if (previous instanceof HTMLElement) {
        const restoreFocus = (retry: boolean) => {
          if (
            !previous.isConnected ||
            scope.activeElement ||
            (document.activeElement && document.activeElement !== document.body)
          )
            return
          if (previous.closest('[inert]')) {
            if (retry) requestAnimationFrame(() => restoreFocus(false))
            return
          }
          previous.focus({ preventScroll: true })
        }
        requestAnimationFrame(() => restoreFocus(true))
      }
    }
  }, [])
  const close = () => {
    props.runtime.stop()
    props.runtime.toggleQuick()
  }
  return (
    <dialog
      ref={dialog}
      className="jv jv-options"
      data-jv-os={props.runtime.device}
      aria-label="网页全息设置"
      onCancel={close}
    >
      <div className="jv-bar">
        <span>HUD　/　WEB</span>
        <button type="button" onClick={() => queueMicrotask(props.remove)}>
          移除本页叠加
        </button>
        <button type="button" onClick={close}>
          完成
        </button>
      </div>
      <SettingsPage {...props} />
    </dialog>
  )
}
function App({ runtime: r, remove }: { runtime: Runtime; remove: () => void }) {
  const state = useSyncExternalStore(r.subscribe, r.snapshot)
  const s = state.settings
  const [light, setLight] = useState(lightPage)
  useLayoutEffect(() => {
    const change = () => setLight(lightPage())
    const observer = new MutationObserver(change)
    for (const node of [document.documentElement, document.body])
      observer.observe(node, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-color-mode'],
      })
    const scheme = matchMedia('(prefers-color-scheme: dark)')
    scheme.addEventListener('change', change)
    return () => {
      scheme.removeEventListener('change', change)
      observer.disconnect()
    }
  }, [])
  return (
    <div
      className="jv-shell"
      data-jv-os={r.device}
      data-light={light || undefined}
      data-fx={s.effects || undefined}
      data-hover={(s.effects && s.hover) || undefined}
      style={
        {
          '--jv-opacity': s.opacity,
          '--jv-glow': s.glow && s.effects ? s.intensity : 0,
          '--jv-speed': s.speed * s.interactionSpeed,
        } as React.CSSProperties
      }
    >
      <style>{controls + overlay}</style>
      <Background
        settings={s}
        scan={state.scan}
        streaming={state.status === 'streaming'}
        overlay
        light={light}
        onFailure={r.fallback}
        onDegrade={r.degrade}
      />
      {s.enabled && (s.panel || s.diagnostics || s.journal) && <Panels runtime={r} state={state} />}
      {state.quick && <Options runtime={r} state={state} remove={remove} />}
    </div>
  )
}
async function inject() {
  if (isolated.__jvOverlay) return isolated.__jvOverlay.toggle()
  if (!document.body || !/^https?:$/.test(location.protocol)) return
  let disposed = false
  const controller = {
    toggle: () => {
      disposed = true
      delete isolated.__jvOverlay
    },
  }
  isolated.__jvOverlay = controller
  const storage = await preferences()
  if (disposed) return
  const anchor = document.createElement('div')
  anchor.setAttribute('data-jarvis-overlay', '')
  const scope = anchor.attachShadow({ mode: 'closed' })
  document.documentElement.appendChild(anchor)
  let runtime: Runtime | undefined
  let root: ReturnType<typeof createRoot> | undefined
  const observer = new MutationObserver(() => {
    if (!anchor.isConnected) remove()
  })
  function remove() {
    if (disposed) return
    disposed = true
    delete isolated.__jvOverlay
    observer.disconnect()
    window.removeEventListener('pagehide', remove)
    runtime?.dispose()
    try {
      root?.unmount()
    } finally {
      anchor.remove()
    }
  }
  try {
    runtime = createRuntime({
      web: true,
      scope,
      storage,
      layer: { update() {}, dispose() {} },
      ...pageAdapter(),
    })
    root = createRoot(scope, { onUncaughtError: () => queueMicrotask(remove) })
    observer.observe(document.documentElement, { childList: true })
    window.addEventListener('pagehide', remove)
    controller.toggle = () => {
      if (!runtime?.snapshot().quick && !scope.querySelector('[data-jv-panel=console]:not([inert])'))
        runtime?.toggleQuick()
      else remove()
    }
    const s = runtime.snapshot().settings
    if (!s.enabled || !s.panel) runtime.toggleQuick()
    root.render(<App runtime={runtime} remove={remove} />)
  } catch {
    remove()
  }
}
void inject().catch(() => {
  delete isolated.__jvOverlay
})
