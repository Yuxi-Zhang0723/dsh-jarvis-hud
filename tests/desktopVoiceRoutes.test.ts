/** Exercise the owner route contract without a real listener, credential or speech process. */
import assert from 'node:assert/strict'
import test from 'node:test'
import { installWindowsRoutes, type DesktopVoiceHost } from '../src/desktopVoiceRoutes'

type Route = Parameters<DesktopVoiceHost['connection']['fetch']['register']>[0]
type Engine = NonNullable<Parameters<typeof installWindowsRoutes>[1]>
type Operation = Parameters<Engine>[0]
const operations = ['status', 'asr', 'tts'] as const
const prefix = '/api/jarvis-hud/windows/'
const limits = { status: 256, asr: 1_284_096, tts: 8192 }

function fixture(
  options: {
    profile?: string
    remote?: boolean | 'unknown'
    conflict?: Operation
    failRemoval?: Operation
    run?: Engine
  } = {},
) {
  const routes = new Map<string, Route>()
  const removed: string[] = []
  const calls: Parameters<Engine>[] = []
  let cleanup = async () => {}
  let effects = 0
  const host: DesktopVoiceHost = {
    profileContext: { name: options.profile ?? 'desktop' },
    connection: {
      ...(options.remote === 'unknown' ? {} : { allowsRemoteAuthorities: options.remote ?? false }),
      fetch: {
        register(route) {
          if (route.path === prefix + options.conflict || routes.has(route.path))
            throw Error('already registered')
          routes.set(route.path, route)
          return async () => {
            removed.push(route.path)
            routes.delete(route.path)
            if (route.path === prefix + options.failRemoval) throw Error('fixture removal failure')
          }
        },
      },
    },
    effect: ((setup: () => () => Promise<void>) => {
      effects++
      cleanup = setup()
      return cleanup
    }) as DesktopVoiceHost['effect'],
  }
  const install = () =>
    installWindowsRoutes(host, async (...args) => {
      calls.push(args)
      return options.run ? options.run(...args) : Response.json({ ok: true })
    })
  const route = (operation: Operation) => {
    const current = routes.get(prefix + operation)
    assert.ok(current)
    return current.fetch
  }
  install()
  return {
    routes,
    removed,
    calls,
    route,
    install,
    get cleanup() {
      return cleanup
    },
    get effects() {
      return effects
    },
  }
}

// The DSH HTTP bridge creates the internal URL independently from the original
// Host header. Electron removes Origin after validating its application frame.
function request(
  operation: Operation,
  options: {
    path?: string
    method?: string
    headers?: Record<string, string | null | undefined>
    signal?: AbortSignal
    data?: BodyInit
  } = {},
) {
  const headers = new Headers({
    Host: '127.0.0.1:31777',
    'X-Jarvis-Voice': '1',
    'Content-Type': 'application/json; charset=utf-8',
  })
  for (const [name, value] of Object.entries(options.headers ?? {})) {
    if (value == null) headers.delete(name)
    else headers.set(name, value)
  }
  const method = options.method ?? 'POST'
  return new Request('http://dsh.internal' + (options.path ?? prefix + operation), {
    method,
    headers,
    signal: options.signal,
    body: method === 'GET' || method === 'HEAD' ? undefined : (options.data ?? '{}'),
  })
}

async function rejected(response: Response, status: number) {
  assert.equal(response.status, status)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.equal(await response.text(), '')
}

test('only an explicitly local DSH desktop host installs buffered POST handlers', async () => {
  for (const options of [
    { profile: 'web' },
    { profile: 'cli' },
    { profile: 'Desktop' },
    { remote: true },
    { remote: 'unknown' as const },
  ]) {
    const host = fixture(options)
    assert.equal(host.effects, 0)
    assert.equal(host.routes.size, 0)
  }
  const host = fixture()
  assert.equal(host.effects, 1)
  assert.deepEqual([...host.routes.keys()].sort(), operations.map((op) => prefix + op).sort())
  for (const route of host.routes.values()) {
    assert.deepEqual(route.methods, ['POST'])
    assert.equal(route.requestBody, 'buffered')
  }
  assert.equal(host.calls.length, 0)
  await host.cleanup()
})

