// Shared, in-memory React host and synthetic audio fixtures for packaged DSH tests.
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

export const site = 'http://127.0.0.1:17860/'
export const transcript = '合成测试输入'
export const client = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')

// Real Web Audio decoding and playback, using 240 ms of digital silence.
export function silence() {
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
  const platform = document.documentElement.dataset.platform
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
      init?.credentials !== (platform === 'windows' ? 'same-origin' : 'omit') ||
      init.mode !== (platform === 'windows' ? 'same-origin' : 'cors') ||
      init.redirect !== 'error' ||
      init.cache !== 'no-store' ||
      init.referrerPolicy !== 'no-referrer' ||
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
        get: (key) =>
          key === 'shortcuts' && platform
            ? { platform, describeBinding: () => ({ conflicts: [] }) }
            : undefined,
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

export function launchSpeechBrowser() {
  return chromium.launch({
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
}

export function validRecording(data) {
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
  return valid
}

export async function mountSpeechPage(context, code, faults) {
  const page = await context.newPage()
  page.on('pageerror', (error) => faults.push(error.name))
  page.setDefaultTimeout(process.env.CI ? 45000 : 12000)
  await page.goto(site)
  await page.addScriptTag({ content: host.outputFiles[0].text })
  await page.addScriptTag({ content: code })
  const button = (name) => page.getByRole('button', { name, exact: true })
  const voice = page.getByRole('checkbox', { name: '本次启用', exact: true })
  const panel = page.locator('[data-jv-panel="console"]:not([inert])')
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
  return { page, button, voice, panel, snapshots, noMedia }
}
