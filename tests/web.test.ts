import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { groupSize, magnet } from '../src/placement'

test('the action worker only injects its own static script on the clicked web tab', async () => {
  const manifest = JSON.parse(readFileSync('web/manifest.json', 'utf8'))
  assert.deepEqual(manifest.permissions, ['activeTab', 'scripting', 'storage'])
  for (const f of [
    'host_permissions',
    'content_scripts',
    'update_url',
    'externally_connectable',
    'web_accessible_resources',
  ])
    assert.equal(manifest[f], undefined)
  const injections: unknown[] = []
  let action!: (target: { id: number; url?: string }) => Promise<void>
  const chrome = {
    action: {
      onClicked: {
        addListener: (f: typeof action) => {
          action = f
        },
      },
      setBadgeText: async () => {},
    },
    scripting: {
      executeScript: async (options: unknown) => {
        injections.push(JSON.parse(JSON.stringify(options)))
      },
    },
  }
  runInNewContext(readFileSync('web/worker.js', 'utf8'), { chrome })
  await action({ id: 1, url: 'chrome://settings/' })
  await action({ id: 1, url: 'file:///example' })
  await action({ id: 1 })
  assert.equal(injections.length, 0)
  await action({ id: 2, url: 'https://example.invalid/chat' })
  assert.deepEqual(injections, [{ target: { tabId: 2 }, files: ['overlay.js'], world: 'ISOLATED' }])
})
test('panel magnets can align sides or adjacent edges and can be disabled', () => {
  const size = { width: 140, height: 70 },
    peer = { x: 50, y: 90, width: 140, height: 170 },
    view = { width: 970, height: 780 }
  assert.deepEqual(groupSize(size, peer), { width: 140, height: 248 })
  const pos = { x: 201, y: 91 }
  assert.deepEqual(magnet(pos, size, view, 8, peer), { x: 198, y: 90 })
  assert.deepEqual(magnet(pos, size, view, 0, peer), pos)
  assert.deepEqual(magnet({ x: 12, y: 64 }, size, view, 8), { x: 8, y: 62 })
})
