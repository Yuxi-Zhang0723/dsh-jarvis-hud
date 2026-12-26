import type { Platform } from '../platform'
import { answerText, fill, perform, selectors } from './sites'

/** Treat each URL revision as a new grant scope. No URL or chat content is saved. */
export function pageAdapter(): Pick<Platform, 'action' | 'connect'> {
  const chatGPT = ['chatgpt.com', 'chat.openai.com'].includes(location.hostname)
  const site = selectors(chatGPT)
  let route = location.href,
    revision = 0
  let allowed = false
  let arm = () => {}
  const target = () => (allowed && route === location.href ? String(revision) : undefined)
  return {
    action: (kind, id) => {
      if (!id || target() !== id) return false
      return perform(site, kind, arm)
    },
    connect(hooks, current, revoke) {
      let observer: MutationObserver | undefined
      let user: Element | undefined, reply: HTMLElement | undefined, previous: Element | undefined
      let armedUntil = 0,
        readable = false,
        live = false,
        started = false,
        sawStop = false,
        last = ''
      let timer = 0,
        scheduled = 0,
        routeTimer = 0,
        entrance: Animation | undefined
      function forget(cancel = true) {
        clearTimeout(timer)
        if (cancel && started) hooks.cancelStream?.()
        started = readable = live = sawStop = false
        user = reply = undefined
        armedUntil = 0
        last = ''
        previous = undefined
        entrance?.cancel()
        entrance = undefined
      }
      function reset() {
        if (!routeTimer || route === location.href) return
        route = location.href
        ++revision
        hooks.onSwitch()
        forget()
        if (allowed || current().voice) revoke()
      }
      const latest = (query: string) => {
        const nodes = document.querySelectorAll<HTMLElement>(query)
        return nodes[nodes.length - 1]
      }
      function grant() {
        // Only a real submission gesture or a separately confirmed voice send can arm capture.
        if (!target() || document.hidden || !document.hasFocus()) return
        forget()
        previous = latest(site.user)
        armedUntil = performance.now() + 30000
        readable = hooks.canRead()
        live = readable && hooks.canStream?.() === true
        timer = window.setTimeout(() => {
          forget()
          hooks.status('idle')
        }, 30000)
      }
      arm = grant
      function gesture(event: Event) {
        if (!event.isTrusted || !(event.target instanceof Element)) return
        if (event instanceof KeyboardEvent) {
          if (
            event.isComposing ||
            event.key !== 'Enter' ||
            event.shiftKey ||
            !event.target.closest(site.composer)
          )
            return
        } else if (!event.target.closest(site.send)) return
        grant()
      }
      function sync(cancel = false) {
        const watch = current().voice || current().pageAccess
        if (watch && !routeTimer) {
          route = location.href
          routeTimer = window.setInterval(reset, 500)
        } else if (!watch && routeTimer) {
          clearInterval(routeTimer)
          routeTimer = 0
        }
        const enable = current().enabled && current().pageAccess
        if (enable !== allowed) {
          ++revision
          allowed = enable
          if (enable) {
            route = location.href
            observer = new MutationObserver(schedule)
            observer.observe(document.body, {
              childList: true,
              subtree: true,
              characterData: true,
              attributes: true,
              attributeFilter: [
                'data-streaming',
                'data-message-author-role',
                'data-message-role',
                'data-role',
                'data-testid',
              ],
            })
            document.addEventListener('keydown', gesture, true)
            document.addEventListener('click', gesture, true)
          } else disconnect()
          hooks.status(enable ? 'idle' : 'offline')
        }
        if (cancel || (readable && (!hooks.canRead() || (live && !hooks.canStream?.())))) {
          forget()
          hooks.status(allowed ? 'idle' : 'offline')
        }
      }
      function schedule(records: MutationRecord[]) {
        if (!armedUntil || scheduled) return
        if (
          reply?.isConnected &&
          records.every((m) => m.type === 'characterData' && !reply?.contains(m.target))
        )
          return
        scheduled = window.setTimeout(() => {
          scheduled = 0
          inspect()
        }, 70)
      }
      function inspect(final = false) {
        reset()
        if (!target() || !armedUntil) return
        if (document.hidden || !document.hasFocus() || performance.now() > armedUntil) return sync(true)
        const lastUser = latest(site.user)
        if (!lastUser || previous === lastUser) {
          if (user) sync(true)
          return
        }
        if (user && user !== lastUser) return sync(true)
        if (!user) {
          user = lastUser
          hooks.status('busy')
        }
        const assistant = latest(site.assistant)
        if (!assistant || !(user.compareDocumentPosition(assistant) & Node.DOCUMENT_POSITION_FOLLOWING))
          return
        if (reply && reply !== assistant) return sync(true)
        if (!reply) {
          reply = assistant
          armedUntil = performance.now() + 120000
          hooks.status('streaming')
          hooks.scan()
          const s = current()
          if (
            s.hud &&
            s.effects &&
            s.motion &&
            s.stream &&
            !matchMedia('(prefers-reduced-motion: reduce)').matches
          )
            entrance = assistant.animate(
              [
                { textShadow: '0 0 7px #00cdec88' },
                { textShadow: '0 0 2px #17b3d520' },
                { textShadow: 'none' },
              ],
              { duration: 880 / (s.interactionSpeed * s.speed) },
            )
        }
        const running = !!document.querySelector(site.stop)
        sawStop ||= running
        if (readable) {
          if (!hooks.canRead() || (live && !hooks.canStream?.())) return sync(true)
          const text = answerText(assistant, site, chatGPT)
          if (text === undefined || !text.startsWith(last)) return sync(true)
          if (text.length > last.length) {
            if (live) {
              if (!started) {
                hooks.beginStream?.()
                started = true
              }
              hooks.stream?.(text.slice(last.length))
            }
            last = text
            final = false
          }
        }
        clearTimeout(timer)
        if (final && !running) {
          if (last && readable && hooks.canRead()) {
            if (live) hooks.finish?.(last)
            else hooks.read(last)
          }
          forget(false)
          hooks.status('idle')
        } else timer = window.setTimeout(() => inspect(true), running ? 1200 : sawStop ? 480 : 2600)
      }
      function disconnect() {
        observer?.disconnect()
        observer = previous = undefined
        document.removeEventListener('keydown', gesture, true)
        document.removeEventListener('click', gesture, true)
        forget()
        clearTimeout(scheduled)
        scheduled = 0
      }
      // Observe same-document route changes without patching history or reading page scripts.

      window.addEventListener('popstate', reset)
      return {
        bind: () => () => {},
        activeId: target,
        syncAccess: sync,
        send: async (text) => !!target() && fill(site, text),
        dispose() {
          clearInterval(routeTimer)
          window.removeEventListener('popstate', reset)
          allowed = false
          disconnect()
        },
      }
    },
  }
}