test('forward status, JSON transcripts, PCM and engine errors without exposing request metadata', async () => {
  const wave = Uint8Array.of(0x52, 0x49, 0x46, 0x46, 0, 255)
  const replies = {
    status: Response.json({ asr: ['zh-CN'], tts: ['en-GB'] }),
    tts: new Response(wave, { headers: { 'content-type': 'audio/wav', 'cache-control': 'no-store' } }),
    asr: Response.json({ text: '测试' }),
  }
  const data = {
    status: {},
    asr: { language: 'zh-CN', audio: 'AA==' },
    tts: { text: 'Ready.', language: 'en-GB', rate: 0.9 },
  }
  const host = fixture({ run: async (op) => replies[op] })
  for (const op of operations) {
    const headers =
      op === 'tts'
        ? { host: '[::1]:3301', origin: 'dsh-app://app' }
        : op === 'asr'
          ? { host: 'localhost:3010' }
          : {}
    const result = await host.route(op)(request(op, { data: JSON.stringify(data[op]), headers }))
    const [method, body, signal] = host.calls.at(-1)!
    assert.equal(method, op)
    assert.deepEqual(body, data[op])
    assert.equal(signal.aborted, false)
    assert.equal(result, replies[op])
    if (op === 'tts') {
      assert.equal(result.headers.get('content-type'), 'audio/wav')
      assert.deepEqual(new Uint8Array(await result.arrayBuffer()), wave)
    }
  }
  await host.cleanup()
  for (const code of [422, 429, 502, 503, 504]) {
    const failure = Response.json({ error: 'unavailable' }, { status: code })
    const current = fixture({ run: async () => failure })
    assert.equal(await current.route('status')(request('status')), failure)
    await current.cleanup()
  }
})

test('no engine calls for unexpected methods, path, origin, authority or missing marker', async () => {
  const host = fixture()
  for (const op of operations) {
    for (const method of ['GET', 'HEAD', 'PUT', 'OPTIONS']) {
      await rejected(await host.route(op)(request(op, { method })), 403)
    }
    for (const path of [
      prefix + 'other',
      prefix + op + '/',
      prefix + op + '?key=unused',
      prefix + op + '#fragment',
    ]) {
      await rejected(await host.route(op)(request(op, { path })), 403)
    }
    for (const headers of [
      { host: null },
      { host: 'private.example.invalid' },
      { host: 'localhost.evil.invalid' },
      { host: '127.0.0.1:123456' },
      { origin: 'null' },
      { origin: 'http://localhost:31777' },
      { origin: 'dsh-app://app.evil.invalid' },
      { 'x-jarvis-voice': null },
      { 'x-jarvis-voice': '0' },
    ]) {
      await rejected(await host.route(op)(request(op, { headers })), 403)
    }
  }
  assert.equal(host.calls.length, 0)
  await host.cleanup()
})

test('require uncompressed JSON and enforce each byte limit before decoding', async () => {
  const host = fixture()
  for (const op of operations) {
    const serve = host.route(op)
    for (const headers of [
      { 'content-type': null },
      { 'content-type': 'text/plain' },
      { 'content-encoding': 'gzip' },
    ]) {
      await rejected(await serve(request(op, { headers })), 415)
    }
    for (const data of ['', 'not-json', Uint8Array.of(0x22, 0xff, 0x22)]) {
      await rejected(await serve(request(op, { data })), 400)
    }
    const alreadyRead = request(op)
    await alreadyRead.text()
    await rejected(await serve(alreadyRead), 400)
    const limit = limits[op]
    const declared = request(op, { headers: { 'content-length': String(limit + 1) } })
    await rejected(await serve(declared), 413)
    assert.equal(declared.bodyUsed, false)
    const multibyte = JSON.stringify({ text: '语'.repeat(Math.ceil(limit / 3)) })
    assert.ok(multibyte.length < limit)
    await rejected(await serve(request(op, { data: multibyte, headers: { 'content-length': '2' } })), 413)
    assert.equal((await serve(request(op, { data: '{}'.padEnd(limit) }))).status, 200)
  }
  assert.deepEqual(
    host.calls.map((args) => args[0]),
    operations,
  )
  await host.cleanup()
})

