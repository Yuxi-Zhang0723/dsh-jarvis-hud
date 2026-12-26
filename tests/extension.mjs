// Launch an unpacked MV3 worker in a disposable profile, then exercise the ZIP's exact script on fixtures.
// No account, real conversation, external model, speech service, microphone or live website is needed.
import assert from 'node:assert/strict'
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { unzipSync } from 'fflate'
import { chromium } from 'playwright-core'
import { build } from 'esbuild'

const version = JSON.parse(await readFile('package.json', 'utf8')).version
const files = unzipSync(await readFile('dist/jarvis-hud-browser-' + version + '.zip'))
const code = new TextDecoder().decode(files['overlay.js'])
assert.doesNotMatch(
  code,
  /\b(?:XMLHttpRequest|sendBeacon|WebSocket|EventSource|RTCPeerConnection|WebTransport|eval|FileReader|enumerateDevices)\s*\(|__ModuleLoader__|jarvisLocalVoice|dsh-experimental|\.clipboard\b|\.geolocation\b/,
)
// The only request site in the release bundle must reference the exact
// fixed loopback constant. Nothing should reach it in either fixture below.
const origin = code.match(/([\w$]+)="http:\/\/127\.0\.0\.1:17861"/)
assert.ok(origin)
assert.equal((code.match(/\bfetch\s*\(/g) ?? []).length, 1)
assert.ok(code.includes('fetch(' + origin[1] + '+"/v1/"+'))
assert.match(
  code,
  /method:"POST",mode:"cors",redirect:"error",cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"/,
)
for (const api of ['MediaRecorder', 'getUserMedia', 'getDisplayMedia']) {
  assert.equal(code.split(api + '(').length, 2, api + ' should have one consent-gated entry point')
}
const sites = (
  await build({
    entryPoints: ['src/web/sites.ts'],
    write: false,
    bundle: true,
    format: 'iife',
    globalName: 'testPages',
  })
).outputFiles[0].text
const folder = await mkdtemp(join(tmpdir(), 'jarvis-extension-'))
let ctx
try {
  for (const [name, bytes] of Object.entries(files)) {
    assert.match(name, /^[a-zA-Z_.]+$/)
    await writeFile(join(folder, name), bytes)
  }
  ctx = await chromium.launchPersistentContext('', {
    executablePath: process.env.CHROMIUM_PATH,
    headless: true,
    channel: 'chromium',
    args: [
      '--disable-extensions-except=' + folder,
      '--load-extension=' + folder,
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--no-sandbox',
    ],
    // The worker and DOM tests also cover system reduced motion. The separate
    // HUD suite exercises live WebGL frames and transitions on the same runner.
    reducedMotion: process.env.CI || process.env.FIXTURE_ONLY ? 'reduce' : 'no-preference',
    viewport: { width: 1390, height: 940 },
  })
  if (!process.env.FIXTURE_ONLY) {
    // Chromium can announce other workers first or expose the target before
    // it has installed the extension APIs. Wait for this ZIP's toolbar handler.
    const ours = (w) => /^chrome-extension:\/\/[a-p]{32}\/worker\.js$/.test(w.url())
    const deadline = Date.now() + 30000
    let registration
    while (Date.now() < deadline) {
      const worker = ctx.serviceWorkers().find(ours)
      if (worker) {
        registration = await worker.evaluate(() => {
          const api = globalThis.chrome
          if (!api?.runtime?.getManifest || !api.action?.onClicked?.hasListeners()) return null
          const { name, version, permissions, background } = api.runtime.getManifest()
          return { name, version, permissions, worker: background?.service_worker }
        })
        if (registration) break
      }
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    assert.deepEqual(
      registration,
      {
        name: JSON.parse(new TextDecoder().decode(files['manifest.json'])).name,
        version,
        permissions: ['activeTab', 'scripting', 'storage'],
        worker: 'worker.js',
      },
      'Expected this extension to register its toolbar listener with the declared permissions',
    )
    console.info('PASS browser loaded unpacked ZIP, MV3 worker, action and declared permissions')
  }
  const problems = []
  for (const isGPT of [true, false]) {
    const page = await ctx.newPage()
    page.setDefaultTimeout(process.env.CI ? 45000 : 12500)
    const site = isGPT ? 'https://chatgpt.com/c/fixture' : 'https://example.invalid/chat'
    await page.route('**/*', (route) => {
      if (route.request().url() === site && route.request().isNavigationRequest())
        return route.fulfill({
          contentType: 'text/html; charset=utf-8',
          body: `<style>body{background:#f8f9fb;color:#232e45} main{margin:75px 15% 0 25%;height:55vh;overflow:auto}form{position:fixed;bottom:30px;left:27%}textarea{width:540px;height:90px}</style>
        <main><div data-message-author-role="assistant" data-role="assistant"><p class="markdown">历史内容不能读。</p></div></main>
        <form><textarea id="prompt-textarea"></textarea><button data-testid="send-button" data-action="send" type="button">Send</button></form>`,
        })
      problems.push(route.request().resourceType())
      return route.abort()
    })
    page.on('pageerror', (e) => {
      problems.push(e.name)
      console.error(e.message.slice(0, 100))
    })
    await page.goto(site)
    await page.evaluate((chat) => {
      // This script intentionally makes the closed root visible ONLY to the fixture's assertions.
      const attach = Element.prototype.attachShadow
      Element.prototype.attachShadow = function (init) {
        return attach.call(this, { ...init, mode: 'open' })
      }
      const log = (window.results = { grants: 0, spoken: [], captured: 0, store: {}, stops: 0, requests: 0 })
      window.fetch = async () => {
        log.requests++
        throw Error('Unexpected request')
      }
      window.MediaRecorder = class {
        constructor() {
          log.captured++
          throw Error('Unexpected recording')
        }
      }
      const db = log.store
      window.chrome ??= {}
      window.chrome.storage = {
        local: {
          get: async () => ({ ...db }),
          set: async (v) => Object.assign(db, v),
          remove: async (k) => delete db[k],
        },
      }
      Object.defineProperty(navigator, 'mediaDevices', {
        value: {
          getDisplayMedia: async () => {
            log.captured++
            throw Error('Unexpected screen request')
          },
          getUserMedia: async () => {
            log.grants++
            throw Error()
          },
        },
      })
      window.SpeechSynthesisUtterance = class {
        constructor(text) {
          this.text = text
        }
      }
      Object.defineProperty(window, 'speechSynthesis', {
        value: {
          getVoices: () => [{ localService: true, name: 'Test', lang: 'zh-CN', voiceURI: 'demo' }],
          speak: (u) => {
            log.spoken.push(u.text)
            u.onstart?.()
            setTimeout(() => u.onend?.(), 35)
          },
          cancel: () => {
            log.stops++
          },
          speaking: false,
          pending: false,
          paused: false,
        },
      })
      const a = chat ? 'data-message-author-role' : 'data-role'
      window.finish = () => document.querySelector('button[data-action=stop]')?.remove()
      document.querySelector('form button').onclick = () => {
        const main = document.querySelector('main')
        main.insertAdjacentHTML(
          'beforeend',
          '<div ' +
            a +
            '="user">用户问题永不朗读。</div><div ' +
            a +
            '="assistant"><div class="markdown"><span hidden>隐藏内容。</span><button>按钮文字。</button><span data-reasoning>推理。</span><p>第一句话。</p></div></div><button type="button" data-action="stop" data-testid="stop-button"></button>',
        )
      }
      window.next = () => {
        Array.from(document.querySelectorAll('main .markdown'))
          .at(-1)
          .insertAdjacentHTML('beforeend', '<p>第二句话。</p>')
      }
    }, isGPT)
    const button = (name) => page.getByRole('button', { name, exact: true })
    const flag = (name) => page.getByRole('checkbox', { name, exact: true })
    const send = () => button('Send').click()
    const close = () => button('完成').click()
    const open = () => button('界面设置').click()
    const accept = async (name) => {
      await flag(name).click()
      await button('我已了解，继续').click()
      assert(await flag(name).isChecked())
    }
    const stats = () => page.evaluate(() => window.results)
    await page.addScriptTag({ content: code })
    await button('界面设置').waitFor()
    await send()
    await page.waitForTimeout(170)
    assert.deepEqual((await stats()).spoken, [])
    await page.evaluate(() => window.finish())
    await open()
    await flag('允许当前页面适配').click()
    await button('取消').click()
    assert.equal(await flag('允许当前页面适配').isChecked(), false)
    await accept('允许当前页面适配')
    await flag('本次启用').check()
    await accept('自动朗读新回复')
    await accept('边生成边朗读')
    await accept('本地简短应答')
    // Select a tiny, anonymous 10 ms PCM buffer made by this test. It is never a microphone recording.
    const wav = Buffer.alloc(364)
    wav.write('RIFF')
    wav.writeUInt32LE(356, 4)
    wav.write('WAVEfmt ', 8)
    wav.writeUInt32LE(16, 16)
    wav.writeUInt16LE(1, 20)
    wav.writeUInt16LE(1, 22)
    wav.writeUInt32LE(16000, 24)
    wav.writeUInt32LE(32000, 28)
    wav.writeUInt16LE(2, 32)
    wav.writeUInt16LE(16, 34)
    wav.write('data', 36)
    wav.writeUInt32LE(320, 40)
    const pack = JSON.stringify({ version: 1, clips: { '我在。': wav.toString('base64') } })
    const chosen = page.waitForEvent('filechooser')
    await button('选择本地应答包').click()
    const fixture = join(folder, 'test.jvpack')
    await writeFile(fixture, pack)
    await (await chosen).setFiles(fixture)
    await page.getByText('1 条', { exact: true }).waitFor()
    await button('移除应答包').click()
    await page.getByText('0 条', { exact: true }).waitFor()
    await flag('本地简短应答').uncheck()
    await flag('状态日志面板').check()
    await flag('独立仪表面板').check()
    await flag('组合拖动面板').check()
    await close()
    await button('界面设置').waitFor()
    await page.waitForTimeout(200)
    const anchor = page.locator('[data-jarvis-overlay]')
    const panel = anchor.locator('[data-jv-panel=console]')
    const aux = anchor.locator('[data-jv-panel=instruments]')
    const journal = anchor.locator('[data-jv-panel=journal]')
    await journal.waitFor()
    await button('折叠日志').click()
    await button('展开日志').click()
    const b = await panel.boundingBox(),
      c = await aux.boundingBox()
    assert.equal(b.x, c.x)
    assert.ok(Math.abs(b.y + b.height + 8 - c.y) < 1)
    const grip = await panel.locator('.jv-grip').boundingBox()
    await page.mouse.move(grip.x + 10, grip.y + 7)
    await page.mouse.down()
    await page.mouse.move(24, 148, { steps: 6 })
    await page.mouse.up()
    await page.waitForTimeout(240)
    assert.equal((await panel.boundingBox()).x, 8)
    assert.equal((await aux.boundingBox()).x, 8)
    assert.equal((await journal.boundingBox()).x, 8)
    assert.equal((await stats()).spoken.length, 0)
    await send()
    await page.waitForFunction(() => window.results.spoken.length === 1)
    assert(await page.locator('button[data-action=stop]').isVisible())
    await page.evaluate(() => window.next())
    await page.waitForFunction(() => window.results.spoken.length === 2)
    await page.evaluate(() => window.finish())
    await page.waitForTimeout(820)
    assert.deepEqual(
      (await stats()).spoken.map((x) => x.trim()),
      ['第一句话。', '第二句话。'],
    )
    await journal.getByText('开始播报', { exact: true }).first().waitFor()
    assert.doesNotMatch(await journal.innerText(), /第一句|第二句|问题/)
    await button('清空日志').click()
    assert.equal(await journal.locator('li').count(), 0)
    await page.evaluate(() => {
      const modal = document.createElement('div')
      modal.role = 'menu'
      modal.textContent = 'native'
      document.body.append(modal)
    })
    await panel.waitFor({ state: 'hidden' })
    await page.evaluate(() => document.querySelector('[role=menu]').remove())
    await panel.waitFor()
    await send()
    await page.waitForFunction(() => window.results.spoken.length === 3)
    await page.evaluate(() => {
      history.pushState({}, '', '/other')
      window.next()
    })
    await page.waitForTimeout(700)
    await open()
    assert.equal(await flag('本次启用').isChecked(), false)
    assert.equal(await flag('允许当前页面适配').isChecked(), false)
    await close()
    await panel.waitFor()
    await button('界面设置').waitFor({ state: 'visible' })
    await page.addScriptTag({ content: code })
    await anchor.waitFor({ state: 'detached' })
    const record = await stats()
    assert.equal(record.grants, 0)
    assert.equal(record.captured, 0)
    assert.equal(record.requests, 0)
    assert.equal(record.spoken.length, 3)
    assert.doesNotMatch(
      JSON.stringify(record.store),
      /用户问题|第一句|第二句|pageAccess|streamRead|autoRead|cloudTts|chatgpt|fixture|localReply|jvpack|我在。|V01|开始播报/,
    )
    assert.equal(await page.evaluate(() => localStorage.length), 0)
    assert.deepEqual(problems, [])
    console.info(
      'PASS ' +
        (isGPT ? 'ChatGPT' : 'generic') +
        ' fixture: consent, no history, streaming, safe layout, URL revocation, unload, zero mic and network calls',
    )
    // Test the adapter alone with synthetic controls. No text is sent to a real site.
    await page.addScriptTag({ content: sites })
    const verify = await page.evaluate((chat) => {
      const site = testPages.selectors(chat)
      let submitted = 0
      const send = document.querySelector('form button')
      send.onclick = () => {
        submitted++
      }
      window.finish()
      const box = document.querySelector('textarea')
      box.value = 'old'
      const overwrite = testPages.fill(site, 'new')
      const before = box.value
      box.value = ''
      const fill = testPages.fill(site, 'new')
      const sentOnFill = submitted
      const sendOnce = testPages.perform(site, 'sendDraft', () => {})
      send.after(send.cloneNode(true))
      const sendTwice = testPages.perform(site, 'sendDraft', () => {})
      return { overwrite, before, fill, value: box.value, sentOnFill, sendOnce, sendTwice, submitted }
    }, isGPT)
    assert.deepEqual(verify, {
      overwrite: false,
      before: 'old',
      fill: true,
      value: 'new',
      sentOnFill: 0,
      sendOnce: true,
      sendTwice: false,
      submitted: 1,
    })
    await page.close()
  }
} finally {
  await ctx?.close()
  await rm(folder, { recursive: true, force: true })
}
