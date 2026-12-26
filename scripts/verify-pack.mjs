// Verify exactly what npm would ship. Never rely on .gitignore for a release.
import { execFileSync } from 'node:child_process'
import { deepStrictEqual, ok } from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { npmCLI } from './desktop-tools.mjs'
const cwd = fileURLToPath(new URL('../', import.meta.url))
const manifest = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
const [artifact] = JSON.parse(
  execFileSync(process.execPath, [npmCLI(), 'pack', '--dry-run', '--ignore-scripts', '--json'], {
    cwd,
    windowsHide: true,
    encoding: 'utf8',
  }),
)
deepStrictEqual(
  artifact.files.map((f) => f.path.replaceAll('\\', '/')).sort(),
  [...manifest.files, 'package.json'].sort(),
)
ok(!manifest.dependencies && !manifest.optionalDependencies)
ok(!manifest.scripts.prepare && !manifest.scripts.preinstall && !manifest.scripts.postinstall)
const desktop = readFileSync(join(cwd, 'lib/index.js'), 'utf8')
ok(desktop.includes('System.Speech') && desktop.includes('/api/jarvis-hud/windows/'))
const code = readFileSync(join(cwd, 'lib/client.js'), 'utf8')
ok(!code.includes('window.__THREE__'))
ok(code.includes('window.__ModuleLoader__.load('))
ok(!/voice\.local\.json|apiKey|modelPath|\/workspace\/scratch\//.test(code))
console.log('Verified npm file list:', artifact.files.length, 'files')
