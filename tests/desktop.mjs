// Desktop interaction contracts. Chromium supplies trusted keyboard events. All
// HTML, preference storage and speech facades are local, including on CI runners.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const code = await readFile('dist/browser/overlay.js', 'utf8')
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  headless: true,
  args: ['--mute-audio', '--disable-webgl', '--no-sandbox'],
})
const errors = []
try {
  for (const [family, hint] of [
    ['windows', 'Windows'],
    ['mac', 'macOS'],
    [process.platform === 'win32' ? 'windows' : process.platform === 'darwin' ? 'mac' : 'classic', null],
  ]) {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 900 },
      deviceScaleFactor: family === 'mac' ? 2 : 1.25,
    })
    page.setDefaultTimeout(process.env.CI ? 30000 : 15500)
    const site = 'https://fixture.invalid/'
    await page.route('**/*', (route) => {
      if (route.request().url() === site && route.request().isNavigationRequest())
        return route.fulfill({
          contentType: 'text/html; charset=utf-8',
          body: '<!doctype html><body tabindex="-1"><textarea></textarea><div contenteditable="true"></div><div class="xterm" tabindex="0"></div><div role="menu" hidden>Menu</div></body>',
        })
      errors.push('unexpected request')
      return route.abort()
    })
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(site)
    await page.evaluate((hint) => {
      if (hint) Object.defineProperty(navigator, 'userAgentData', { value: { platform: hint } })
      const attach = Element.prototype.attachShadow
      Element.prototype.attachShadow = function (init) {
        return attach.call(this, { ...init, mode: 'open' })
      }
      const data = (window.db = { 'dsh.jarvis.visual.v1': JSON.stringify({ reactor: false, sound: false }) })
      window.chrome ??= {}
      window.chrome.storage = {
        local: {
          get: async () => ({ ...data }),
          set: async (obj) => Object.assign(data, obj),
          remove: async (k) => delete data[k],
        },
      }
      window.mics = 0
      Object.defineProperty(navigator, 'mediaDevices', {
        value: {
          getUserMedia: async () => {
            window.mics++
            throw new Error('not requested')
          },
        },
      })
      window.SpeechRecognition = class {
        processLocally = false
        static async available() {
          return 'available'
        }
        start() {
          window.mics++
        }
      }
      window.voices = 0
      const speech = new EventTarget()
      speech.getVoices = () => {
        window.voices++
        return [
          { localService: true, voiceURI: 'TEST-CN', name: 'Mock', lang: 'zh-Hans-CN' },
          { localService: false, voiceURI: 'REMOTE', name: 'Remote', lang: 'zh-CN' },
        ]
      }
      Object.defineProperty(window, 'speechSynthesis', { value: speech })
    }, hint)
    const inject = () => page.addScriptTag({ content: code })
    await inject()
    const hud = page.locator('[data-jarvis-hud]')
    const trigger = page.locator('button[aria-label="界面设置"]')
    const capture = page.locator('[data-jv-capture="hudKey"]')
    const modal = page.locator('.jv-options[open]')
    const key = family === 'mac' ? 'Control+Meta+' : family === 'windows' ? 'Control+Alt+' : 'Alt+Shift+'
    const press = (k) => page.keyboard.press(key + k)
    const focus = () => page.locator('body').focus()
    await hud.waitFor()
    assert.equal(await trigger.evaluate((el) => el.closest('.jv-panel').dataset.jvOs), family)
    assert.ok(
      (await trigger.getAttribute('title')).includes(
        family === 'mac' ? '⌃⌘L' : family === 'windows' ? 'Ctrl+Alt+L' : 'Alt+Shift+L',
      ),
    )
    for (const selector of ['textarea', '[contenteditable]', '.xterm']) {
      await page.locator(selector).focus()
      await press('h')
      assert.equal(await hud.count(), 1)
    }
    await focus()
    await page.evaluate(() => window.dispatchEvent(new CompositionEvent('compositionstart')))
    await press('h')
    assert.equal(await hud.count(), 1)
    await page.evaluate(() => window.dispatchEvent(new CompositionEvent('compositionend')))
    await page.locator('[role=menu]').evaluate((el) => (el.hidden = false))
    await press('h')
    assert.equal(await hud.count(), 1)
    await page.locator('[role=menu]').evaluate((el) => (el.hidden = true))
    if (family === 'windows') {
      await page.keyboard.press('Control+AltRight+h')
      assert.equal(await hud.count(), 1)
    }
    await press('h')
    await hud.waitFor({ state: 'detached' })
    await press('h')
    await hud.waitFor()
    await press('j')
    await press(family === 'classic' ? 'w' : 'u')
    await press('m')
    assert.equal(await page.evaluate(() => JSON.parse(db['dsh.jarvis.visual.v1']).muted), true)
    await press('m')
    await press('l')
    await modal.waitFor()
    assert.equal(await page.evaluate(() => window.voices), 0)
    assert.equal(await page.evaluate(() => window.mics), 0)
    await page.getByRole('button', { name: '快捷键', exact: true }).click()
    await capture.click()
    await page.keyboard.press('Escape')
    assert.equal(await modal.count(), 1)
    assert.equal(await capture.getAttribute('aria-pressed'), 'false')
    await capture.click()
    await press('m')
    await page.getByText(/已用于另一项操作/).waitFor()
    await press('8')
    assert.match(await capture.innerText(), /8$/)
    await page.locator('.jv-key-row').first().getByText('清除').click()
    assert.match(await capture.innerText(), /未设置/)
    await page.locator('.jv-key-row').first().getByText('还原').click()
    assert.match(await capture.innerText(), /H$/)
    await capture.click()
    await press('8')
    await page.keyboard.press('Escape')
    await modal.waitFor({ state: 'detached' })
    // A dismissed dialog releases the inert panel on the next safe layout.
    // A toolbar click while the panel is unavailable would reopen settings.
    await trigger.waitFor({ state: 'visible' })
    await focus()
    await press('h')
    assert.equal(await hud.count(), 1)
    await press('8')
    await hud.waitFor({ state: 'detached' })
    await press('8')
    await hud.waitFor()
    await inject()
    await trigger.waitFor({ state: 'detached' })
    await inject()
    await trigger.waitFor()
    await focus()
    await press('8')
    await hud.waitFor({ state: 'detached' })
    await press('8')
    await trigger.focus()
    await page.keyboard.press('Enter')
    await modal.waitFor()
    await page.getByRole('button', { name: '语音与权限' }).click()
    await page.getByRole('checkbox', { name: '本次启用' }).check()
    await page.getByRole('button', { name: '刷新音色' }).click()
    assert.equal(await page.locator('option[value="TEST-CN"]').count(), 1)
    assert.equal(await page.locator('option[value="REMOTE"]').count(), 0)
    await page.getByRole('button', { name: '检查本地识别' }).click()
    await modal
      .getByText(/本地识别可用/)
      .first()
      .waitFor()
    assert.equal(await page.evaluate(() => window.mics), 0)
    assert.doesNotMatch(
      await page.evaluate(() => JSON.stringify(db)),
      /TEST-CN|REMOTE|Windows|macOS|cloudAsr|cloudTts/,
    )
    await page.getByRole('button', { name: '完成', exact: true }).click()
    await modal.waitFor({ state: 'detached' })
    await page.waitForFunction(
      () =>
        document
          .querySelector('[data-jarvis-overlay]')
          ?.shadowRoot?.activeElement?.getAttribute('aria-label') === '界面设置',
    )
    await inject()
    await trigger.waitFor({ state: 'detached' })
    await page.close()
    assert.deepEqual(errors, [])
    console.log(
      'PASS',
      hint || 'native ' + family,
      'keyboard, focus, IME, binding migration, audio preferences and cleanup',
    )
  }
} finally {
  await browser.close()
}
