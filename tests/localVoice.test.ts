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
