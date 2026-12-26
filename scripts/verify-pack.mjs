// Verify exactly what npm would ship. Never rely on .gitignore for a release.
import { execFileSync } from 'node:child_process'
import { deepStrictEqual, ok } from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const manifest = JSON.parse(readFileSync('package.json', 'utf8'))
const [artifact] = JSON.parse(
  execFileSync(
    process.execPath,
    [process.env.npm_execpath, 'pack', '--dry-run', '--ignore-scripts', '--json'],
    { encoding: 'utf8' },
  ),
)
deepStrictEqual(artifact.files.map((f) => f.path).sort(), [...manifest.files, 'package.json'].sort())
ok(!manifest.dependencies && !manifest.optionalDependencies)
ok(!manifest.scripts.prepare && !manifest.scripts.preinstall && !manifest.scripts.postinstall)
const code = readFileSync('lib/client.js', 'utf8')
ok(!code.includes('window.__THREE__'))
ok(code.includes('window.__ModuleLoader__.load('))
ok(!/voice\.local\.json|apiKey|modelPath|\/workspace\/scratch\//.test(code))
console.log('Verified npm file list:', artifact.files.length, 'files')
