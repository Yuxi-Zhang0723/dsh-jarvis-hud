// Strict allowlist. Never traverse a companion folder containing private state.
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { zipSync, unzipSync } from 'fflate'
import { deepStrictEqual, ok } from 'node:assert/strict'
const pkg = JSON.parse(await readFile('package.json', 'utf8'))
const files = {}
for (const path of [
  'start-windows.cmd',
  'scripts/local_voice.py',
  'scripts/windows_voice.py',
  'config/local-voice.windows.json',
  'config/local-voice.example.json',
  'docs/local-voice.md',
  'LICENSE',
]) {
  const data = (await readFile(path, 'utf8')).replaceAll('\r\n', '\n')
  if (path.startsWith('config/'))
    ok(!/(?:https:\/\/|sk-[\w-]{10,}|[A-Za-z]:\\\\|\/Users\/|\/home\/)/.test(data))
  files[path] = Buffer.from(path.endsWith('.cmd') ? data.replaceAll('\n', '\r\n') : data)
}
const zip = zipSync(files, { level: 9, mtime: new Date(2020, 0, 1) })
deepStrictEqual(Object.keys(unzipSync(zip)), Object.keys(files))
await mkdir('dist', { recursive: true })
await writeFile('dist/jarvis-voice-' + pkg.version + '.zip', zip)
console.log('Loopback companion', pkg.version, zip.length, 'bytes')
