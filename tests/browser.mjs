/** Opt-in integration test with the official DSH CLI and an empty temporary profile. */
import assert from 'node:assert/strict'
import { spawn, execFileSync } from 'node:child_process'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { once } from 'node:events'
import { setTimeout as sleep } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import { dshCommand } from '../scripts/desktop-tools.mjs'

const cli = dshCommand()
const home = await mkdtemp(join(tmpdir(), 'jarvis e2e-'))
const docs = join(home, 'Documents')
const env = {
  // Start from an allow-list, not the developer's provider or account environment.
  ...Object.fromEntries(
    Object.entries(process.env).filter(([k]) =>
      /^(PATH|PATHEXT|SystemRoot|ComSpec|WINDIR|SystemDrive|LANG|LC_ALL|PROCESSOR_ARCHITECTURE)$/i.test(k),
    ),
  ),
  ...cli.env,
  APPDATA: join(home, 'Roaming'),
  LOCALAPPDATA: join(home, 'Local'),
  TMP: home,
  TEMP: home,
  TMPDIR: home,
  CI: '1',
  DSH_TELEMETRY_DISABLED: '1',
  DSH_TELEMETRY_MODE: 'DISABLED',
  DSH_AGENTS_HOME: join(home, 'agents'),
  XDG_CACHE_HOME: join(home, 'cache'),
  XDG_DATA_HOME: join(home, 'data'),
  HOME: home,
  USERPROFILE: home,
  DSH_HOME: join(home, 'dsh'),
  XDG_CONFIG_HOME: join(home, 'config'),
}
const port = Number(process.env.TEST_PORT || 3190)
assert(Number.isInteger(port) && port >= 1024 && port <= 65535)
function runCLI(args) {
  try {
    execFileSync(cli.exe, [...cli.args, ...args], {
      env,
      cwd: home,
      stdio: 'pipe',
      timeout: 90000,
      windowsHide: true,
    })
  } catch {
    throw Error('DSH CLI operation failed (' + args[0] + '). Check CLI, pnpm and the plugin path.')
  }
}
const patch = join(home, 'test.yml')
let child, browser
try {
  await mkdir(docs)
  await writeFile(
    patch,
    '- id: desktop-product-telemetry\n  disabled: true\n- id: product-analytics\n  disabled: true\n- id: workspace-controller\n  config:\n    documentsDirectory: ' +
      JSON.stringify(docs) +
      '\n',
  )
  const spec = process.argv[2] ? 'file:' + resolve(process.argv[2]).replaceAll('\\', '/') : process.cwd()
  runCLI(['--version'])
  runCLI(['plugin', '--profile', 'web', 'add', '--ignore-scripts', spec])
  child = spawn(
    cli.exe,
    [...cli.args, 'web', '--patch', patch, '--no-open', '--host', '127.0.0.1', '--port', String(port)],
    {
      env,
      cwd: home,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  )
  let spawnFailed = false
  child.on('error', () => {
    spawnFailed = true
  })
  let boot = ''
  child.stdout.on('data', (c) => {
    if (boot.length < 30000) boot += c
  })
  child.stderr.resume()
  for (let i = 0; i < 150 && !spawnFailed && child.exitCode === null && !boot.includes('dsh web: http'); i++)
    await sleep(200)
  const address = boot.match(/dsh web: (http:\/\/127\.0\.0\.1:\d+\S*)/)?.[1]
  if (!address || Number(new URL(address).port) !== port) throw Error('DSH failed to start on loopback')
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' })
  page.setDefaultTimeout(6000)
  let failed = false
  page.on('pageerror', () => {
    failed = true
  })
  await page.route('**/*', (r) => {
    const url = new URL(r.request().url())
    return !url.protocol.startsWith('http') || url.origin === new URL(address).origin
      ? r.continue()
      : r.abort()
  })
  try {
    await page.goto(address, { waitUntil: 'domcontentloaded' })
  } catch {
    throw Error('Could not open the temporary DSH WebUI')
  }
  const panel = page.locator('[data-jv-panel=console]')
  await panel.waitFor({ state: 'attached', timeout: 25000 })
  const cont = page.getByRole('button', { name: '继续', exact: true })
  if (
    (await cont.isVisible()) ||
    (await cont.waitFor({ timeout: 4000 }).then(
      () => true,
      () => false,
    ))
  )
    await cont.click()
  await page.waitForTimeout(1400)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(750)
  assert.ok((await page.locator('[data-jv-back] canvas').count()) >= 2)
  assert.equal(
    await page.locator('[data-jv-back]').evaluate((e) => getComputedStyle(e).pointerEvents),
    'none',
  )
  const brand = () =>
    page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--dsw-alias-brand-primary').trim())
  assert.equal(await brand(), '#00e8ff')
  const button = (parent, name) => parent.getByRole('button', { name, exact: true })
  await button(panel, '折叠并停止语音').click()
  await button(panel, '展开全息面板').click()
  const os = (await panel.getAttribute('data-jv-os'))?.toLowerCase()
  const hudKey =
    os === 'windows' || os === 'win'
      ? 'Control+Alt+h'
      : os === 'mac' || os === 'macos'
        ? 'Control+Meta+h'
        : 'Alt+Shift+H'
  await page.keyboard.press(hudKey)
  await page.locator('[data-jv-back]').waitFor({ state: 'detached' })
  await page.keyboard.press(hudKey)
  await page.locator('[data-jv-back]').waitFor()
  await button(panel, '界面设置').click()
  if (await page.locator('.jv-quick').count()) {
    await button(panel, '界面设置').click()
    await button(page, '账号菜单').click()
    await page.getByText('设置', { exact: true }).last().click()
    await page.getByRole('dialog').getByText('J.A.R.V.I.S.', { exact: true }).last().click()
  }
  const settings = page.locator('.jv-settings')
  await settings.waitFor()
  const optIn = settings.getByRole('checkbox', { name: '本次启用' })
  assert.equal(await optIn.isChecked(), false)
  await optIn.check()
  for (const name of ['允许云端识别', '允许云端播报', '跳过确认并自动发送', '自动朗读新回复']) {
    const flag = settings.getByRole('checkbox', { name })
    assert.equal(await flag.isChecked(), false)
  }
  const risk = settings.getByRole('checkbox', { name: '允许云端识别' })
  for (const allow of [false, true]) {
    await risk.click()
    const warning = page.locator('dialog.jv-notice')
    await warning.waitFor()
    assert.equal(await risk.isChecked(), false)
    await button(warning, allow ? '我已了解，继续' : '取消').click()
    assert.equal(await risk.isChecked(), allow)
  }
  await optIn.uncheck()
  await optIn.check()
  assert.equal(await risk.isChecked(), false)
  await optIn.uncheck()
  await button(settings, '性能模式').click()
  await page.waitForFunction(() => document.querySelectorAll('[data-jv-back] canvas').length === 2)
  const toggle = settings.getByRole('checkbox', { name: '启用皮肤' })
  await toggle.uncheck()
  await panel.waitFor({ state: 'detached' })
  assert.equal(await page.locator('[data-jv-back],style[data-jv-theme]').count(), 0)
  assert.notEqual(await brand(), '#00e8ff')
  await toggle.check()
  await panel.waitFor({ state: 'attached' })
  await button(settings, '电影模式').click()
  await settings.getByRole('checkbox', { name: '独立仪表面板' }).check()
  await page.keyboard.press('Escape')
  const aux = page.locator('[data-jv-panel=instruments]')
  await panel.waitFor()
  await aux.waitFor()
  for (const [id, loc] of [
    ['console', panel],
    ['instruments', aux],
  ]) {
    const grip = await loc.locator('.jv-grip').boundingBox()
    assert.ok(grip)
    await page.mouse.move(grip.x + 10, grip.y + 12)
    await page.mouse.down()
    await page.mouse.move(grip.x - 95, grip.y + 18, { steps: 4 })
    await page.mouse.up()
    await page.waitForFunction(
      (id) => !!JSON.parse(localStorage.getItem('dsh.jarvis.layout.v1') || '{}')[id],
      id,
    )
  }
  await page.waitForFunction(() => {
    const [a, b] = [...document.querySelectorAll('[data-jv-panel]')].map((n) => n.getBoundingClientRect())
    const c = document.querySelector('[data-composer-card]')?.getBoundingClientRect()
    const separate = (x, y) =>
      x.right <= y.left || x.bottom <= y.top || y.right <= x.left || y.bottom <= x.top
    return separate(a, b) && (!c || (separate(a, c) && separate(b, c)))
  })
  await button(aux, '隐藏仪表').click()
  await aux.waitFor({ state: 'detached' })
  await page.setViewportSize({ width: 390, height: 800 })
  await page.locator('.jv-mini').waitFor()
  assert.equal(failed, false)
  console.log(
    'PASS · WebUI, slot activation, hotkey, folding, settings, performance, consent, draggable layouts, restoration and compact mode',
  )
} finally {
  await browser?.close()
  if (child?.pid && child.exitCode === null && child.signalCode === null) {
    const closed = once(child, 'exit')
    child.kill()
    await Promise.race([closed, sleep(2500, undefined, { ref: false })])
    if (child.exitCode === null && child.signalCode === null) {
      child.kill('SIGKILL')
      await Promise.race([closed, sleep(1000, undefined, { ref: false })])
    }
  }
  await rm(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
