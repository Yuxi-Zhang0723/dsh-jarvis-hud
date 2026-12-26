// Development only. Keep paths as individual arguments, even when a directory
// contains spaces or shell metacharacters. Never pass a .cmd shim to execFile.
import { realpathSync, statSync } from 'node:fs'
import { basename, delimiter, dirname, isAbsolute, join, resolve } from 'node:path'

function file(path) {
  try {
    return statSync(path, { throwIfNoEntry: false })?.isFile()
  } catch {
    // A restricted PATH directory should not prevent checking later entries.
    return false
  }
}
const directories = (value) =>
  (value || '')
    .split(delimiter)
    .map((s) => s.replace(/^"|"$/g, ''))
    .filter(isAbsolute)
const launch = (exe, args = [], env = {}) => ({ exe, args, env })

export function npmCLI({
  entry = process.env.npm_execpath,
  node = process.execPath,
  path = process.env.PATH,
} = {}) {
  // npm normally supplies npm-cli.js. A shell wrapper or a direct node command
  // may instead supply npm.cmd, a symlink, or no npm_execpath at all.
  const bin = dirname(node)
  for (const candidate of [entry, join(bin, 'npm'), ...directories(path).map((d) => join(d, 'npm'))]) {
    if (!candidate || !isAbsolute(candidate)) continue
    const dir = dirname(candidate)
    if (file(candidate)) {
      const actual = realpathSync(candidate)
      if (basename(actual) === 'npm-cli.js') return actual
    }
    for (const location of [
      'node_modules/npm/bin/npm-cli.js',
      '../lib/node_modules/npm/bin/npm-cli.js',
      '../npm/bin/npm-cli.js',
    ]) {
      const cli = resolve(dir, location)
      if (file(cli)) return cli
    }
  }
  throw Error('npm-cli.js not found. Install Node.js with npm or run npm run check:pack.')
}

export function dshCommand({
  entry = process.env.DSH_CLI_PATH,
  path = process.env.PATH,
  windows = process.platform === 'win32',
} = {}) {
  const names = windows ? ['dsh.exe', 'dsh.cmd'] : ['dsh']
  const candidates = entry
    ? [resolve(entry)]
    : directories(path).flatMap((d) => names.map((name) => join(d, name)))
  for (const candidate of candidates) {
    if (!file(candidate)) continue
    const cli = realpathSync(candidate)
    if (/\.[cm]?js$/i.test(cli)) return launch(process.execPath, [cli])
    if (!windows || /\.exe$/i.test(cli)) return launch(cli)
    if (!/\.cmd$/i.test(cli)) continue
    const bin = dirname(cli)
    for (const relative of ['node_modules/@deepseek-ai/dsh/lib/bin.js', '../@deepseek-ai/dsh/lib/bin.js']) {
      const script = resolve(bin, relative)
      if (file(script)) return launch(process.execPath, [script])
    }
    // DSH Desktop's Windows launcher uses its bundled Electron CLI runtime.
    // Mirror the official resources/runtime/cli/bin/dsh.cmd layout without
    // quoting a command line or evaluating the batch file.
    const resources = resolve(bin, '../../..')
    const exe = resolve(resources, '../DeepSeek Harness.exe')
    const archive = join(resources, 'app.asar')
    if (basename(resources).toLowerCase() === 'resources' && file(exe) && file(archive)) {
      const script = join(archive, 'dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js')
      return launch(exe, ['--expose-internals', script], { ELECTRON_RUN_AS_NODE: '1' })
    }
  }
  throw Error(
    'DSH CLI not found. Set DSH_CLI_PATH to the official CLI executable or @deepseek-ai/dsh/lib/bin.js.',
  )
}
