// Exercise the packaged Cordis client without a live DSH, voice server, account,
// speech model or physical microphone. Every browser request is intercepted.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

const site = 'http://127.0.0.1:17860/'
const service = 'http://127.0.0.1:17861/v1/'
const token = 'A'.repeat(43)
const transcript = '合成测试输入'
const client = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')

// Real Web Audio decoding and playback, using 240 ms of digital silence.
function silence() {
  const wav = Buffer.alloc(44 + 3840 * 2)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(16000, 24)
  wav.writeUInt32LE(32000, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(wav.length - 44, 40)
  return wav
}

// A small in-page DSH contract. Mount the real settings and overlay slots,
// retaining real browser audio and permission handling. Never expose audio,
// authorization headers or transcripts in test logs.
function mountHarness(React, ReactDOM, createRoot) {
  const modules = { react: React, 'react-dom': ReactDOM }
  const stats = (window.audioStats = {
    tracks: [],
    recordings: 0,
    chunks: 0,
    played: 0,
    ended: 0,
    prompts: 0,
    violations: 0,
  })
  for (const key of [
    'SpeechRecognition',
    'webkitSpeechRecognition',
    'SpeechSynthesisUtterance',
    'speechSynthesis',
  ])
    Object.defineProperty(window, key, { configurable: true, value: undefined })
  localStorage.setItem(
    'dsh.jarvis.visual.v1',
    JSON.stringify({
      reactor: false,
      effects: false,
      diagnostics: false,
      journal: false,
      sound: false,
      bootSequence: false,
      vad: false,
    }),
  )
  const devices = navigator.mediaDevices
  const get = devices.getUserMedia.bind(devices)
  devices.getUserMedia = async (constraints) => {
    if (
      !constraints.audio ||
      constraints.video !== false ||
      constraints.audio.echoCancellation !== true ||
      constraints.audio.noiseSuppression !== true ||
      constraints.audio.autoGainControl !== false
    ) {
      stats.violations++
      throw Error('Unexpected capture configuration')
    }
    const stream = await get(constraints)
    stats.tracks.push(...stream.getTracks())
    return stream
  }
  devices.enumerateDevices = async () => {
    stats.violations++
    return []
  }
  const record = MediaRecorder.prototype.start
  MediaRecorder.prototype.start = function (...args) {
    const recording = ++stats.recordings
    stats.chunks = 0
    this.addEventListener('dataavailable', (event) => {
      if (recording === stats.recordings && event.data.size) stats.chunks++
    })
    return record.apply(this, args)
  }
  const play = AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start = function (...args) {
    if (!this.buffer || Math.abs(this.buffer.duration - 0.24) > 0.01) stats.violations++
    stats.played++
    this.addEventListener('ended', () => stats.ended++, { once: true })
    return play.apply(this, args)
  }
  const send = window.fetch.bind(window)
  window.fetch = (url, init) => {
    if (
      init?.credentials !== 'omit' ||
      init.redirect !== 'error' ||
      init.cache !== 'no-store' ||
      init.referrerPolicy !== 'no-referrer' ||
      init.mode !== 'cors' ||
      !init.signal ||
      stats.tracks.some((t) => t.readyState !== 'ended')
    )
      stats.violations++
    return send(url, init)
  }
  const slots = new Map()
  const disposers = []
  const store = (data) => ({ getSnapshot: () => data, subscribe: () => () => {} })
  const binding = {
    sessionId: 'fixture',
    session: {
      ...store({ sessionId: 'fixture', openState: 'open', subagent: null }),
      prompt: () => {
        stats.prompts++
        throw Error('Unexpected submission')
      },
    },
    eventSource: store({ revision: 0 }),
  }
  window.__ModuleLoader__ = {
    load({ factory }) {
      const plugin = factory((id) => modules[id])
      plugin.apply({
        get: () => undefined,
        effect: (setup) => disposers.push(setup()),
        sessions: { binding: () => binding, retainInfo: () => store({ retainedBy: { mainView: 1 } }) },
        theme: { overrideTokens: () => () => {} },
        slots: {
          spec: () => undefined,
          inject(_, setup) {
            const result = setup()
            const stack = typeof result === 'function' ? [result] : [...result]
            const dispose = () => {
              while (stack.length) stack.pop()()
            }
            disposers.push(dispose)
            return dispose
          },
          register({ name, id }, component) {
            slots.set(id, { name, component })
            return () => slots.delete(id)
          },
        },
      })
      const root = createRoot(document.querySelector('main'))
      const renderSlot = (name) =>
        [...slots]
          .filter(([, entry]) => entry.name === name)
          .map(([key, entry]) =>
            React.createElement(entry.component, {
              key,
              renderSlot,
              sessionId: 'fixture',
              useAccess: () => true,
            }),
          )
      root.render(['shell.overlay', 'conversation.input.overlay', 'settings.section'].flatMap(renderSlot))
      window.disposeFixture = () => {
        root.unmount()
        while (disposers.length) disposers.pop()()
        return slots.size
      }
    },
  }
}

const host = await build({
  stdin: {
    contents:
      '(' + mountHarness + ')(require("react"),require("react-dom"),require("react-dom/client").createRoot)',
    resolveDir: fileURLToPath(new URL('../', import.meta.url)),
  },
  bundle: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  headless: true,
  args: [
    '--use-fake-device-for-media-stream',
    '--use-fake-ui-for-media-stream',
    '--autoplay-policy=no-user-gesture-required',
    '--disable-background-networking',
    '--mute-audio',
    '--disable-webgl',
    '--no-sandbox',
  ],
})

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
        const wav = Buffer.from(data.audio, 'base64')
        const valid =
          wav.length > 44 &&
          wav.length <= 480044 &&
          wav.toString('ascii', 0, 4) === 'RIFF' &&
          wav.toString('ascii', 8, 12) === 'WAVE' &&
          wav.readUInt16LE(20) === 1 &&
          wav.readUInt16LE(22) === 1 &&
          wav.readUInt32LE(24) === 16000 &&
          wav.readUInt16LE(34) === 16 &&
          wav.readUInt32LE(40) === wav.length - 44
        wav.fill(0)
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

  const page = await context.newPage()
  page.on('pageerror', (error) => faults.push(error.name))
  page.setDefaultTimeout(process.env.CI ? 45000 : 12000)
  await page.goto(site)
  await page.addScriptTag({ content: host.outputFiles[0].text })
  await page.addScriptTag({ content: client })
  const button = (name) => page.getByRole('button', { name, exact: true })
  const voice = page.getByRole('checkbox', { name: '本次启用', exact: true })
  const panel = page.locator('[data-jv-panel="console"]:not([inert])')
  const tokenField = page.getByLabel('本机配对码', { exact: true })
  const consent = page.getByRole('dialog', { name: '连接本机语音服务？' })
  const snapshots = () =>
    page.evaluate(() => {
      const { tracks, recordings, prompts, violations, played, ended } = window.audioStats
      return {
        tracks: tracks.length,
        live: tracks.filter((t) => t.readyState !== 'ended').length,
        recordings,
        prompts,
        violations,
        played,
        ended,
      }
    })
  const noMedia = { tracks: 0, live: 0, recordings: 0, prompts: 0, violations: 0, played: 0, ended: 0 }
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
