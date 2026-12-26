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
      import {Sequence} from './src/hud/sequence'
      import {instruments} from './src/hud/calibration'
      import {track,packets} from './src/hud/signals'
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
        <div style={{position:'fixed',inset:0}}>
        <div data-jv-zone="" style={{position:'absolute',width:0,height:0}}/>
        <Background settings={{...defaults,...settings}} scan={0} {...props}
          onDegrade={()=>{window.degraded++}}
          onFailure={()=>{window.fatal++}} />
        </div>
      )
      window.zoom = scale => {
        document.body.style.zoom=scale
        const anchor=shadow.querySelector('[data-jv-zone]')
        Object.assign(anchor.style, scale===1 ? {width:'0',height:'0'} :
          {left:'135px',top:'42px',width:'365px',height:'220px'})
      }
      window.aligned = () => {
        const goal=shadow.querySelector('[data-jv-zone]').getBoundingClientRect()
        const ring=shadow.querySelectorAll('canvas')[1].getBoundingClientRect()
        return Math.abs((goal.left-ring.left)+(goal.width-ring.width)/2)<1 &&
          Math.abs((goal.top-ring.top)+(goal.height-ring.height)/2)<1
      }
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
      window.dialChanges=()=>{
        const test=document.createElement('canvas')
        test.width=520
        test.height=420
        const ctx=test.getContext('2d')
        const clock=new Motion()
        const sequence=new Sequence()
        const synthetic={w:520,h:420,cx:260,cy:190,side:330,floating:false,light:false}
        const marks=(change={},view={})=>{
          ctx.clearRect(0,0,520,420)
          ctx.save()
          ctx.translate(260,190)
          instruments(ctx,{...synthetic,...view},{...defaults,...change},clock,sequence)
          ctx.restore()
          return ctx.getImageData(0,0,520,420).data
        }
        const empty=marks({targeting:false}).every(v=>v===0)
        const base=marks()
        const differs=()=>marks().some((v,i)=>v!==base[i])
        const rim=marks({},{floating:true})
        const safe=rim.some(v=>v>0) && rim.every((v,i)=>v===0 || Math.abs((i>>2)%520-260)>215)
        sequence.start()
        sequence.step(.35,defaults)
        const intro=differs()
        sequence.finish()
        sequence.target()
        sequence.step(.25,defaults)
        const locked=differs()
        const path=track([[10,110],[90,110],[90,190],[180,190]],0)
        clock.flow=1.35
        ctx.clearRect(0,0,520,420)
        packets(ctx,[path],synthetic,defaults,clock)
        const ink=(x,y)=>ctx.getImageData(x,y,3,3).data.some((v,i)=>i%4===3&&v>0)
        return {empty,safe,intro,locked,elbow:ink(85,109)&&ink(89,112)}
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
  // Hosted macOS runners rasterize WebGL in software. An 8 s click timeout
  // also charges the time spent waiting for a previous GL frame to finish.
  page.setDefaultTimeout(process.env.CI ? 45000 : 12000)
  await page.setContent(
    '<button style="position:fixed;inset:0" onclick="window.hit=true">Test</button><main style="position:fixed;inset:0;pointer-events:none"></main>',
  )
  await page.addScriptTag({ content: host.outputFiles[0].text })
  const probe = () => page.evaluate(() => window.probe())
  await page.waitForFunction(() => window.draws > 0)
  assert.deepEqual(await page.evaluate(() => window.beamChanges()), [true, true, true])
  assert.deepEqual(await page.evaluate(() => window.dialChanges()), {
    empty: true,
    safe: true,
    intro: true,
    locked: true,
    elbow: true,
  })
  assert.deepEqual(await probe(), { count: 3, centre: 255, pixels: true, opacity: 1, passive: true })
  for (const scale of [1.25, 1.5]) {
    await page.evaluate((scale) => window.zoom(scale), scale)
    await page.waitForFunction(() => window.aligned())
  }
  await page.evaluate(() => window.zoom(1))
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
  // Live OS accessibility changes must stop work without losing preferences.
  // Changing the media query invalidates the HUD once. Wait for that actual
  // static frame, then require zero redraws across four frames and 250 ms.
  // A wall clock sleep alone can end before the change event on a busy GPU.
  await page.evaluate(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    media.addEventListener(
      'change',
      () => {
        window.beforeStaticFrame = window.draws
      },
      { once: true },
    )
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForFunction(() => window.draws > window.beforeStaticFrame)
  const idle = await page.evaluate(() => window.draws)
  await page.evaluate(async () => {
    for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame)
  })
  await page.waitForTimeout(250)
  assert.equal(await page.evaluate(() => window.draws), idle)
  await page.emulateMedia({ forcedColors: 'active' })
  await page.waitForFunction(() => !window.probe())
  assert.equal(await page.evaluate(() => window.degraded + window.fatal), 0)
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' })
  await page.waitForFunction((n) => window.mode() === 'webgl' && window.draws > n, idle)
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
    'PASS HUD: opaque DSH, transparent dark/light shadow DOM, click-through, zoomed anchor, calibration, reticle, signal trails, stream, suspend, forced colors, GL loss/absence, retry, fatal 2D, dispose',
  )
} finally {
  await browser.close()
}
