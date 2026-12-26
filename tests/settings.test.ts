import { test } from 'node:test'
import assert from 'node:assert/strict'
import { defaults, restore, encode, shortcut } from '../src/settings'
import { themeLayer, tokens, type Tokens } from '../src/theme'

test('untrusted storage cannot grant consent, choose a private bridge, or inject CSS', () => {
  const attempt = {
    ...defaults,
    voice: true,
    autoSend: true,
    autoRead: true,
    cloudAsr: true,
    cloudTts: true,
    tts: 'bridge' as const,
    modelPath: '/local',
    apiKey: 'fake',
    draft: 'sample',
  }
  for (const field of [
    'voice',
    'cloudAsr',
    'cloudTts',
    'autoSend',
    'autoRead',
    'tts',
    'apiKey',
    'draft',
    'modelPath',
  ]) {
    assert.equal(Object.hasOwn(JSON.parse(encode(attempt)), field), false)
  }
  assert.deepEqual(restore(JSON.stringify(attempt)), defaults)
  assert.equal(restore('{"opacity":"url(test)","intensity":100,"density":-8}').opacity, defaults.opacity)
  assert.equal(restore('{"density":-8}').density, 0)
  assert.equal(restore('{"intensity":100}').intensity, 1.5)
  assert.deepEqual(restore('bad JSON'), defaults)
})
test('keystrokes are physical, modified and distinct', () => {
  assert.equal(
    shortcut({ ctrlKey: false, metaKey: false, altKey: true, shiftKey: true, code: 'KeyJ' }),
    'Alt+Shift+J',
  )
  assert.equal(shortcut({ ctrlKey: false, metaKey: false, altKey: false, shiftKey: true, code: 'KeyH' }), '')
  assert.equal(restore('{"hudKey":"Meta+J","speakKey":"Meta+J"}').hudKey, defaults.hudKey)
})
test('theme updates replace one owned layer and disable cleanly in either scheme', () => {
  const t = tokens(defaults)
  assert.ok(Object.keys(t).length >= 75)
  for (const pair of Object.values(t)) {
    assert.ok(pair.light)
    assert.equal(pair.light, pair.dark)
  }
  const live = new Set<Tokens>()
  const theme = themeLayer({
    overrideTokens(_id, values) {
      live.add(values)
      return () => {
        live.delete(values)
      }
    },
  })
  theme.update(defaults)
  theme.update({ ...defaults, voice: true })
  assert.equal(live.size, 1)
  theme.update({ ...defaults, opacity: 0.5 })
  assert.equal(live.size, 1)
  theme.update({ ...defaults, enabled: false })
  assert.equal(live.size, 0)
  theme.update(defaults)
  theme.dispose()
  theme.dispose()
  assert.equal(live.size, 0)
})
