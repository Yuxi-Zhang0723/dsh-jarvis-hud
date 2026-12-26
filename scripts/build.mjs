// DSH loads a CommonJS factory by package ID. React always comes from the shell.
import { build } from 'esbuild'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve, relative } from 'node:path'
const manifest = JSON.parse(await readFile('package.json', 'utf8'))
const shared = {
  bundle: true,
  logLevel: 'warning',
  target: 'es2022',
  write: false,
  metafile: true,
  legalComments: 'none',
}
const host = await build({ ...shared, entryPoints: ['src/index.ts'], format: 'esm', platform: 'node' })
const ui = await build({
  ...shared,
  entryPoints: ['src/client.tsx'],
  platform: 'browser',
  format: 'cjs',
  define: {
    __JV_BROWSER_ONLY__: 'false',
    'window.__THREE__': '__jarvisThreeMarker',
    __THREE_DEVTOOLS__: 'undefined',
  },
  external: ['react', 'react-dom'],
  jsx: 'transform',
  minify: true,
  charset: 'utf8',
  loader: { '.css': 'text' },
  banner: {
    js: `window.__ModuleLoader__.load({id:${JSON.stringify(manifest.name)},factory:(require)=>{let __jarvisThreeMarker;const module={exports:{}};const exports=module.exports;`,
  },
  footer: { js: 'return module.exports;}});' },
})
for (const output of [host, ui]) {
  for (const file of Object.keys(output.metafile.inputs)) {
    const path = relative(process.cwd(), resolve(file)).replaceAll('\\', '/')
    if (
      !/^(config\/phrases\.json$|src\/|node_modules\/three\/)/.test(path) ||
      /(?:\.test\.|\.local\.|\.private\.|\/private\/)/i.test(path)
    )
      throw Error('Unexpected bundle input: ' + path)
  }
}
await mkdir('lib', { recursive: true })
await writeFile('lib/index.js', host.outputFiles[0].contents)
await writeFile('lib/client.js', ui.outputFiles[0].contents)
await writeFile(
  'THIRD_PARTY.md',
  '# Bundled software\n\nThree.js r180, distributed inside the browser module. React and Cordis are provided by DSH.\n\n' +
    (await readFile('node_modules/three/LICENSE', 'utf8')),
)
console.info('DSH bundle', manifest.version, ui.outputFiles[0].contents.length, 'bytes')
