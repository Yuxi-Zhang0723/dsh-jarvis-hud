import { build } from 'esbuild'
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { deepStrictEqual, ok } from 'node:assert/strict'
import { zipSync, unzipSync } from 'fflate'
import { relative, resolve } from 'node:path'
const manifest = JSON.parse(await readFile('web/manifest.json', 'utf8'))
const pkg = JSON.parse(await readFile('package.json', 'utf8'))
deepStrictEqual(manifest.permissions, ['activeTab', 'scripting', 'storage'])
ok(
  pkg.version === manifest.version &&
    !manifest.host_permissions &&
    !manifest.content_scripts &&
    !manifest.update_url,
)
async function bundle(entry) {
  const output = await build({
    bundle: true,
    entryPoints: ['src/web/' + entry + '.ts'],
    target: 'chrome120',
    format: 'iife',
    platform: 'browser',
    write: false,
    metafile: true,
    legalComments: 'none',
    charset: 'utf8',
    minify: true,
    loader: { '.css': 'text' },
    define: {
      __JV_BROWSER_ONLY__: 'true',
      'process.env.NODE_ENV': '"production"',
      'window.__THREE__': '__jarvisThreeMarker',
      __THREE_DEVTOOLS__: 'undefined',
    },
    banner: { js: '(()=>{let __jarvisThreeMarker;' },
    footer: { js: '})();' },
  })
  for (const file of Object.keys(output.metafile.inputs)) {
    const p = relative(process.cwd(), resolve(file)).replaceAll('\\', '/')
    if (
      !/^(config\/phrases\.json$|src\/|node_modules\/(three|react|react-dom|scheduler)\/)/.test(p) ||
      /(\.test\.|\.local\.|\.private\.|\/private\/|^src\/(client|dsh|hostActions|session|index|theme)\.)/.test(
        p,
      )
    )
      throw Error('Unexpected input ' + p)
  }
  const [file] = output.outputFiles
  ok(
    file && output.outputFiles.length === 1 && !/\bimport\s*\(/.test(file.text),
    'Browser build must be self-contained',
  )
  ok(
    !/jarvis-hud\/windows\/|X-Jarvis-Voice|System\.Speech/i.test(file.text),
    'No desktop route in website bundles',
  )
  return file
}
const [extension, userscript] = await Promise.all([bundle('extension'), bundle('userscript')])
const dist = 'dist/browser'
const enc = new TextEncoder()
const notices = await Promise.all(
  ['three', 'react', 'react-dom', 'scheduler'].map(
    async (id) => id + '\n\n' + (await readFile('node_modules/' + id + '/LICENSE', 'utf8')),
  ),
)
const files = {
  'manifest.json': await readFile('web/manifest.json'),
  'worker.js': await readFile('web/worker.js'),
  'overlay.js': extension.contents,
  LICENSE: await readFile('LICENSE'),
  'THIRD_PARTY.txt': enc.encode(notices.join('\n\n')),
}
await rm(dist, { recursive: true, force: true })
await mkdir(dist, { recursive: true })
for (const [path, data] of Object.entries(files)) await writeFile(dist + '/' + path, data)
const bytes = zipSync(files, { level: 9, mtime: new Date(2020, 0, 1) })
deepStrictEqual(Object.keys(unzipSync(bytes)), Object.keys(files))
await writeFile('dist/jarvis-hud-browser-' + pkg.version + '.zip', bytes)
console.info('Manifest V3', pkg.version, bytes.length, 'bytes')

// Keep the metadata at byte zero. Pin the manager's grant and match lists
// independently of the MV3 toolbar's optional one-tab activation.
const metadata = `// ==UserScript==
// @name         J.A.R.V.I.S. · Holographic HUD
// @namespace    https://github.com/Yuxi-Zhang0723/dsh-jarvis-hud
// @version      ${pkg.version}
// @description  仅点击 Tampermonkey 菜单后挂载。语音与页面适配需另行开启。
// @license      MIT
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @sandbox      DOM
// @noframes
// @run-at       document-idle
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @updateURL    none
// @downloadURL  none
// ==/UserScript==`
const license = [files.LICENSE.toString('utf8'), ...notices]
  .join('\n\n')
  .replaceAll('\r\n', '\n')
  .replace(/^/gm, '// ')
const userFile = 'dist/jarvis-hud-' + pkg.version + '.user.js'
await writeFile(userFile, metadata + '\n' + userscript.text + '\n' + license + '\n')
console.info('Tampermonkey', userFile)
