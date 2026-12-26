import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseClips, maxPackSize } from '../src/clipPack'
import { record, type JournalEntry } from '../src/journal'
import { stacked, parseLayout } from '../src/placement'
import { scanPercent } from '../src/simulation'
import { defaults, encode, restore, keyNames, performanceMode } from '../src/settings'
import { readFileSync } from 'node:fs'

function sample(rate = 16000) {
  const b = Buffer.alloc(44 + 320)
  b.write('RIFF')
  b.writeUInt32LE(b.length - 8, 4)
  b.write('WAVEfmt ', 8)
  b.writeUInt32LE(16, 16)
  b.writeUInt16LE(1, 20)
  b.writeUInt16LE(1, 22)
  b.writeUInt32LE(rate, 24)
  b.writeUInt32LE(rate * 2, 28)
  b.writeUInt16LE(2, 32)
  b.writeUInt16LE(16, 34)
  b.write('data', 36)
  b.writeUInt32LE(b.length - 44, 40)
  return b.toString('base64')
}
test('only the allowlisted bilingual PCM snippets can enter a user-selected memory pack', async () => {
  const text = JSON.stringify({ version: 1, clips: { '我在。': sample(), 'Ready.': sample(24000) } })
  const clips = parseClips(text)
  assert.equal(clips.size, 2)
  assert.equal(clips.get('Ready.')?.type, 'audio/wav')
  assert.equal(Buffer.from(await clips.get('我在。')!.arrayBuffer()).toString('base64'), sample())
  for (const invalid of [
    { version: 1, clips: { 'Ready.': sample(5000) } },
    { version: 1, clips: { 'custom string': sample() } },
    { version: 1, clips: { 'Ready.': 'https://example.invalid/out.wav' } },
    { version: 1, clips: { 'Ready.': sample().slice(0, -4) } },
    { version: 1, clips: { 'Ready.': sample() }, extra: 'reject' },
    { version: 2, clips: { 'Ready.': sample() } },
    { version: 1, clips: {} },
  ])
    assert.throws(() => parseClips(JSON.stringify(invalid)))
  assert.throws(() => parseClips(' '.repeat(maxPackSize + 1)))
})
test('local event history is bounded and contains only fixed codes plus clock time', () => {
  let log: readonly JournalEntry[] = []
  for (let i = 0; i < 66; i++) log = record(log, i % 2 ? 'wake' : 'command', new Date(i * 1000))
  assert.equal(log.length, 32)
  assert.equal(log[0].id, 66)
  assert.deepEqual(Object.keys(log[0]).sort(), ['id', 'kind', 'time'])
  assert.equal(record(log, 'other' as never), log)
  assert.equal(record(log, 'wake', new Date(65000)), log)
  assert.equal(record(log, '__proto__' as never), log)
})
test('common simulation is deterministic even without browser APIs; no personal metrics', () => {
  assert.equal(scanPercent({ ...defaults, scanSpeed: 1 }, 37500), 37)
  assert.equal(scanPercent({ ...defaults, ...performanceMode }, 37500), 64)
  assert.equal(scanPercent({ ...defaults, scanSpeed: 2 }, 50000), 0)
})
test('three panels share offsets including gaps; importing a layout never restores logs', () => {
  const group = stacked([
    { width: 200, height: 180 },
    { width: 180, height: 90 },
    { width: 245, height: 100 },
  ])
  assert.deepEqual(group, { size: { width: 245, height: 386 }, offsets: [0, 188, 286] })
  assert.deepEqual(parseLayout('{"journal":{"x":0.5,"y":0.2,"text":"discard"}}'), {
    journal: { x: 0.5, y: 0.2 },
  })
})
test('separate tuning survives restart, while short replies, voice names, clips and logs do not', () => {
  const safe = restore(
    '{"journal":true,"rateEn":1.15,"pitchEn":0.75,"pauseEn":180,"cueStyle":"clear","localReply":true,"volume":12,"muteKey":"Alt+Shift+M"}',
  )
  assert.equal(safe.rate, defaults.rate)
  assert.equal(safe.pitchEn, 0.75)
  assert.equal(safe.rateEn, 1.15)
  assert.equal(safe.pauseEn, 180)
  assert.equal(safe.volume, 1)
  assert.equal(safe.localReply, false)
  assert.deepEqual(restore(encode(safe)), safe)
  assert.doesNotMatch(
    encode({ ...safe, localReply: true, systemVoice: 'secret' }),
    /secret|localReply|clipCount|clips/,
  )
  for (const key of keyNames) {
    const keys = restore(JSON.stringify({ ...safe, [key]: safe.muteKey }))
    assert.equal(new Set(keyNames.map((k) => keys[k])).size, keyNames.length)
  }
})
test('versioned artifacts and privacy docs refer to the same publish version', () => {
  const read = (path: string) => JSON.parse(readFileSync(path, 'utf8'))
  const version = read('package.json').version
  assert.equal(read('web/manifest.json').version, version)
  assert.equal(read('package-lock.json').version, version)
  assert.equal(read('package-lock.json').packages[''].version, version)
  const readme = readFileSync('README.md', 'utf8')
  for (const file of ['dsh-jarvis-hud-' + version + '.tgz', 'jarvis-hud-browser-' + version + '.zip'])
    assert.ok(readme.includes('/releases/download/v' + version + '/' + file))
})
