// Exercise the packaged Cordis client without a live DSH, voice server, account,
// speech model or physical microphone. Every browser request is intercepted.
import assert from 'node:assert/strict'
import {
  site,
  transcript,
  client,
  launchSpeechBrowser,
  mountSpeechPage,
  silence,
  validRecording,
} from './speechFixture.mjs'

const service = 'http://127.0.0.1:17861/v1/'
const token = 'A'.repeat(43)
const browser = await launchSpeechBrowser()

try {
  const context = await browser.newContext({
    serviceWorkers: 'block',
    viewport: { width: 1480, height: 930 },
  })
  const faults = []
  const calls = []
  const routes = new Map(['status', 'asr', 'tts'].map((route) => [service + route, route]))
  const headers = {
    'Access-Control-Allow-Origin': new URL(site).origin,
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Private-Network': 'true',
    'Cache-Control': 'no-store',
  }
  await context.routeWebSocket('**/*', (socket) => {
    faults.push('websocket')
    socket.close()
  })
  await context.route('**/*', async (route) => {
    const request = route.request()
    if (request.url() === site && request.isNavigationRequest())
      return route.fulfill({
        contentType: 'text/html; charset=utf-8',
        body: '<!doctype html><main style="width:740px"></main>',
      })
    const path = routes.get(request.url())
    if (!path) {
      faults.push('non-fixture request')
      return route.abort()
    }
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
    calls.push(path)
    try {
      const h = request.headers()
      if (
        request.method() !== 'POST' ||
        h.authorization !== 'Bearer ' + token ||
        h.cookie ||
        h.referer ||
        h['content-type'] !== 'application/json'
      )
        throw Error()
      const data = request.postDataJSON()
      const keys = Object.keys(data).sort().join(',')
      if (path === 'status') {
        if (keys !== '') throw Error()
        return route.fulfill({
          headers,
          json: { asr: 'whisper.cpp', tts: 'piper', remoteAsr: false, remoteTts: false },
        })
      }
      if (data.language !== 'zh-CN') throw Error()
      if (path === 'asr') {
        if (keys !== 'audio,language') throw Error()
        const valid = validRecording(data)
        if (!valid) throw Error()
        return route.fulfill({ headers, json: { text: transcript } })
      }
      if (
        keys !== 'language,rate,text' ||
        typeof data.rate !== 'number' ||
        !data.text ||
        data.text.includes(transcript)
      )
        throw Error()
      return route.fulfill({ headers, contentType: 'audio/wav', body: silence() })
    } catch {
      faults.push('invalid loopback contract')
      return route.fulfill({ status: 400, headers, json: {} })
    }
  })

  const { page, button, voice, panel, snapshots, noMedia } = await mountSpeechPage(context, client, faults)
  const tokenField = page.getByLabel('本机配对码', { exact: true })
  const consent = page.getByRole('dialog', { name: '连接本机语音服务？' })
  await voice.check()
  await tokenField.waitFor()
  assert.deepEqual(await snapshots(), noMedia)
  assert.deepEqual(calls, [])

  // Declining must leave the browser and loopback service untouched.
  for (const approve of [false, true]) {
    await tokenField.fill(token)
    await button('连接本机服务').click()
    await consent.waitFor()
    assert.deepEqual(calls, [])
    await consent.getByRole('button', { name: approve ? '我已了解，继续' : '取消', exact: true }).click()
    await consent.waitFor({ state: 'detached' })
  }
  await page
    .getByText(/配对成功/)
    .first()
    .waitFor()
  assert.deepEqual(calls, ['status'])
  assert.deepEqual(await snapshots(), noMedia)
  assert.equal(await tokenField.count(), 0)
  assert.equal(await page.getByRole('combobox', { name: '识别引擎' }).inputValue(), 'offline')
  assert.equal(await page.getByRole('combobox', { name: '音源' }).inputValue(), 'offline')

  // A real, time-bounded level check must never instantiate a recorder.
  await button('测试电平').click()
  await page.waitForFunction(() => window.audioStats.tracks.some((t) => t.readyState === 'live'))
  await page.getByText(/^\d\.\d{3} RMS$/).waitFor()
  const meter = page.getByRole('meter', { name: '麦克风电平' })
  const level = Number(await meter.getAttribute('aria-valuenow'))
  assert.ok(level >= 0 && level <= 1)
  await page.waitForFunction(() => window.audioStats.tracks.every((t) => t.readyState === 'ended'))
  assert.deepEqual(await snapshots(), { ...noMedia, tracks: 1 })
  assert.deepEqual(calls, ['status'])

  const start = panel.getByRole('button', { name: /^(?:听写|单次语音输入)$/ })
  const stop = panel.getByRole('button', { name: '停止或取消', exact: true })
  const finish = panel.getByRole('button', { name: '结束并转写', exact: true })
  for (const complete of [false, true]) {
    await start.click()
    await finish.waitFor()
    // A real dataavailable event establishes that Chromium recorded audio.
    await page.waitForFunction(() => window.audioStats.chunks > 0)
    assert.equal((await snapshots()).live, 1)
    await (complete ? finish : stop).click()
    await page.waitForFunction(() => window.audioStats.tracks.every((t) => t.readyState === 'ended'))
    if (!complete) assert.deepEqual(calls, ['status'])
  }
  await panel.getByText(transcript, { exact: true }).waitFor()
  assert.deepEqual(await snapshots(), { ...noMedia, tracks: 3, recordings: 2 })
  assert.deepEqual(calls, ['status', 'asr'])
  await stop.click()
  await button('试听').click()
  await page.waitForFunction(() => window.audioStats.ended === 1)
  assert.deepEqual(calls, ['status', 'asr', 'tts'])
  assert.deepEqual(await snapshots(), { ...noMedia, tracks: 3, recordings: 2, played: 1, ended: 1 })
  await button('断开本机服务').click()
  await tokenField.waitFor()
  assert.equal((await tokenField.inputValue()).length, 0)
  assert.equal(await page.getByRole('combobox', { name: '音源' }).inputValue(), 'system')
  await button('试听').click()
  await page
    .getByText(/当前环境不支持系统播报/)
    .first()
    .waitFor()
  await voice.uncheck()
  assert.equal(await page.evaluate(() => window.disposeFixture()), 0)
  const persisted = await page.evaluate(
    ([secret, text]) => {
      const db = JSON.stringify([localStorage, sessionStorage])
      return (
        db.includes(secret) ||
        db.includes(text) ||
        /offlineAsr|remoteAsr|cloudAsr|cloudTts|Bearer |127\.0\.0\.1/.test(db)
      )
    },
    [token, transcript],
  )
  assert.equal(persisted, false)
  assert.deepEqual(calls, ['status', 'asr', 'tts'])
  assert.deepEqual(faults, [])
  console.log(
    'PASS DSH speech: consent, pairing, meter, recording cancellation, PCM16 ASR, WAV playback and cleanup',
  )
} finally {
  await browser.close()
}
