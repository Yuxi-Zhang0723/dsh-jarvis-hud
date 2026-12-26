import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { defaults, restore, encode, permissionsOff } from '../src/settings'

// This scans only the project during development. No testing code ships in the plugin.
test('the runtime has no direct networking, file picker, clipboard, location or device inventory API', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter(
    (n) => /\.(tsx?|css)$/.test(n) && !n.endsWith('.test.ts'),
  )
  const sources = files.map((n) => readFileSync('src/' + n, 'utf8')).join('\n')
  for (const source of [
    sources,
    readFileSync('lib/client.js', 'utf8'),
    readFileSync('lib/index.js', 'utf8'),
    readFileSync('web/worker.js', 'utf8'),
  ]) {
    assert.equal(
      /\b(?:fetch|sendBeacon|XMLHttpRequest|WebSocket|EventSource|RTCPeerConnection|WebTransport|SharedWorker|Worker|FileReader|showOpenFilePicker|showDirectoryPicker|enumerateDevices|getDisplayMedia|MediaRecorder)\s*\(/.test(
        source,
      ),
      false,
    )
    assert.equal(
      /(?:\.geolocation\b|\.clipboard\b|\.hardwareConcurrency\b|\.deviceMemory\b|@import\s|url\(\s*['"]?https?:)/.test(
        source,
      ),
      false,
    )
  }
  assert.equal((sources.match(/\.getUserMedia\(/g) ?? []).length, 1)
  assert.equal((sources.match(/\.session\.prompt\(/g) ?? []).length, 1)
  assert.equal((sources.match(/recognizer\.start\(/g) ?? []).length, 1)
})
test('settings never restore or export voice grants even from a hand-edited file', () => {
  const data = {
    ...defaults,
    voice: true,
    pageAccess: true,
    streamRead: true,
    listenAfterBreak: true,
    bargeIn: true,
    cloudAsr: true,
    cloudTts: true,
    autoSend: true,
    autoRead: true,
    systemVoice: 'test',
    diagnostics: true,
    noiseSuppression: false,
    wakeSensitivity: 3,
  }
  const restored = restore(JSON.stringify(data))
  for (const [k, v] of Object.entries(permissionsOff)) {
    assert.equal(Object.hasOwn(JSON.parse(encode(data)), k), false)
    assert.equal(restored[k as keyof typeof restored], v)
  }
  assert.equal(restored.pageAccess, false)
  assert.equal(Object.hasOwn(JSON.parse(encode(data)), 'pageAccess'), false)
  assert.equal(restored.diagnostics, true)
  assert.equal(restored.noiseSuppression, false)
  assert.equal(restored.wakeSensitivity, 1)
})
