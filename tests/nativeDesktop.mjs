// Exercise the bundled DSH renderer in Chromium with a simulated Windows provider.
// Only the in-memory desktop copy sees a substituted origin. No app files,
// real Windows services, network servers, downloads or physical audio devices.
import assert from 'node:assert/strict'
import {
  client,
  launchSpeechBrowser,
  mountSpeechPage,
  silence,
  site,
  transcript,
  validRecording,
} from './speechFixture.mjs'

const desktop = client.replace(/(["'])dsh-app:\/\/app\1/g, JSON.stringify(new URL(site).origin))
assert.ok(desktop !== client, 'The packaged client must contain the exact Desktop origin')
const service = site + 'api/jarvis-hud/windows/'
const routes = new Map(['status', 'asr', 'tts'].map((name) => [service + name, name]))
const languages = ['zh-CN', 'en-GB']
const browser = await launchSpeechBrowser()

async function scenario(platform, useDesktopOrigin) {
  const native = platform === 'windows' && useDesktopOrigin
  const context = await browser.newContext({
    serviceWorkers: 'block',
    viewport: { width: 1480, height: 930 },
  })
  const faults = []
  const calls = []
  await context.routeWebSocket('**/*', (socket) => {
    faults.push('unexpected websocket')
    socket.close()
  })
  await context.route('**/*', async (route) => {
    const request = route.request()
    if (request.url() === site && request.isNavigationRequest()) {
      return route.fulfill({
        contentType: 'text/html; charset=utf-8',
        body:
          '<!doctype html><html data-platform="' +
          platform +
          '"><body><main style="width:740px"></main></body></html>',
      })
    }
    const path = routes.get(request.url())
    if (!native || !path) {
      // A loopback helper connection or a remote fallback fails this contract.
      faults.push('unexpected request')
      return route.abort()
    }
    calls.push(path)
    try {
      const headers = await request.allHeaders()
      if (
        request.method() !== 'POST' ||
        headers['x-jarvis-voice'] !== '1' ||
        'authorization' in headers ||
        'referer' in headers ||
        !headers['content-type']?.startsWith('application/json')
      )
        throw Error()
      const data = request.postDataJSON()
      const keys = Object.keys(data).sort().join(',')
      if (path === 'status') {
        if (keys !== '') throw Error()
        return route.fulfill({ json: { asr: languages, tts: languages } })
      }
      if (data.language !== 'zh-CN') throw Error()
      if (path === 'asr') {
        if (keys !== 'audio,language' || !validRecording(data)) throw Error()
        return route.fulfill({ json: { text: transcript } })
      }
      if (
        keys !== 'language,rate,text' ||
        !Number.isFinite(data.rate) ||
        !data.text ||
        data.text.includes(transcript)
      )
        throw Error()
      return route.fulfill({ contentType: 'audio/wav', body: silence() })
    } catch {
      // Never log request bodies or any supplied headers.
      faults.push('invalid native voice contract')
      return route.fulfill({ status: 400, json: {} })
    }
  })

  try {
    const { page, voice, panel, button, snapshots, noMedia } = await mountSpeechPage(
      context,
      useDesktopOrigin ? desktop : client,
      faults,
    )
    await voice.waitFor()
    await panel.waitFor()
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
    assert.equal(await panel.getAttribute('data-jv-os'), platform === 'windows' ? 'windows' : 'mac')
    assert.equal(await voice.isChecked(), false)
    assert.deepEqual(await snapshots(), noMedia)
    assert.deepEqual(calls, [])
    assert.deepEqual(faults, [])
    const retry = button('重新检测')
    const status = page.getByText(/Windows 本机语音已就绪/).first()
    const output = page.getByRole('combobox', { name: '音源' })
    await voice.check()
    await output.waitFor()
    if (!native) {
      // Identical Windows hints cannot activate a website; an app origin alone
      // cannot make a macOS renderer opt into the Windows provider either.
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      )
      assert.equal(await retry.count(), 0)
      assert.equal(await status.count(), 0)
      assert.equal(await output.inputValue(), 'system')
      assert.deepEqual(calls, [])
      assert.deepEqual(await snapshots(), noMedia)
      await voice.uncheck()
    } else {
      await status.waitFor()
      assert.deepEqual(calls, ['status'])
      assert.deepEqual(await snapshots(), noMedia)
      assert.equal(await output.inputValue(), 'offline')
      assert.equal(await page.getByRole('combobox', { name: '识别引擎' }).inputValue(), 'offline')
      const [checked] = await Promise.all([page.waitForResponse(service + 'status'), retry.click()])
      assert.equal(checked.status(), 200)
      await status.waitFor()
      assert.deepEqual(calls, ['status', 'status'])
      assert.deepEqual(await snapshots(), noMedia)

      const start = panel.getByRole('button', { name: '单次语音输入', exact: true })
      const finish = panel.getByRole('button', { name: '结束并转写', exact: true })
      const record = async () => {
        await start.click()
        await finish.waitFor()
        await page.waitForFunction(() => window.audioStats.chunks > 0)
        assert.equal((await snapshots()).live, 1)
      }
      await record()
      await finish.click()
      await panel.getByText(transcript, { exact: true }).waitFor()
      assert.deepEqual(await snapshots(), { ...noMedia, tracks: 1, recordings: 1 })
      assert.deepEqual(calls, ['status', 'status', 'asr'])
      await panel.getByRole('button', { name: '停止或取消', exact: true }).click()
      await button('试听').click()
      await page.waitForFunction(() => window.audioStats.ended === 1)
      assert.deepEqual(calls, ['status', 'status', 'asr', 'tts'])
      assert.deepEqual(await snapshots(), { ...noMedia, tracks: 1, recordings: 1, played: 1, ended: 1 })

      // Revoke while the microphone is live. No second audio payload may escape.
      await record()
      await voice.uncheck()
      await finish.waitFor({ state: 'detached' })
      await page.waitForFunction(() => window.audioStats.tracks.every((t) => t.readyState === 'ended'))
      assert.deepEqual(await snapshots(), { ...noMedia, tracks: 2, recordings: 2, played: 1, ended: 1 })
      assert.deepEqual(calls, ['status', 'status', 'asr', 'tts'])
      assert.equal(await retry.count(), 0)
    }

    assert.equal(await page.evaluate(() => window.disposeFixture()), 0)
    const persisted = await page.evaluate((text) => {
      const db = JSON.stringify([localStorage, sessionStorage])
      return (
        db.includes(text) ||
        /offlineAsr|remoteAsr|cloudAsr|cloudTts|x-jarvis-voice|jarvis-hud\/windows/i.test(db)
      )
    }, transcript)
    assert.equal(persisted, false)
    assert.deepEqual(calls, native ? ['status', 'status', 'asr', 'tts'] : [])
    assert.deepEqual(faults, [])
  } finally {
    await context.close()
  }
}

try {
  await scenario('windows', false)
  await scenario('macos', true)
  await scenario('windows', true)
  console.log(
    'PASS DSH native Windows fixture: origin and OS gates, opt-in, refresh, PCM16 input, WAV output, revoke',
  )
} finally {
  await browser.close()
}
