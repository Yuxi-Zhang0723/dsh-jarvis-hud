// Synthetic scenes only. The probe reads the HUD's own test canvas and never loads a website.
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

const host = await build({
  stdin: {
    loader: 'tsx',
    resolveDir: fileURLToPath(new URL('../', import.meta.url)),
    contents: `
      import React from 'react'
      import {createRoot} from 'react-dom/client'
      import {Background} from './src/hud/Background'
      import {defaults} from './src/settings'
      import {sweep} from './src/hud/optics'
      import {Motion} from './src/hud/animation'
      const shadow = document.querySelector('main').attachShadow({mode:'closed'})
      const app = createRoot(shadow)
      window.draws = 0
      window.degraded = 0
      window.fatal = 0
      window.mode = () => shadow.querySelector('[data-jarvis-hud]')?.dataset.jvRenderer
      window.loseGL = () => shadow.querySelectorAll('canvas')[1].getContext('webgl2')
        .getExtension('WEBGL_lose_context').loseContext()
      const context = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function(kind,...args){
        if(window.fault===kind) return null
        if(window.fault==='throw' && kind==='webgl2') throw Error('Synthetic GL failure')
        return context.call(this,kind,...args)
      }
      const clear = CanvasRenderingContext2D.prototype.clearRect
      CanvasRenderingContext2D.prototype.clearRect = function(...args) {
        if(this.canvas===shadow.querySelector('canvas:last-child')) window.draws++
        return clear.apply(this,args)
      }
      window.paint = (props,settings={}) => app.render(
        <Background settings={{...defaults,...settings}} scan={0} {...props}
          onDegrade={()=>{window.degraded++}}
          onFailure={()=>{window.fatal++}} />
      )
      window.probe = () => {
        const canvases=[...shadow.querySelectorAll('canvas')]
        if(!canvases.length)return null
        const base=canvases[0]
        const {width:w,height:h}=base
        const ctx=base.getContext('2d')
        const centre=ctx.getImageData(w/2,h/2,1,1).data[3]
        const edge=ctx.getImageData(0,0,Math.ceil(w/8),h).data
        const pixels=edge.some((n,i)=>i%4===3&&n!==0)
        return {count:canvases.length,centre,pixels,opacity:Number(canvases[1].style.opacity),
          passive:canvases.every(c=>getComputedStyle(c).pointerEvents==='none')}
      }
      window.hasEtching = () => {
        const base=shadow.querySelector('canvas')
        const {width:w,height:h}=base
        return base.getContext('2d').getImageData(w*0.39,h*0.39,w*0.22,h*0.22)
          .data.some((value,i)=>i%4===3 && value>0)
      }
      window.beamChanges = () => {
        const test=document.createElement('canvas')
        test.width=400
        test.height=220
        const ctx=test.getContext('2d')
        const clock=new Motion()
        const draw = change=>{
          ctx.clearRect(0,0,400,220)
          sweep(ctx,{w:400,h:220,cx:200,cy:110,side:140,floating:false,light:false},
            {...defaults,scanEcho:0,interference:0,focusGlow:0,...change},clock,0.42)
          return ctx.getImageData(0,0,400,220).data
        }
        const base=draw({})
        return [{scanEcho:1},{interference:1},{focusGlow:1}].map(change=>
          draw(change).some((v,i)=>v!==base[i]))
      }
      window.paint({})
    `,
  },
  bundle: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ offline: true, viewport: { width: 960, height: 620 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(8000)
  await page.setContent(
    '<button style="position:fixed;inset:0" onclick="window.hit=true">Test</button><main style="position:fixed;inset:0;pointer-events:none"></main>',
  )
  await page.addScriptTag({ content: host.outputFiles[0].text })
  const probe = () => page.evaluate(() => window.probe())
  await page.waitForFunction(() => window.draws > 0)
  assert.deepEqual(await page.evaluate(() => window.beamChanges()), [true, true, true])
  assert.deepEqual(await probe(), { count: 3, centre: 255, pixels: true, opacity: 1, passive: true })
  for (const light of [false, true]) {
    await page.evaluate((light) => window.paint({ overlay: true, light, streaming: true, scan: 1 }), light)
    await page.waitForFunction((light) => {
      const p = window.probe()
      return p && !p.centre && p.opacity > 0 && p.opacity <= 0.1 && p.opacity < 0.07 === light
    }, light)
    assert.ok((await probe()).pixels && (await probe()).passive)
  }
  await page.mouse.click(480, 310)
  assert.equal(await page.evaluate(() => window.hit), true)
  const count = await page.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    return window.draws
  })
  await page.waitForTimeout(300)
  assert.equal(await page.evaluate(() => window.draws), count)
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  await page.waitForFunction((count) => window.draws > count, count)
  // A failed WebGL context leaves two working canvases, with no retry on
  // resize. Only an explicit disable/re-enable cycle requests a new context.
  await page.evaluate(() => window.loseGL())
  await page.waitForFunction(() => window.mode() === '2d' && window.degraded === 1)
  const flat = await probe()
  assert.equal(flat.count, 2)
  assert.equal(flat.centre, 0)
  assert.ok(flat.passive && flat.pixels)
  await page.waitForFunction(() => window.hasEtching())
  const last = await page.evaluate(() => window.draws)
  await page.setViewportSize({ width: 834, height: 644 })
  await page.waitForFunction((n) => window.draws > n + 2, last)
  assert.equal(await page.evaluate(() => window.degraded), 1)
  for (const [fault, expected] of [
    ['webgl2', 2],
    ['throw', 3],
    [null, 3],
  ]) {
    await page.evaluate(() => window.paint({}, { reactor: false }))
    await page.waitForFunction(() => !window.mode() && window.probe()?.count === 2)
    await page.evaluate((fault) => {
      window.fault = fault
      window.paint({ scan: 2 })
    }, fault)
    await page.waitForFunction((mode) => window.mode() === mode, fault ? '2d' : 'webgl')
    assert.equal(await page.evaluate(() => window.degraded), expected)
    assert.equal(await page.evaluate(() => window.fatal), 0)
    assert.equal((await probe()).centre, 255)
  }
  await page.evaluate(() => window.paint({ overlay: true }, { reactor: false }))
  await page.waitForFunction(() => window.probe()?.count === 2)
  await page.evaluate(() => window.paint({}, { hud: false }))
  await page.waitForFunction(() => window.probe() === null)
  assert.equal(await page.evaluate(() => window.degraded), 3)
  await page.evaluate(() => {
    window.fault = '2d'
    window.paint({})
  })
  await page.waitForFunction(() => window.fatal === 1)
  const stopped = await page.evaluate(() => window.draws)
  await page.waitForTimeout(230)
  assert.equal(await page.evaluate(() => window.draws), stopped)
  assert.deepEqual(errors, [])
  console.log(
    'PASS HUD: opaque DSH, transparent dark/light shadow DOM, click-through, stream, suspend, GL loss/absence, retry, fatal 2D, dispose',
  )
} finally {
  await browser.close()
}
