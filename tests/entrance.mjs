// CHROMIUM_PATH=/path/to/chromium node tests/entrance.mjs
// Isolated markup only. No network, account, active model, or microphone.
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

const code = (
  await build({
    stdin: {
      contents: `export { dshEntrance } from './src/entrance'
      export { defaults, performanceMode } from './src/settings'
      export { pageAdapter } from './src/web/adapter'`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    format: 'iife',
    globalName: 'fixture',
    write: false,
  })
).outputFiles[0].text
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 830 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/*', (r) => {
    errors.push('network')
    return r.abort()
  })
  await page.setContent(`<style>
  body {background:#07131c;color:#d5f5ff;font:16px/24px monospace}
  p {margin:0;width:390px;overflow-wrap:anywhere}
  </style>
  <section data-conversation-content data-conversation-variant="main">
    <article data-chat-flow>
      <div data-chat-flow-kind="assistant-step"><div><p>old</p></div></div>
      <div data-conversation-variant="embedded"><div data-chat-flow-kind="assistant-step"><div data-streaming="true"><p>embedded</p></div></div></div>
      <div data-chat-flow-kind="user"><div data-streaming="true"><p>question</p></div></div>
      <div data-chat-flow-kind="assistant-step" data-chat-group-part="reasoning"><div data-streaming="true"><p>private</p></div></div>
      <div data-chat-flow-kind="assistant-step"><div data-streaming="true"><div>
        <div data-variant="think"><span data-streaming="true">private</span><p>hidden</p></div>
        <div><p id="fresh">one<br>two<br>three</p></div>
        <div data-tool><p>tool result</p></div><pre>code</pre>
      </div></div></div>
    </article>
  </section>
  <main><div data-role="assistant"><p class="markdown">old</p></div></main>
  <button type="button" data-testid="send-button">Local fixture</button>`)
  await page.addScriptTag({ content: code })
  page.setDefaultTimeout(4500)
  await page.evaluate(() => {
    window.opts = { ...fixture.defaults, speed: 0.5 }
    window.access = 0
    window.writes = 0
    window.protect = (root) => {
      const nodes = document.createTreeWalker(root, NodeFilter.SHOW_ALL)
      for (let n = root; n; n = nodes.nextNode()) {
        const blocked = () => {
          window.access++
          throw Error('unexpected content access')
        }
        for (const key of ['textContent', 'innerHTML', 'innerText', 'nodeValue', 'data'])
          Object.defineProperty(n, key, { get: blocked, configurable: true })
        Object.defineProperty(n, 'cloneNode', { value: blocked })
      }
    }
    const root = document.querySelector('section')
    protect(root)
    window.spy = new MutationObserver((m) => (window.writes += m.length))
    spy.observe(root, { subtree: true, childList: true, characterData: true, attributes: true })
    window.sweeps = () => document.getAnimations().filter((a) => a.id === 'jarvis-line-entrance')
    window.current = fixture.dshEntrance(() => opts)
    current.start()
    current.start()
  })
  const running = () => page.waitForFunction(() => window.sweeps().length === 1)
  const quiet = async () => {
    await page.waitForTimeout(100)
    assert.equal(await page.evaluate(() => sweeps().length), 0)
  }
  await running()
  const visuals = await page.evaluate(() => {
    const a = sweeps()[0]
    a.pause()
    const el = a.effect.target
    const duration = a.effect.getTiming().duration
    const rows = []
    for (const t of [1 / 6, 3 / 6, 5 / 6]) {
      a.currentTime = duration * t
      rows.push(getComputedStyle(el).backgroundPositionY.split(',')[0])
    }
    const style = getComputedStyle(el)
    return {
      target: el.id,
      rows,
      opacity: style.opacity,
      filter: style.filter,
      transform: style.transform,
      layers:
        style.backgroundImage.includes('linear-gradient') &&
        style.backgroundImage.includes('radial-gradient'),
      added: window.writes,
    }
  })
  assert.deepEqual(visuals, {
    target: 'fresh',
    rows: ['15px', '39px', '63px'],
    opacity: '1',
    filter: 'none',
    transform: 'none',
    layers: true,
    added: 0,
  })
  await page.evaluate(() => {
    spy.disconnect()
    const node = document.querySelector('#fresh')
    const prior = sweeps()[0]
    prior.finish()
    node.lastChild.appendData('x'.repeat(68))
  })
  await page.waitForFunction(
    () =>
      sweeps().length === 1 &&
      parseFloat(getComputedStyle(sweeps()[0].effect.target).backgroundPositionY) > 63,
  )
  await page.evaluate(() => window.dispatchEvent(new Event('blur')))
  await quiet()
  await page.evaluate(() => current.start())
  await running()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await quiet()
  await page.evaluate(() => current.start())
  await quiet()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.evaluate(() => {
    Object.assign(opts, fixture.performanceMode)
    current.start()
  })
  await quiet()
  await page.evaluate(() => {
    Object.assign(opts, fixture.defaults)
    current.start()
  })
  await running()
  await page.evaluate(() => {
    opts.stream = false
    current.start()
  })
  await quiet()
  await page.evaluate(() => {
    opts.stream = true
    current.start()
  })
  await running()
  await page.evaluate(() => {
    current.dispose()
    current.start()
  })
  await quiet()
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.querySelector('#fresh')).backgroundImage),
    'none',
  )

  // A real Playwright click arms the browser adapter only in this local fixture.
  await page.evaluate(() => {
    const noop = () => {}
    window.link = fixture.pageAdapter().connect(
      {
        status: noop,
        scan: noop,
        onSwitch: noop,
        read: () => {
          window.access++
        },
        canRead: () => false,
      },
      () => opts,
      noop,
    )
    window.insert = () => {
      const host = document.querySelector('main')
      const user = document.createElement('div')
      user.dataset.role = 'user'
      const reply = document.createElement('div')
      reply.dataset.role = 'assistant'
      const p = document.createElement('p')
      p.className = 'markdown'
      p.id = 'reply'
      p.append('New message')
      reply.append(p)
      protect(reply)
      host.append(user, reply)
    }
  })
  const send = () => page.click('button[data-testid="send-button"]')
  await send()
  await page.evaluate(() => insert())
  await quiet()
  await page.evaluate(() => {
    opts.pageAccess = true
    link.syncAccess()
  })
  await quiet()
  await send()
  await page.evaluate(() => insert())
  await running()
  assert(
    await page.evaluate(
      () => sweeps()[0].effect.target === document.querySelector('main').lastChild.firstChild,
    ),
  )
  await page.evaluate(() => {
    opts.pageAccess = false
    link.syncAccess()
    link.dispose()
  })
  await quiet()
  assert.equal(await page.evaluate(() => window.access), 0)
  assert.deepEqual(errors, [])
  console.info(
    'PASS line positions, glow layers, wrapping, DSH filters, web grants, no content access or host mutations, teardown',
  )
} finally {
  await browser.close()
}
