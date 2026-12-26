import assert from 'node:assert/strict'
import { test } from 'node:test'
import { encode, restore } from '../src/settings'
import {
  activeProfile,
  composing,
  desktopFrom,
  detectDesktop,
  duplicates,
  formatKey,
  hostClaims,
  problem,
  shortcut,
  systemKeys,
  validKey,
} from '../src/keyboard'
test('client OS families select distinct, valid defaults without high entropy hints', () => {
  for (const platform of ['macOS', 'darwin', 'MacIntel']) assert.equal(detectDesktop(platform), 'mac')
  for (const platform of ['Windows', 'Win32']) assert.equal(desktopFrom(platform), 'windows')
  assert.equal(desktopFrom('linux'), 'classic')
  for (const os of ['mac', 'windows', 'classic'] as const) {
    const keys = systemKeys(os)
    assert.equal(activeProfile('auto', os), os)
    assert.equal(duplicates(keys), false)
    for (const value of Object.values(keys)) assert.equal(problem(value, os), '')
  }
  assert.equal(formatKey(systemKeys('mac').wakeKey, 'mac'), '⌃⌘U')
  assert.equal(formatKey('Ctrl+Meta+Alt+Shift+2', 'mac', true), 'Control + Option + Shift + Command + 2')
  assert.equal(formatKey(systemKeys('windows').optionsKey, 'windows'), 'Ctrl+Alt+L')
})
test('v1.3 defaults migrate, manual changes and clears survive a portable backup without grants', () => {
  const old = JSON.stringify({
    hudKey: 'Alt+Shift+H',
    speakKey: 'Ctrl+Alt+7',
    wakeKey: 'Alt+Shift+W',
    muteKey: 'Alt+Shift+M',
    voice: true,
  })
  const settings = restore(old, 'windows')
  assert.equal(settings.speakKey, 'Ctrl+Alt+7')
  assert.equal(settings.hudKey, 'Ctrl+Alt+H')
  assert.equal(settings.wakeKey, 'Ctrl+Alt+U')
  settings.muteKey = ''
  const json = encode(settings, 'windows')
  assert.doesNotMatch(json, /windows|Ctrl\+Alt\+H|wakeKey|optionsKey/)
  const imported = restore(json, 'mac')
  assert.equal(imported.muteKey, '')
  assert.equal(imported.hudKey, 'Ctrl+Meta+H')
  assert.equal(imported.speakKey, 'Ctrl+Alt+7')
  assert.equal(imported.voice, false)
  assert.equal(restore('{"keyProfile":"classic"}', 'mac').wakeKey, 'Alt+Shift+W')
  assert.equal(restore('{"keyProfile":"invalid","wakeKey":"Alt+Shift+M"}').keyProfile, 'auto')
})
test('physical keys, IME, OS commands and host ownership', () => {
  const event = { code: 'Digit7', ctrlKey: true, metaKey: true, altKey: false, shiftKey: false }
  assert.equal(shortcut(event), 'Ctrl+Meta+7')
  assert.equal(shortcut({ ...event, code: 'F12' }), '')
  for (const e of [
    { key: 'Process' },
    { key: 'Dead' },
    { keyCode: 229 },
    { isComposing: true },
    { getModifierState: (k: string) => k === 'AltGraph' },
  ])
    assert.ok(composing(e as unknown as KeyboardEvent))
  for (const bad of [
    'Meta+Q',
    'Ctrl+Meta+Q',
    'Meta+Shift+W',
    'Ctrl+Alt+W',
    'Meta+Alt+H',
    'Alt+J',
    'Ctrl+Shift+T',
  ])
    assert.ok(problem(bad, 'mac'))
  assert.ok(problem('Ctrl+Meta+U', 'windows'))
  assert.equal(validKey('Ctrl+Alt+Shift+Digit1'), false)
  assert.equal(problem('', 'windows'), '')
  const host = {
    describeBinding(binding: { code: string; modifiers: string[] }) {
      assert.deepEqual(binding, { code: 'Digit7', modifiers: ['control', 'meta'] })
      return { conflicts: ['host'] }
    },
  }
  assert.match(
    problem('Ctrl+Meta+7', 'mac', (key) => hostClaims(host, key)),
    /DSH/,
  )
  assert.equal(hostClaims(undefined, 'Ctrl+Alt+U'), false)
  assert.equal(
    hostClaims(
      {
        describeBinding() {
          throw Error()
        },
      },
      'Ctrl+Alt+U',
    ),
    true,
  )
})

test('migration preserves a custom action when a new default would overlap it', () => {
  const s = restore('{"wakeKey":"Ctrl+Alt+L","speakKey":"Ctrl+Alt+9"}', 'windows')
  assert.equal(s.wakeKey, 'Ctrl+Alt+L')
  assert.equal(s.speakKey, 'Ctrl+Alt+9')
  assert.equal(s.optionsKey, '')
  assert.deepEqual(restore(encode(s, 'windows'), 'windows'), s)
})
