/**
 * One foreground utterance. Never write audio to disk, enumerate devices or
 * pass the input stream to a provider. The caller owns explicit route consent.
 */
const RATE = 16_000
const MAX_SECONDS = 15
const MAX_BYTES = 4 * 1024 * 1024

export interface Transcript {
  text: string
  confidence?: number
}

export function canCapture(): boolean {
  return typeof MediaRecorder === 'function' && typeof OfflineAudioContext === 'function'
}

/** Convert browser-resampled audio to a bounded mono PCM16 RIFF file. */
export function encodePcm16(audio: AudioBuffer): Blob {
  const frames = Math.min(audio.length, RATE * MAX_SECONDS)
  if (audio.sampleRate !== RATE || !(frames > 0) || !audio.numberOfChannels || audio.numberOfChannels > 8)
    throw new Error('Unsupported microphone buffer')
  const bytes = new Uint8Array(44 + frames * 2)
  const view = new DataView(bytes.buffer)
  const label = (off: number, tag: string) => bytes.set(new TextEncoder().encode(tag), off)
  const u16 = (off: number, n: number) => view.setUint16(off, n, true)
  const u32 = (off: number, n: number) => view.setUint32(off, n, true)
  label(0, 'RIFF')
  u32(4, bytes.length - 8)
  label(8, 'WAVE')
  label(12, 'fmt ')
  u32(16, 16)
  u16(20, 1)
  u16(22, 1)
  u32(24, RATE)
  u32(28, RATE * 2)
  u16(32, 2)
  u16(34, 16)
  label(36, 'data')
  u32(40, frames * 2)
  const channels = Array.from({ length: audio.numberOfChannels }, (_, i) => audio.getChannelData(i))
  for (let i = 0; i < frames; i++) {
    let sample = 0
    for (const channel of channels) sample += channel[i]
    const value = Math.max(-1, Math.min(1, sample / channels.length))
    view.setInt16(44 + i * 2, Math.round(value * (value < 0 ? 32768 : 32767)), true)
  }
  const wav = new Blob([bytes], { type: 'audio/wav' })
  bytes.fill(0)
  return wav
}

/** Decode only our own MediaRecorder output. decodeAudioData resamples using
 * the offline context rate; no output device or worklet permissions required. */
async function decode(chunks: Blob[], signal: AbortSignal) {
  signal.throwIfAborted()
  const encoded = await new Blob(chunks).arrayBuffer()
  chunks.length = 0
  signal.throwIfAborted()
  const context = new OfflineAudioContext(1, 1, RATE)
  const decoded = await context.decodeAudioData(encoded)
  try {
    signal.throwIfAborted()
    return encodePcm16(decoded)
  } finally {
    for (let i = 0; i < decoded.numberOfChannels; i++) decoded.getChannelData(i).fill(0)
  }
}

/**
 * finish() is different from abort(). Only the former may yield a WAV. The
 * microphone is shut down synchronously before any decoding or service call.
 */
export function startCapture(stream: MediaStream, signal: AbortSignal, releaseInput: () => void) {
  signal.throwIfAborted()
  const recorder = new MediaRecorder(stream)
  const chunks: Blob[] = []
  let size = 0
  let finishing = false
  let settled = false
  let released = false
  function release() {
    if (released) return
    released = true
    releaseInput()
  }
  let resolve!: (audio: Blob | PromiseLike<Blob>) => void
  let reject!: (error: unknown) => void
  const completed = new Promise<Blob>((ok, fail) => {
    resolve = ok
    reject = fail
  })
  function cleanup() {
    settled = true
    recorder.onstop = recorder.ondataavailable = recorder.onerror = null
    signal.removeEventListener('abort', cancel)
    clearTimeout(deadline)
    release()
  }
  function cancel() {
    if (settled) return
    cleanup()
    chunks.length = 0
    try {
      if (recorder.state !== 'inactive') recorder.stop()
    } catch {
      /* Input is already closed. */
    }
    reject(new Error('Microphone recording stopped'))
  }
  function finish() {
    if (settled || finishing || signal.aborted) return
    finishing = true
    try {
      recorder.stop()
      release()
    } catch {
      cancel()
    }
  }
  const deadline = setTimeout(finish, MAX_SECONDS * 1000)
  signal.addEventListener('abort', cancel, { once: true })
  recorder.ondataavailable = (event) => {
    if (settled || signal.aborted || !event.data.size) return
    size += event.data.size
    if (size > MAX_BYTES) return cancel()
    chunks.push(event.data)
  }
  recorder.onerror = cancel
  recorder.onstop = () => {
    if (settled) return
    if (!finishing || signal.aborted || !chunks.length) return cancel()
    cleanup()
    resolve(decode(chunks, signal))
  }
  try {
    recorder.start(250)
  } catch {
    cancel()
  }
  return { finish, completed }
}

/** Never surface provider response bodies, URLs, credentials or driver details. */
export function serviceError(error: unknown, remote: boolean, action: '听写' | '播报'): string {
  const route = remote ? '远程' : '本机'
  const name = error && typeof error === 'object' && 'name' in error ? error.name : ''
  switch (name) {
    case 'MissingModelError':
      return `${route}${action}模型未就绪，请检查模型配置`
    case 'PairingError':
      return '语音服务配对失效，请重新连接'
    case 'ServiceUnavailableError':
      return '本机语音服务未连接，请检查服务后重试'
    case 'TimeoutError':
      return `${route}${action}超时，请手动重试`
    case 'EngineError':
      return `${route}${action}引擎不可用，请检查配置`
    default:
      return `${route}${action}失败，请检查语音服务后重试`
  }
}
