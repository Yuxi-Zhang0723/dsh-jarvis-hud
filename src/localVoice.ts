import type { Settings } from './settings'
import type { VoiceOptions } from './voice'

// Compile the DSH carrier out of both website bundles. Direct TypeScript
// tests use an explicit desktop predicate without a bundler.
declare const __JV_BROWSER_ONLY__: boolean
export type PairStatus = {
  asr: 'whisper.cpp' | 'faster-whisper' | 'sensevoice' | 'windows' | null
  tts: 'piper' | 'windows' | null
  native?: { asr: Settings['language'][]; tts: Settings['language'][] }
  remoteAsr: boolean
  remoteTts: boolean
}
export const loopback = 'http://127.0.0.1:17861'
export type SpeechRoute = 'offline' | 'remote'
export function failure(name: string): Error {
  return Object.assign(new Error(name), { name })
}
export function pairHint(err: unknown) {
  return (err as Error)?.name === 'PairingError'
    ? '授权失败。请检查本次配对码及本机服务允许的来源。'
    : (err as Error)?.name === 'TimeoutError'
      ? '本机服务超时，请检查模型状态。'
      : '未连接。请启动本机服务，检查来源白名单及本地网络访问权限。'
}
const reasons: Record<number, string> = {
  401: 'PairingError',
  403: 'PairingError',
  503: 'MissingModelError',
  504: 'TimeoutError',
  502: 'EngineError',
  422: 'EngineError',
  429: 'EngineError',
}
const abort = () => new DOMException('Cancelled', 'AbortError')

/** A single foreground grant owns all pending calls. No credentials in React,
 * preferences, URLs, error output or logs. No auto-discovery, retries or redirects. */
