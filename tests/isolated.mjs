// A disposable about:blank page. Load the exact release factory, never src/.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

function fixture(React, dom, createRoot) {
  const forbidden = []
  const block = (name) =>
    function () {
      forbidden.push(name) // record API names only
      throw Error('Blocked in test: ' + name)
    }
  for (const key of [
    'fetch',
    'XMLHttpRequest',
    'WebSocket',
    'EventSource',
    'WebTransport',
    'RTCPeerConnection',
    'Worker',
    'SharedWorker',
    'SpeechRecognition',
    'webkitSpeechRecognition',
    'MediaRecorder',
    'showOpenFilePicker',
    'showDirectoryPicker',
    'showSaveFilePicker',
  ])
    window[key] = block(key)
  for (const key of ['sendBeacon', 'getUserMedia', 'webkitGetUserMedia']) navigator[key] = block(key)
  document.execCommand = block('execCommand')
  for (const key of ['clipboard', 'geolocation', 'mediaDevices'])
    Object.defineProperty(navigator, key, { get: block(key) })
  Object.defineProperty(window, 'speechSynthesis', {
    value: { speak: block('speak'), getVoices: block('getVoices') },
  })

  const modules = { react: React, 'react-dom': dom }
  let plugin
  window.__ModuleLoader__ = {
    load({ factory }) {
      plugin = factory((id) => modules[id])
    },
  }
  window.install = (fail = false) => {
    const slots = new Map(),
      tokens = new Map(),
      effects = [],
      subscriptions = new Set()
    const source = (data) => ({
      getSnapshot: () => data,
      subscribe(fn) {
        subscriptions.add(fn)
        return () => subscriptions.delete(fn)
      },
    })
    const events = { revision: 0 }
    const binding = {
      sessionId: 'sample',
      session: {
        ...source({ sessionId: 'sample', openState: 'open', subagent: null }),
        prompt: block('prompt'),
      },
      eventSource: source(events),
    }
    let reached = false
    plugin.apply({
      get: (id) =>
        id === 'shortcuts'
          ? {
              platform: 'macos',
              describeBinding: ({ code }) => ({ conflicts: code === 'KeyH' && window.taken ? ['host'] : [] }),
            }
          : undefined,
      effect: (setup) => effects.push(setup()),
      sessions: { binding: () => binding, retainInfo: () => source({ retainedBy: { mainView: 1 } }) },
      theme: {
        overrideTokens(id, values) {
          tokens.set(id, values)
          return () => {
            if (tokens.get(id) === values) tokens.delete(id)
          }
        },
      },
      slots: {
        spec: () => undefined,
        inject(_, start) {
          const result = start()
          const stack = typeof result === 'function' ? [result] : [...result]
          const stop = () => {
            while (stack.length) stack.pop()()
          }
          effects.push(stop)
          return stop
        },
        register({ id, name }, component) {
          if (name === 'settings.section') {
            reached = true
            if (fail) throw Error('Simulated registration failure')
          }
          slots.set(id, { component, name })
          return () => slots.delete(id)
        },
      },
    })
    const root = createRoot(document.querySelector('main'))
    const renderSlot = (name) =>
      [...slots]
        .filter(([, s]) => s.name === name)
        .map(([key, s]) =>
          React.createElement(s.component, { key, renderSlot, sessionId: 'sample', useAccess: () => true }),
        )
    if (!fail)
      root.render(['shell.overlay', 'conversation.input.overlay', 'settings.section'].flatMap(renderSlot))
    window.stream = () => {
      events.revision++
      events.change = {
        kind: 'append',
        entries: [
          { event: { type: 'turn/start', data: { turn: 1 } } },
          { type: 'transient', event: { type: 'assistant/live-chunk', data: { turn: 1 } } },
        ],
      }
      for (const fn of subscriptions) fn()
    }
    window.stats = () => [reached, slots.size, tokens.size, subscriptions.size, forbidden]
    window.uninstall = () => {
      root.unmount()
      while (effects.length) effects.pop()()
    }
  }
}

