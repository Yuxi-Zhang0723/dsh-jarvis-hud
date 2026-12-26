// Chromium simulations, not OS or hardware detection. The fixture stays offline,
// renders the plugin's real React components and has no voice or network bridge.
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

const app = await build({
  stdin: {
    loader: 'tsx',
    resolveDir: fileURLToPath(new URL('../', import.meta.url)),
    contents: `
      import React from 'react'
      import {createRoot} from 'react-dom/client'
      import {Panels} from './src/Panel'
      import {SettingsPage} from './src/SettingsPage'
      import {defaults} from './src/settings'
      import {systemKeys} from './src/keyboard'
      import controls from './src/controls.css'
      import skin from './src/skin.css'
      const root=createRoot(document.querySelector('main'))
      const state={settings:{...defaults,...systemKeys(window.profile),diagnostics:true,journal:true,grouped:true},
        status:'idle', layoutRevision:0, quick:false, journal:[], voice:{phase:'idle',wave:'none'}}
      const r={device:window.profile, scope:document, storage:{
        getItem:()=>window.saved ?? null, setItem:(key,value)=>window.saved=value, removeItem:()=>window.saved=null
      }, snapshot:()=>state,subscribe:()=>()=>{},fallback:m=>{throw Error(m)},
        voice:{samples:a=>a.fill(128)},stop:()=>window.stopped=true,hasBridge:()=>false,windowsDesktop:()=>window.profile==='windows',
        patch:changes=>{Object.assign(state.settings,changes);window.paint()},
      }
      window.changePhase=phase=>{state.voice.phase=phase;window.paint()}
      window.paint=(settings=false)=>root.render(<>
        <style>{skin + controls}</style>
        {settings?<SettingsPage runtime={r} state={state}/>:<Panels runtime={r} state={state}/>}
      </>)
      window.paint()
    `,
  },
  loader: { '.css': 'text' },
  bundle: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
try {
  for (const [profile, scale, width, height] of [
    ['windows', 1.25, 1536, 864],
    ['windows', 1.5, 1280, 720],
    ['mac', 2, 1280, 800],
  ]) {
    const page = await browser.newPage({
      offline: true,
      deviceScaleFactor: scale,
      viewport: { width, height },
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.setDefaultTimeout(4500)
    await page.setContent(`<!doctype html><style>
      body{margin:0; --dsh-frame-top-clearance:60px; --jv-opacity:.88;--jv-glow:1}
      [data-composer-card]{position:fixed;inset:auto 0 0;height:145px}
      #menu{position:fixed;inset:0 0 auto auto;width:225px;height:210px}
      main{width:min(100%,720px)}
    </style>
    <div data-composer-card><textarea aria-label="Composer"></textarea></div>
    <div role="menu" id="menu" hidden></div><main></main>`)
    await page.evaluate((profile) => (window.profile = profile), profile)
    await page.addScriptTag({ content: app.outputFiles[0].text })
    const panel = page.locator('[data-jv-panel=console]')
    const grip = panel.locator('.jv-grip')
    const settle = () =>
      page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
          ),
      )
    const fit = async () => {
      await settle()
      await panel.waitFor()
      const failures = await page.evaluate(() => {
        const areas = [...document.querySelectorAll('[data-composer-card],[role=combobox]')].map((n) =>
          n.getBoundingClientRect(),
        )
        const v = visualViewport
        return [...document.querySelectorAll('[data-jv-panel]:not([inert])')].flatMap((node) => {
          const b = node.getBoundingClientRect()
          const outside =
            b.left < v.offsetLeft + 7 ||
            b.top < v.offsetTop + 67 ||
            b.right > v.offsetLeft + v.width - 7 ||
            b.bottom > v.offsetTop + v.height - 7
          const overlap = areas.some(
            (a) =>
              b.left < a.right + 7 && b.right + 7 > a.left && b.top < a.bottom + 7 && b.bottom + 7 > a.top,
          )
          areas.push(b)
          return outside || overlap || node.scrollWidth > node.clientWidth + 1
            ? [
                {
                  id: node.dataset.jvPanel,
                  outside,
                  overlap,
                  box: b.toJSON(),
                  width: node.scrollWidth,
                  client: node.clientWidth,
                },
              ]
            : []
        })
      })
      assert.deepEqual(failures, [])
    }
    await fit()
    assert.equal(await panel.getAttribute('data-jv-os'), profile)
    const start = await panel.boundingBox()
    await grip.focus()
    await page.keyboard.press('Shift+ArrowLeft')
    await settle()
    assert.ok(Math.abs((await panel.boundingBox()).x - start.x + 32) < 1)
    assert.equal(await grip.evaluate((g) => getComputedStyle(g).outlineStyle), 'solid')
    await page.keyboard.press('Home')
    await settle()
    assert.ok(Math.abs((await panel.boundingBox()).x - start.x) < 1)
    const b = await grip.boundingBox()
    await page.mouse.move(b.x + 6, b.y + 8)
    await page.mouse.down()
    await page.mouse.move(45, 96, { steps: 4 })
    await page.evaluate(() => window.dispatchEvent(new Event('blur')))
    await page.mouse.up()
    await settle()
    assert.equal(await page.locator('[data-dragging]').count(), 0)
    assert.ok(Math.abs((await panel.boundingBox()).x - start.x) < 1)
    assert.equal(await page.evaluate(() => window.saved), null)
    // A committed drag persists across viewport changes; avoidance is temporary.
    await page.mouse.move(b.x + 6, b.y + 8)
    await page.mouse.down()
    await page.mouse.move(124, 110, { steps: 5 })
    await page.mouse.up()
    await fit()
    const saved = await page.evaluate(() => window.saved)
    assert.ok(JSON.parse(saved).console.x < 0.2)
    await page.evaluate(() => {
      const input = document.createElement('div')
      input.setAttribute('role', 'combobox')
      input.style.cssText = 'position:fixed;left:78px;top:95px;width:320px;height:77px'
      document.body.append(input)
    })
    await page.waitForFunction(() => {
      const p = document.querySelector('[data-jv-panel=console]').getBoundingClientRect()
      return p.x >= 405 || p.y >= 179
    })
    await fit()
    await page.evaluate(() => document.querySelector('[role=combobox]').remove())
    await page.evaluate(() => (document.querySelector('#menu').hidden = false))
    await panel.waitFor({ state: 'hidden' })
    await page.evaluate(() => (document.querySelector('#menu').hidden = true))
    await fit()
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1.5 })
    await fit()
    await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
    for (const zoom of [1.25, 1.5, 1]) {
      await page.evaluate((z) => (document.body.style.zoom = z), zoom)
      await fit()
    }
    await page.setViewportSize({ width: 320, height: 395 })
    await panel.locator('button[aria-label="展开全息面板"]').click()
    await fit()
    await page.waitForFunction(() => !!document.querySelector('[data-jv-panel=console][data-compact]'))
    await panel.hover()
    await page.mouse.wheel(0, 108)
    await page.waitForFunction(() => document.querySelector('[data-jv-panel=console]').scrollTop > 0)
    await fit()
    assert.ok(await panel.evaluate((n) => n.scrollTop > 0))
    await page.evaluate(() => window.changePhase('listening'))
    await page.waitForFunction(() => window.stopped)
    await page.evaluate(() => window.changePhase('idle'))
    await page.setViewportSize({ width, height })
    await fit()
    assert.equal(await page.evaluate(() => window.saved), saved)
    assert.equal(await panel.getAttribute('data-compact'), null)
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
    await fit()
    assert.ok(
      await panel.evaluate(
        (p) => getComputedStyle(p).backdropFilter === 'none' && getComputedStyle(p).opacity === '1',
      ),
    )
    await page.evaluate(() => {
      document.querySelector('[data-composer-card]').remove()
      window.paint(true)
    })
    const settings = page.locator('.jv-settings')
    await settings.waitFor()
    assert.equal(await settings.getAttribute('data-jv-os'), profile)
    assert.equal(
      await settings
        .locator('input[type=checkbox]')
        .first()
        .evaluate((n) => getComputedStyle(n).appearance),
      'auto',
    )
    await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' })
    for (const width of [720, 470, 320, 280]) {
      await page.setViewportSize({ width, height: 640 })
      await settle()
      assert.equal(await settings.evaluate((n) => n.scrollWidth > n.clientWidth + 1), false)
      assert.equal(
        await settings
          .locator('.jv-key-row')
          .evaluateAll((nodes) => nodes.some((n) => n.scrollWidth > n.clientWidth + 1)),
        false,
      )
    }
    const key = settings.locator('.jv-shortcut').first()
    await key.click()
    assert.equal(await key.getAttribute('aria-pressed'), 'true')
    assert.equal(await key.evaluate((n) => getComputedStyle(n).borderStyle), 'dashed')
    await page.keyboard.press('Escape')
    assert.equal(await key.getAttribute('aria-pressed'), 'false')
    assert.deepEqual(errors, [])
    await page.close()
  }
  console.log(
    'PASS layout: scaled CSS viewports, pinch, compact scrolling, menu and composer, grip keys, pointer cancellation, contrast and shortcut editor',
  )
} finally {
  await browser.close()
}