test('engine exceptions produce only a generic error and do not poison the next request', async () => {
  let failed = false
  const host = fixture({
    run: async () => {
      if (!failed) {
        failed = true
        throw Error('synthetic backend diagnostics')
      }
      return new Response('ok')
    },
  })
  await rejected(await host.route('asr')(request('asr')), 502)
  assert.equal(await (await host.route('asr')(request('asr'))).text(), 'ok')
  await host.cleanup()
})

test('cancel before reading, during body decoding, and after engine dispatch', async () => {
  let accept!: () => void
  const engaged = new Promise<void>((resolve) => {
    accept = resolve
  })
  const host = fixture({
    run: async (op, _body, signal) => {
      if (op === 'status') return new Response('ok')
      accept()
      await new Promise<void>((resolve) => signal.addEventListener('abort', () => resolve(), { once: true }))
      return new Response('discarded late audio')
    },
  })
  const before = request('asr', { signal: AbortSignal.abort() })
  await rejected(await host.route('asr')(before), 499)
  assert.equal(before.bodyUsed, false)
  const reading = new AbortController()
  const receiving = host.route('tts')(request('tts', { signal: reading.signal }))
  reading.abort()
  await rejected(await receiving, 499)
  assert.equal(host.calls.length, 0)
  const running = new AbortController()
  const active = host.route('tts')(request('tts', { signal: running.signal }))
  await engaged
  running.abort()
  await rejected(await active, 499)
  assert.equal(host.calls[0][2].aborted, true)
  assert.equal((await host.route('status')(request('status'))).status, 200)
  assert.equal(host.calls[1][2].aborted, false)
  await host.cleanup()
})

test('dispose aborts every active operation, rejects stale handlers and permits fresh registration', async () => {
  let count = 0,
    accept!: () => void
  const started = new Promise<void>((resolve) => {
    accept = resolve
  })
  const host = fixture({
    failRemoval: 'asr',
    run: async (op, _body, signal) => {
      if (++count > 3) return new Response('new activation')
      if (count === 3) accept()
      await new Promise<void>((resolve) => signal.addEventListener('abort', () => resolve(), { once: true }))
      if (op === 'asr') throw Error('cancelled')
      return new Response('late result')
    },
  })
  const stale = host.route('asr')
  const pending = operations.map((op) => host.route(op)(request(op)))
  await started
  const dispose = host.cleanup
  const disposing = dispose()
  assert.ok(host.calls.every((call) => call[2].aborted))
  await disposing
  for (const response of await Promise.all(pending)) await rejected(response, 499)
  await dispose()
  assert.equal(host.routes.size, 0)
  assert.deepEqual(host.removed.sort(), operations.map((op) => prefix + op).sort())
  host.install()
  await rejected(await stale(request('asr')), 499)
  assert.equal(host.calls.length, 3)
  assert.equal(await (await host.route('asr')(request('asr'))).text(), 'new activation')
  await host.cleanup()
})

test('registration conflict rolls back every owned handler without touching another owner', async () => {
  for (const conflict of operations) {
    const host = fixture({ conflict })
    const owned = [...host.routes.values()]
    for (const route of owned) await rejected(await route.fetch(request('status')), 499)
    await host.cleanup()
    assert.equal(host.routes.size, 0)
    assert.ok(host.removed.every((path) => path !== prefix + conflict))
    assert.equal(host.removed.length, owned.length)
    assert.equal(host.calls.length, 0)
  }
})
