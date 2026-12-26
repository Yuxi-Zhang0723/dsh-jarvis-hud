import test from 'node:test'
import assert from 'node:assert/strict'
import { localVoice, loopback } from '../src/localVoice'

const token = 'A'.repeat(43)
const wav = new Blob(['fixture'], { type: 'audio/wav' })
const status = () =>
  Response.json({ asr: 'windows', tts: 'piper', remoteAsr: true, remoteTts: true, extra: 'not for UI' })
test('service requests use a single origin and check the grant again before each transfer', async (t) => {
  const urls: string[] = []
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    urls.push(url)
    assert.equal(init.credentials, 'omit')
    assert.equal(init.referrerPolicy, 'no-referrer')
    assert.equal(init.redirect, 'error')
    assert.equal(init.cache, 'no-store')
    assert.equal(new Headers(init.headers).get('Authorization'), 'Bearer ' + token)
    if (url.endsWith('/status')) {
      assert.equal(init.body, '{}')
      return status()
    }
    assert.doesNotMatch(String(init.body), new RegExp(token))
    return url.endsWith('/tts') ? new Response(wav) : Response.json({ text: 'sample' })
  })
  let allow = false
  const local = localVoice((_, mode) => allow || mode === 'offline')
  const signal = new AbortController().signal
  const opts = { language: 'zh-CN' as const, rate: 1, volume: 1, signal }
  await assert.rejects(local.pair('invalid'))
  await assert.rejects(local.recognize('offline')(wav, 'zh-CN', signal))
  assert.deepEqual(urls, [])
  const state = await local.pair(token)
  assert.deepEqual(state, { asr: 'windows', tts: 'piper', remoteAsr: true, remoteTts: true })
  await assert.rejects(local.speak('remote')('demo', opts))
  await assert.rejects(local.recognize('remote')(wav, 'zh-CN', signal))
  assert.equal(urls.length, 1)
  assert.deepEqual(await local.recognize('offline')(wav, 'zh-CN', signal), { text: 'sample' })
  await local.speak('offline')('demo', opts)
  allow = true
  await local.speak('remote')('demo', opts)
  await local.recognize('remote')(wav, 'zh-CN', signal)
  const pending = local.recognize('remote')(wav, 'zh-CN', signal)
  local.disconnect()
  await assert.rejects(pending)
  await assert.rejects(local.speak('offline')('demo', opts))
  assert.deepEqual(
    urls,
    ['status', 'asr', 'tts', 'remote/tts', 'remote/asr'].map((p) => loopback + '/v1/' + p),
  )
})
test('disconnect cancels a late pairing and provider failure never echoes private details', async (t) => {
  let unauthorized = false
  t.mock.method(globalThis, 'fetch', async () =>
    unauthorized ? new Response('private details', { status: 401 }) : status(),
  )
  const local = localVoice(() => true)
  const pending = local.pair(token)
  local.disconnect()
  await assert.rejects(pending, { name: 'AbortError' })
  unauthorized = true
  await assert.rejects(local.pair(token), { name: 'PairingError', message: 'PairingError' })
})
test('desktop speech never pairs, sends a key, or acquires remote grants', async (t) => {
  let desktop = false
  const seen: string[] = []
  t.mock.method(globalThis, 'fetch', async (path: string, options: RequestInit) => {
    seen.push(path)
    assert.equal(options.credentials, 'same-origin')
    assert.equal(options.mode, 'same-origin')
    assert.equal(options.cache, 'no-store')
    assert.equal(options.redirect, 'error')
    const h = new Headers(options.headers)
    assert.equal(h.has('authorization'), false)
    assert.equal(h.get('x-jarvis-voice'), '1')
    return Response.json({ asr: ['zh-CN', 'unrelated'], tts: ['en-GB'], remoteAsr: true, remoteTts: true })
  })
  const provider = localVoice(
    () => true,
    () => desktop,
  )
  await assert.rejects(provider.windows())
  assert.deepEqual(seen, [])
  desktop = true
  const state = await provider.windows()
  assert.deepEqual(state, {
    asr: 'windows',
    tts: 'windows',
    native: { asr: ['zh-CN'], tts: ['en-GB'] },
    remoteAsr: false,
    remoteTts: false,
  })
  const signal = new AbortController().signal
  const options = { language: 'zh-CN' as const, rate: 1, volume: 1, signal }
  await assert.rejects(provider.speak('remote')('hello', options))
  await assert.rejects(provider.recognize('remote')(wav, 'zh-CN', signal))
  await assert.rejects(provider.recognize('offline')(wav, 'en-GB', signal))
  await assert.rejects(provider.speak('offline')('hello', options))
  desktop = false
  await assert.rejects(provider.recognize('offline')(wav, 'zh-CN', signal))
  assert.deepEqual(seen, ['/api/jarvis-hud/windows/status'])
})
test('an old desktop check cannot replace a later explicit companion grant', async (t) => {
  let complete!: (result: Response) => void
  t.mock.method(globalThis, 'fetch', async (path: string) =>
    path.startsWith('/')
      ? new Promise<Response>((resolve) => {
          complete = resolve
        })
      : status(),
  )
  const provider = localVoice(
    () => true,
    () => true,
  )
  const stale = provider.windows()
  const next = await provider.pair(token)
  complete(Response.json({ asr: ['en-GB'], tts: ['en-GB'] }))
  await assert.rejects(stale, { name: 'AbortError' })
  assert.equal(next.native, undefined)
  assert.equal(next.tts, 'piper')
  assert.equal(next.remoteTts, true)
})
