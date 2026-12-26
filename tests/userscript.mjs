// Verify the distributable itself, with synthetic page markup and GM APIs.
// No request, microphone, browser profile, website or local service is used.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const version = JSON.parse(await readFile('package.json', 'utf8')).version
const code = await readFile('dist/jarvis-hud-' + version + '.user.js', 'utf8')
const [header, body] = code.split('// ==/UserScript==')
assert.ok(header.startsWith('// ==UserScript==\n') && body)
const field = (name) =>
  header
    .split('\n')
    .filter((line) => line.split(/\s+/)[1] === '@' + name)
    .map((line) => line.split(/\s+/).slice(2).join(' '))
const sites = ['https://chatgpt.com', 'https://chat.openai.com']
assert.deepEqual(field('version'), [version])
assert.deepEqual(
  field('match'),
  sites.map((site) => site + '/*'),
)
assert.deepEqual(field('grant').sort(), [
  'GM_deleteValue',
  'GM_getValue',
  'GM_registerMenuCommand',
  'GM_setValue',
])
for (const [key, value] of Object.entries({
  license: 'MIT',
  sandbox: 'DOM',
  noframes: '',
  'run-at': 'document-idle',
  updateURL: 'none',
  downloadURL: 'none',
})) {
  assert.deepEqual(field(key), [value], key)
}
assert.doesNotMatch(header, /@(?:require|connect|include|resource|icon)\b/)
assert.doesNotMatch(body, /\bimport\s*\(|unsafeWindow|GM_xmlhttpRequest|\.clipboard\b|\.geolocation\b/)
assert.equal((body.match(/\bfetch\s*\(/g) ?? []).length, 1)
const notices = body.replace(/^\/\/ /gm, '')
for (const id of ['', 'three', 'react', 'react-dom', 'scheduler']) {
  const license = await readFile(id ? 'node_modules/' + id + '/LICENSE' : 'LICENSE', 'utf8')
  assert.ok(notices.includes(license.replaceAll('\r\n', '\n').trim()), 'Missing license ' + id)
}

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
try {
  for (const origin of [...sites, 'https://example.invalid']) {
    const page = await browser.newPage({
      viewport: { width: 1360, height: 840 },
      reducedMotion: 'reduce',
      offline: true,
    })
    page.setDefaultTimeout(process.env.CI ? 45000 : 10000)
    const faults = []
    page.on('pageerror', (e) => faults.push(e.name))
    const url = origin + '/c/synthetic'
    await page.route('**/*', (route) => {
      if (route.request().url() === url && route.request().isNavigationRequest())
        return route.fulfill({
          contentType: 'text/html;charset=utf-8',
          body: '<!doctype html><main>Test</main><textarea placeholder="host"></textarea><iframe srcdoc="nested"></iframe>',
        })
      faults.push(route.request().resourceType())
      return route.abort()
    })
    await page.goto(url)
    await page.evaluate(() => {
      const log = (window.audit = {
        menus: 0,
        reads: [],
        writes: [],
        erased: [],
        data: {},
        calls: [],
        blocked: [],
        mounts: [],
      })
      const block = (name) => () => {
        log.blocked.push(name)
        throw Error('unapproved')
      }
      window.GM_registerMenuCommand = (name, activate) => {
        log.menus++
        window.toggleHUD = activate
      }
      window.GM_getValue = (k) => {
        log.reads.push(k)
        return log.data[k]
      }
      window.GM_setValue = (k, v) => {
        log.writes.push(k)
        log.data[k] = v
      }
      window.GM_deleteValue = (k) => {
        log.erased.push(k)
        delete log.data[k]
      }
      Object.defineProperty(navigator, 'mediaDevices', {
        value: {
          getUserMedia: block('mic'),
          getDisplayMedia: block('screen'),
          enumerateDevices: block('devices'),
        },
      })
      Object.defineProperty(navigator, 'sendBeacon', { value: block('beacon') })
      Object.defineProperty(window, 'localStorage', { get: block('page storage') })
      Object.defineProperty(window, 'speechSynthesis', { value: { speak: block('speech') } })
      window.WebSocket = class {
        constructor() {
          block('socket')()
        }
      }
      // Only an explicit synthetic pairing is allowed to reach this stub.
      window.fetch = async (url, init) => {
        const ok =
          window.authorized &&
          url === 'http://127.0.0.1:17861/v1/status' &&
          init.method === 'POST' &&
          init.credentials === 'omit' &&
          init.redirect === 'error' &&
          init.referrerPolicy === 'no-referrer' &&
          init.body === '{}' &&
          init.headers.Authorization === 'Bearer ' + 'X'.repeat(43)
        log.calls.push(!!ok)
        if (!ok) throw Error('unapproved')
        return new Response(JSON.stringify({ asr: null, tts: null, remoteAsr: false, remoteTts: false }), {
          headers: { 'Content-Type': 'application/json' },
        })
      }
      // Make the shadow root inspectable only in this fixture.
      const attach = Element.prototype.attachShadow
      Element.prototype.attachShadow = function (init) {
        log.mounts.push(init.mode)
        return attach.call(this, { ...init, mode: 'open' })
      }
    })
    const stats = () => page.evaluate(() => window.audit)
    const toggle = () => page.evaluate(() => window.toggleHUD())
    const button = (name) => page.getByRole('button', { name, exact: true })
    const flag = (name) => page.getByRole('checkbox', { name, exact: true })
    const root = page.locator('[data-jarvis-overlay]')
    await page.addScriptTag({ content: code })
    await page.waitForTimeout(150)
    assert.deepEqual(await stats(), {
      menus: sites.includes(origin) ? 1 : 0,
      reads: [],
      writes: [],
      erased: [],
      data: {},
      calls: [],
      blocked: [],
      mounts: [],
    })
    assert.equal(await root.count(), 0)
    const child = page.frames()[1]
    await child.evaluate(() => (window.GM_registerMenuCommand = () => (window.nested = true)))
    await child.addScriptTag({ content: code })
    assert.equal(await child.evaluate(() => !!window.nested), false)
    if (!sites.includes(origin)) {
      assert.deepEqual(faults, [])
      await page.close()
      continue
    }
    await toggle()
    await button('界面设置').waitFor()
    assert.equal(await root.count(), 1)
    assert.deepEqual((await stats()).mounts, ['closed'])
    assert.equal(await page.evaluate(() => typeof window.__jvOverlay), 'undefined')
    await button('界面设置').click()
    await flag('HUD 背景').uncheck()
    await button('复位全部面板').click()
    const first = await stats()
    assert.deepEqual(first.calls, [])
    assert.deepEqual(first.blocked, [])
    assert.deepEqual(first.reads.sort(), ['dsh.jarvis.layout.v1', 'dsh.jarvis.visual.v1'])
    assert.deepEqual(first.erased, ['dsh.jarvis.layout.v1'])
    assert.deepEqual(Object.keys(first.data), ['dsh.jarvis.visual.v1'])
    assert.equal(JSON.parse(first.data['dsh.jarvis.visual.v1']).hud, false)
    await toggle()
    await root.waitFor({ state: 'detached' })
    await toggle()
    await button('界面设置').click()
    assert.equal(await flag('HUD 背景').isChecked(), false)
    assert.equal(await flag('本次启用').isChecked(), false)
    assert.equal(await flag('允许当前页面适配').isChecked(), false)
    await flag('本次启用').check()
    await button('连接本机服务').click()
    await button('取消').click()
    assert.deepEqual((await stats()).calls, [])
    if (origin === sites[0]) {
      await button('连接本机服务').click()
      await page.evaluate(() => (window.authorized = true))
      page.once('dialog', (dialog) => dialog.accept('X'.repeat(43)))
      await button('我已了解，继续').click()
      await button('断开本机服务').click()
      await page.evaluate(() => (window.authorized = false))
    }
    await button('移除本页叠加').click()
    await root.waitFor({ state: 'detached' })
    await toggle()
    await button('界面设置').click()
    assert.equal(await flag('本次启用').isChecked(), false)
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')))
    await root.waitFor({ state: 'detached' })
    const final = await stats()
    assert.deepEqual(final.calls, origin === sites[0] ? [true] : [])
    assert.deepEqual(final.blocked, [])
    assert.equal(final.menus, 1)
    assert.doesNotMatch(
      JSON.stringify(final.data),
      /X{12}|chatgpt|synthetic|pageAccess|pairing|offlineAsr|remoteAsr|autoRead|cloudTts/,
    )
    assert.deepEqual(faults, [])
    await page.close()
  }
  console.info(
    'PASS userscript: metadata, notices, manual GM menu, top-level origins, isolated preferences, silent until mock pairing, unload',
  )
} finally {
  await browser.close()
}