const host = await build({
  stdin: {
    contents:
      '(' + fixture + ')(require("react"),require("react-dom"),require("react-dom/client").createRoot)',
    resolveDir: fileURLToPath(new URL('../', import.meta.url)),
  },
  bundle: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const client = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'],
})
try {
  const ctx = await browser.newContext({
    offline: true,
    serviceWorkers: 'block',
    viewport: { width: 1440, height: 900 },
  })
  const unexpected = []
  await ctx.route('**/*', (route) => {
    unexpected.push(route.request().resourceType())
    return route.abort()
  })
  const page = await ctx.newPage()
  page.on('pageerror', (error) => unexpected.push(error.name))
  // Hosted macOS runners rasterize WebGL in software. An 8 s click timeout
  // also charges the time spent waiting for a previous GL frame to finish.
  page.setDefaultTimeout(process.env.CI ? 45000 : 12000)
  await page.setContent('<main style="width:760px"></main>')
  await page.addScriptTag({ content: host.outputFiles[0].text })
  await page.addScriptTag({ content: client })
  const stats = () => page.evaluate(() => window.stats())
  const button = (name) => page.getByRole('button', { name, exact: true })
  const flag = (name) => page.getByRole('checkbox', { name, exact: true })
  const canvases = (n) =>
    page.waitForFunction((n) => document.querySelectorAll('[data-jv-back] canvas').length === n, n)
  const clean = [true, 0, 0, 0, []]
  await page.evaluate(() => window.install())
  await canvases(3)
  await page.getByText('等待输入', { exact: true }).waitFor()
  assert.equal(await flag('本次启用').isChecked(), false)
  assert.deepEqual(await stats(), [true, 5, 1, 3, []])
  await page.evaluate(() => {
    window.taken = true
  })
  await page.keyboard.press('Control+Meta+h')
  assert.equal(await page.locator('[data-jarvis-hud]').count(), 1)
  await page.evaluate(() => {
    window.taken = false
  })
  await page.keyboard.press('Control+Meta+h')
  await canvases(0)
  await page.keyboard.press('Control+Meta+h')
  await canvases(3)
  await button('折叠并停止语音').click()
  await button('展开全息面板').click()
  await button('环形菜单').click()
  const orbit = page.getByRole('group', { name: '环形快捷操作' })
  await orbit.waitFor()
  await page.keyboard.press('ArrowRight')
  assert.equal(await orbit.locator(':focus').textContent(), '电影')
  await page.keyboard.press('Escape')
  await orbit.waitFor({ state: 'detached' })
  await button('环形菜单').click()
  await orbit.getByRole('button', { name: '仪表', exact: true }).click()
  assert.equal(await flag('独立仪表面板').isChecked(), true)
  // Wait for the new panel's first measurement after the settings change.
  await page.locator('[data-jv-panel=instruments]:not([inert])').waitFor({ state: 'visible' })
  await button('扫描').click()
  await page.evaluate(() => window.stream())
  await page.getByText('正在回复', { exact: true }).waitFor()
  await flag('特效总开关').uncheck()
  await canvases(2)
  await flag('特效总开关').check()
  await canvases(3)
  await button('预览全屏扫描').click()
  await flag('启用皮肤').uncheck()
  await canvases(0)
  assert.deepEqual(await stats(), [true, 5, 0, 0, []])
  await flag('启用皮肤').check()
  await canvases(3)
  await page.evaluate(() => window.uninstall())
  assert.deepEqual(await stats(), clean)
  assert.equal(
    await page.locator('style,canvas,[data-jv-back],.jv,body > :not(main,script),main > *').count(),
    0,
  )
  await page.evaluate(() => window.install(true))
  assert.deepEqual(await stats(), clean, 'Rollback must precede host disposal')
  await page.evaluate(() => window.uninstall())
  assert.deepEqual(await stats(), clean)
  assert.deepEqual(unexpected, [])
  console.log('PASS isolated lib/client.js: visual controls, scan, zero blocked calls, unload, slot rollback')
} finally {
  await browser.close()
}