export function localVoice(
  permitted: (kind: 'asr' | 'tts', mode: SpeechRoute) => boolean,
  desktop?: () => boolean,
) {
  let native = false
  let secret = ''
  let status: PairStatus | undefined
  let lifetime = new AbortController()
  function disconnect() {
    lifetime.abort()
    lifetime = new AbortController()
    native = false
    secret = ''
    status = undefined
  }
  async function request(
    path: 'status' | 'asr' | 'tts' | 'remote/asr' | 'remote/tts',
    payload: object,
    signal: AbortSignal,
  ) {
    const internal = typeof __JV_BROWSER_ONLY__ !== 'undefined' && __JV_BROWSER_ONLY__ ? false : native
    if (signal.aborted || (internal ? !desktop?.() || path.startsWith('remote/') : !secret)) throw abort()
    const grant = lifetime.signal
    const ctrl = new AbortController()
    const cancel = () => ctrl.abort()
    grant.addEventListener('abort', cancel)
    signal.addEventListener('abort', cancel)
    const timeout = setTimeout(cancel, path === 'status' ? (internal ? 30000 : 4500) : 90000)
    try {
      // Two mutually exclusive transports. The Windows package only uses
      // the authenticated, same-origin DSH Desktop carrier. The optional
      // external companion requires its own explicit pairing and consent.
      const res = await fetch(internal ? '/api/jarvis-hud/windows/' + path : loopback + '/v1/' + path, {
        method: 'POST',
        mode: internal ? 'same-origin' : 'cors',
        redirect: 'error',
        cache: 'no-store',
        credentials: internal ? 'same-origin' : 'omit',
        referrerPolicy: 'no-referrer',
        headers: internal
          ? { 'Content-Type': 'application/json', 'X-Jarvis-Voice': '1' }
          : { 'Content-Type': 'application/json', Authorization: 'Bearer ' + secret },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      })
      if (!res.ok) throw failure(reasons[res.status] || 'ServiceUnavailableError')
      const wav = path.endsWith('tts')
      const mime = res.headers.get('content-type')?.split(';')[0].trim()
      const maximum = wav ? 8 * 1024 * 1024 : 65536
      if (
        !res.body ||
        mime !== (wav ? 'audio/wav' : 'application/json') ||
        Number(res.headers.get('content-length')) > maximum
      )
        throw failure('EngineError')
      const reader = res.body.getReader()
      const chunks: Uint8Array<ArrayBuffer>[] = []
      let total = 0
      for (;;) {
        const part = await reader.read()
        if (part.done) break
        total += part.value.byteLength
        if (total > maximum) {
          void reader.cancel().catch(() => {})
          throw failure('EngineError')
        }
        chunks.push(new Uint8Array(part.value))
      }
      if (ctrl.signal.aborted) throw abort()
      return new Blob(chunks, { type: mime })
    } catch (e) {
      if (signal.aborted || grant.aborted) throw abort()
      if (ctrl.signal.aborted) throw failure('TimeoutError')
      throw failure(
        [...Object.values(reasons), 'ServiceUnavailableError'].includes((e as Error)?.name)
          ? (e as Error).name
          : 'ServiceUnavailableError',
      )
    } finally {
      clearTimeout(timeout)
      signal.removeEventListener('abort', cancel)
      grant.removeEventListener('abort', cancel)
    }
  }
  // A status check is triggered only by explicitly enabling voice in the
  // Windows desktop app or by the Retry button. It contains no user data.
  async function windows() {
    disconnect()
    if (!desktop?.()) throw failure('ServiceUnavailableError')
    native = true
    const grant = lifetime.signal
    try {
      const info = JSON.parse(await (await request('status', {}, grant)).text())
      if (grant.aborted || !desktop()) throw abort()
      const supported = (list: unknown) => {
        if (!Array.isArray(list)) throw failure('EngineError')
        return (['zh-CN', 'en-GB'] as const).filter((x) => list.includes(x))
      }
      const features = { asr: supported(info.asr), tts: supported(info.tts) }
      status = {
        asr: features.asr.length ? 'windows' : null,
        tts: features.tts.length ? 'windows' : null,
        native: features,
        remoteAsr: false,
        remoteTts: false,
      }
      return status
    } catch (e) {
      if (!grant.aborted) disconnect()
      throw e
    }
  }
  async function pair(token: string) {
    disconnect()
    const grant = lifetime.signal
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) throw failure('PairingError')
    secret = token
    try {
      const info = JSON.parse(await (await request('status', {}, grant)).text())
      if (grant.aborted) throw abort()
      if (
        ![null, 'whisper.cpp', 'faster-whisper', 'sensevoice', 'windows'].includes(info.asr) ||
        ![null, 'piper', 'windows'].includes(info.tts)
      )
        throw failure('EngineError')
      status = {
        asr: info.asr,
        tts: info.tts,
        remoteAsr: info.remoteAsr === true,
        remoteTts: info.remoteTts === true,
      }
      return status
    } catch (e) {
      if (!grant.aborted) disconnect()
      throw e
    }
  }
  const recognize =
    (mode: SpeechRoute) => async (wav: Blob, language: Settings['language'], signal: AbortSignal) => {
      const grant = lifetime.signal
      if (!(mode === 'remote' ? status?.remoteAsr : status?.asr)) throw failure('MissingModelError')
      if (status?.native && !status.native.asr.includes(language)) throw failure('MissingModelError')
      if (wav.size > 1000000) throw failure('EngineError')
      const data = new Uint8Array(await wav.arrayBuffer())
      let raw = ''
      for (let i = 0; i < data.length; i += 8192) raw += String.fromCharCode(...data.subarray(i, i + 8192))
      if (grant.aborted || signal.aborted || !permitted('asr', mode)) throw abort()
      const answer = JSON.parse(
        await (
          await request(mode === 'remote' ? 'remote/asr' : 'asr', { audio: btoa(raw), language }, signal)
        ).text(),
      )
      if (signal.aborted || grant.aborted || !permitted('asr', mode)) throw abort()
      if (typeof answer.text !== 'string' || answer.text.length > 8192) throw failure('EngineError')
      return { text: answer.text.trim() }
    }
  const speak =
    (mode: SpeechRoute): NonNullable<VoiceOptions['bridge']> =>
    async (text, { language, rate, signal }) => {
      if (!(mode === 'remote' ? status?.remoteTts : status?.tts)) throw failure('MissingModelError')
      if (status?.native && !status.native.tts.some((lang) => lang === language))
        throw failure('MissingModelError')
      if (!permitted('tts', mode) || signal.aborted) throw abort()
      const result = await request(mode === 'remote' ? 'remote/tts' : 'tts', { text, language, rate }, signal)
      if (signal.aborted || !permitted('tts', mode)) throw abort()
      return result
    }
  return { windows, pair, disconnect, recognize, speak }
}
