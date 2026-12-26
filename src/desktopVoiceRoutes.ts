import type { Context } from '@deepseek-ai/cordis'
import { windowsSpeech } from './nativeWindows'

// Only exact DSH owner-authenticated routes. No listener, token, agent tools,
// file server or stand-alone process. The Desktop shell checks the app frame
// origin before forwarding to its own Host and omits Origin when forwarding.
type Action = 'status' | 'asr' | 'tts'
interface Route {
  path: string
  methods: ['POST']
  requestBody: 'buffered'
  fetch: (request: Request) => Promise<Response>
}
export type DesktopVoiceHost = Pick<Context, 'effect'> & {
  profileContext: { name: string }
  connection: {
    fetch: { register: (route: Route) => () => Promise<void> }
    allowsRemoteAuthorities?: boolean
  }
}
const limit = { status: 256, tts: 8192, asr: 1_284_096 }
function reject(status: number) {
  return new Response(null, { status, headers: { 'Cache-Control': 'no-store' } })
}
async function serve(
  request: Request,
  path: string,
  action: Action,
  lifetime: AbortSignal,
  run: typeof windowsSpeech,
) {
  if (lifetime.aborted || request.signal.aborted) return reject(499)
  const url = new URL(request.url)
  const h = request.headers
  const origin = h.get('origin')
  if (
    request.method !== 'POST' ||
    url.pathname !== path ||
    url.search ||
    url.hash ||
    !/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/.test(h.get('host') ?? '') ||
    (origin !== null && origin !== 'dsh-app://app') ||
    h.get('x-jarvis-voice') !== '1'
  )
    return reject(403)
  if (h.get('content-type')?.split(';')[0].trim() !== 'application/json' || h.has('content-encoding'))
    return reject(415)
  // The DSH buffered bridge already limits total bytes; apply a much smaller
  // operation-specific cap before decoding JSON. Do not log request bodies.
  if (Number(h.get('content-length')) > limit[action]) return reject(413)
  let data: unknown
  try {
    const bytes = await request.arrayBuffer()
    if (bytes.byteLength > limit[action]) return reject(413)
    data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
  } catch {
    return reject(400)
  }
  const signal = AbortSignal.any([request.signal, lifetime])
  if (signal.aborted) return reject(499)
  try {
    const response = await run(action, data, signal)
    return signal.aborted ? reject(499) : response
  } catch {
    return reject(signal.aborted ? 499 : 502)
  }
}
export function installWindowsRoutes(ctx: DesktopVoiceHost, run = windowsSpeech) {
  if (ctx.profileContext.name !== 'desktop' || ctx.connection.allowsRemoteAuthorities !== false) return
  ctx.effect(() => {
    const lifetime = new AbortController()
    const removers: Array<() => Promise<void>> = []
    const remove = async () => {
      lifetime.abort()
      await Promise.allSettled(removers.splice(0).map((fn) => Promise.resolve().then(fn)))
    }
    try {
      for (const action of ['status', 'asr', 'tts'] as const) {
        const path = '/api/jarvis-hud/windows/' + action
        removers.push(
          ctx.connection.fetch.register({
            path,
            methods: ['POST'],
            requestBody: 'buffered',
            fetch: (request) => serve(request, path, action, lifetime.signal, run),
          }),
        )
      }
    } catch {
      // A missing or conflicting route must never stop the visual plugin.
      void remove()
    }
    return remove
  }, 'jarvis: desktop offline speech')
}
