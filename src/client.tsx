import React, { useLayoutEffect, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import type { Context } from '@deepseek-ai/cordis'
import { Background } from './hud/Background'
import { Panels } from './Panel'
import { SettingsPage } from './SettingsPage'
import { dshRuntime, type Services } from './dsh'
import skin from './skin.css'
import controls from './controls.css'

type SlotName = 'shell.overlay' | 'shell.background' | 'conversation.input.overlay' | 'settings.section'
type Dispose = () => void
interface Slots {
  spec(name: SlotName): { kind: string; scope: string } | undefined
  inject(name: SlotName, setup: () => Dispose | Generator<Dispose>): Dispose
  register<P>(
    options: {
      name: SlotName
      id?: string
      order?: number
      label?: string
      children?: Partial<Record<SlotName, { kind: 'list'; scope: 'root' }>>
    },
    component: React.ComponentType<P>,
  ): Dispose
}
type Client = Pick<Context, 'effect'> & Services & { slots: Slots }
interface ComposerProps {
  sessionId?: string
  useAccess: (key: 'session/prompt') => boolean
}
interface ShellProps {
  renderSlot: (key: 'shell.background', owner: Record<string, never>) => React.ReactNode
}
export const name = 'jarvis-hud'
export const inject = ['slots', 'theme', 'sessions']
class Guard extends React.Component<
  { children: React.ReactNode; failure: (text: string) => void },
  { broken: boolean }
> {
  state = { broken: false }
  static getDerivedStateFromError() {
    return { broken: true }
  }
  componentDidCatch() {
    this.props.failure('界面组件异常，已恢复原生主题。')
  }
  render() {
    return this.state.broken ? null : this.props.children
  }
}
export function apply(ctx: Client) {
  try {
    register(ctx)
  } catch {
    // No exception details: a host error may contain user data.
    console.warn('[J.A.R.V.I.S.] Client initialization stopped. Native controls remain available.')
  }
}
function register(ctx: Client) {
  const runtime = dshRuntime(ctx)
  const disposers: Dispose[] = []
  try {
    ctx.effect(() => runtime.dispose, 'jarvis: visual and voice lifetime')
    const useJarvisState = () => useSyncExternalStore(runtime.subscribe, runtime.snapshot)
    function guarded<P extends object>(Component: React.ComponentType<P>) {
      return function Safe(props: P) {
        const { settings } = useJarvisState()
        return (
          <Guard key={String(settings.enabled)} failure={runtime.fallback}>
            <Component {...props} />
          </Guard>
        )
      }
    }
    function Scene() {
      const { settings, scan, status } = useJarvisState()
      if (!settings.enabled || !settings.hud) return null
      return createPortal(
        <div
          data-jv-back=""
          aria-hidden="true"
          style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}
        >
          <div data-jv-zone="" />
          <Background
            streaming={status === 'streaming'}
            settings={settings}
            scan={scan}
            onFailure={runtime.fallback}
            onDegrade={runtime.degrade}
          />
        </div>,
        document.body,
      )
    }
    function Overlay() {
      const state = useJarvisState()
      const { settings: s } = state
      if (!s.enabled) return null
      const animated = s.effects && s.motion
      return (
        <>
          <style data-jv-theme="">{skin}</style>
          <style>{controls}</style>
          <span
            hidden
            data-jv-core={(s.hud && s.effects && s.reactor) || undefined}
            data-jv-fx={s.effects || undefined}
            data-jv-stream={(animated && s.stream) || undefined}
            data-jv-hover={(animated && s.hover) || undefined}
          />
          {(s.panel || s.diagnostics || s.journal) && <Panels runtime={runtime} state={state} />}
        </>
      )
    }
    function Composer({ sessionId, useAccess }: ComposerProps) {
      const {
        settings: { enabled },
      } = useJarvisState()
      const allowed = useAccess('session/prompt') === true
      useLayoutEffect(
        () => (enabled && sessionId ? runtime.session.bind(sessionId, allowed) : undefined),
        [enabled, sessionId, allowed],
      )
      return null
    }
    function Page() {
      return (
        <>
          <style>{controls}</style>
          <SettingsPage runtime={runtime} state={useJarvisState()} />
        </>
      )
    }
    // Verified DSH builds provide shell.overlay only. A normal list entry can own a child slot.
    // If another owner already publishes the root list, use it; never mutate the SlotRegistry.
    disposers.push(
      ctx.slots.inject('shell.overlay', function* () {
        const bg = ctx.slots.spec('shell.background')
        if (!bg) {
          yield ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'jarvis.backplane',
              order: -100,
              children: { 'shell.background': { kind: 'list', scope: 'root' } },
            },
            guarded(function Backplane({ renderSlot }: ShellProps) {
              return <>{renderSlot('shell.background', {})}</>
            }),
          )
        }
        if (!bg || (bg.kind === 'list' && bg.scope === 'root')) {
          yield ctx.slots.inject('shell.background', () =>
            ctx.slots.register({ name: 'shell.background', id: 'jarvis.reactor' }, guarded(Scene)),
          )
        } else {
          // A custom non-list slot may already have a single owner. Do not displace it.
          yield ctx.slots.register({ name: 'shell.overlay', id: 'jarvis.fallback' }, guarded(Scene))
        }
        yield ctx.slots.register({ name: 'shell.overlay', id: 'jarvis.panel', order: 5 }, guarded(Overlay))
      }),
    )
    disposers.push(
      ctx.slots.inject('conversation.input.overlay', () =>
        ctx.slots.register({ name: 'conversation.input.overlay', id: 'jarvis.session' }, guarded(Composer)),
      ),
    )
    disposers.push(
      ctx.slots.inject('settings.section', () =>
        ctx.slots.register(
          { name: 'settings.section', id: 'jarvis-hud', label: 'J.A.R.V.I.S.', order: 55 },
          guarded(Page),
        ),
      ),
    )
  } catch (error) {
    for (const dispose of disposers.reverse())
      try {
        dispose()
      } catch {
        /* Cordis also tracks disposers */
      }
    runtime.dispose()
    throw error
  }
}
