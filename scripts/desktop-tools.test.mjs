// These empty files model the launchers' directory layout. No fake command is executed.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'
import { dshCommand, npmCLI } from './desktop-tools.mjs'

function fixture(t) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'Jarvis 桌面 & CLI-')))
  t.after(() => rmSync(root, { recursive: true, force: true, maxRetries: 3 }))
  const file = (relative) => {
    const path = join(root, relative)
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, '')
    return path
  }
  return { root, file }
}

test('npm uses Node and its JS CLI with direct, npm.cmd and missing npm_execpath', (t) => {
  const { file } = fixture(t)
  const node = file('Node/node.exe')
  const cmd = file('Node/npm.cmd')
  const js = file('Node/node_modules/npm/bin/npm-cli.js')
  for (const entry of [cmd, js, '']) assert.equal(npmCLI({ entry, node, path: '' }), js)
  const unix = file('unix/lib/node_modules/npm/bin/npm-cli.js')
  assert.equal(npmCLI({ entry: '', node: file('unix/bin/node'), path: '' }), unix)
})
test('resolve npm global, local and Desktop Windows shims without executing batch contents', (t) => {
  const { root, file } = fixture(t)
  for (const [shim, target] of [
    ['global/dsh.cmd', 'global/node_modules/@deepseek-ai/dsh/lib/bin.js'],
    ['project/node_modules/.bin/dsh.cmd', 'project/node_modules/@deepseek-ai/dsh/lib/bin.js'],
  ]) {
    const cmd = file(shim)
    const expected = file(target)
    const actual = dshCommand({ entry: '', path: dirname(cmd), windows: true })
    assert.deepEqual(actual, { exe: process.execPath, args: [expected], env: {} })
  }
  const exe = file('DeepSeek Harness.exe')
  const archive = file('resources/app.asar')
  const entry = file('resources/runtime/cli/bin/dsh.cmd')
  assert.deepEqual(dshCommand({ entry, windows: true }), {
    exe,
    args: ['--expose-internals', join(archive, 'dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js')],
    env: { ELECTRON_RUN_AS_NODE: '1' },
  })
  assert.throws(() => dshCommand({ entry: file('unknown/dsh.cmd'), windows: true }))
  assert.throws(() => dshCommand({ entry: join(root, 'missing'), windows: true }))
})
test('Unix shell launcher, Windows native executable and explicit JS entry stay separate', (t) => {
  const { file } = fixture(t)
  const unix = file('bin/dsh')
  const win = file('win/dsh.exe')
  assert.equal(dshCommand({ entry: unix, windows: false }).exe, unix)
  assert.equal(dshCommand({ entry: win, windows: true }).exe, win)
  const js = file('local cli/bin.js')
  assert.deepEqual(dshCommand({ entry: js, windows: true }).args, [js])
})
