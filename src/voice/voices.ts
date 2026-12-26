import type { Settings } from '../settings'

type VoiceInfo = Pick<SpeechSynthesisVoice, 'lang' | 'name' | 'localService'>
type Language = Settings['language']

/** Parse the advertised voice tag, never the operating system's locale.
 * Examples include en_GB, en-Latn-GB, zh-Hans-CN and cmn-Hans-CN. */
function locale(tag: string) {
  const [code, ...parts] = tag.trim().toLowerCase().replace(/_/g, '-').split('-')
  const region = parts.find((p) => /^[a-z]{2}$/.test(p))
  return {
    code: code === 'cmn' ? 'zh' : code,
    region: region === 'uk' ? 'gb' : region,
    simplified: parts.includes('hans'),
  }
}

/** Service locality is a hard boundary. Name and language are only ranking hints. */
function score(voice: VoiceInfo, language: string, cloud: boolean): number {
  if (typeof voice?.lang !== 'string' || !voice.lang.trim()) return -1
  if (voice.localService !== true && !(cloud === true && voice.localService === false)) return -1
  const tag = locale(voice.lang)
  const desired = locale(language)
  if (tag.code !== desired.code) return -1
  const match = tag.region === desired.region || (desired.region === 'cn' && tag.simplified && !tag.region)
  const preferred = /\b(daniel|george|oliver|ryan|arthur|male|kangkang|yunxi|yunyang)\b|康康|云希|云扬/i.test(
    voice.name,
  )
  return (voice.localService ? 100 : 0) + (match ? 20 : 0) + (preferred ? 2 : 0)
}

export function chooseVoice<T extends VoiceInfo>(
  voices: readonly T[],
  language: string,
  allowCloud: boolean,
): T | undefined {
  let best: T | undefined
  let top = -1
  for (const voice of voices) {
    const weight = score(voice, language, allowCloud)
    if (weight > top) {
      best = voice
      top = weight
    }
  }
  return best
}

/** For the opt-in settings selector. Reject entries without an addressable URI.
 * A duplicate URI cannot select both a local and a remote synth, so prefer local. */
export function listSystemVoices(
  synth: SpeechSynthesis | undefined,
  language: Language,
  allowCloud: boolean,
): SpeechSynthesisVoice[] {
  try {
    const candidates = (synth?.getVoices() ?? [])
      .map((voice) => ({ voice, weight: score(voice, language, allowCloud) }))
      .filter(
        ({ voice, weight }) => weight >= 0 && typeof voice.voiceURI === 'string' && voice.voiceURI.trim(),
      )
      .sort((a, b) => b.weight - a.weight)
    const seen = new Set<string>()
    return candidates
      .filter(({ voice }) => {
        if (seen.has(voice.voiceURI)) return false
        seen.add(voice.voiceURI)
        return true
      })
      .map(({ voice }) => voice)
  } catch {
    return []
  }
}

/** Only hold this token for the duration of one speech queue. A service
 * change under an existing URI must not switch local speech to remote. */
export function voiceKey(voice: SpeechSynthesisVoice): string {
  return JSON.stringify([voice.voiceURI, voice.name, voice.lang, voice.localService])
}

export interface VoiceRequest {
  language: Language
  primary: Language
  chosen: string
  alternate?: string
  localOnly: boolean
  allowCloud: boolean
}

export function selectSystemVoice(voices: SpeechSynthesisVoice[], request: VoiceRequest) {
  const { language, primary, chosen, alternate, localOnly, allowCloud } = request
  const selected = chosen ? voices.filter((v) => v.voiceURI === chosen) : voices
  if (language === primary) {
    if (chosen && !selected.length) return
    // Automatic selection remains local even with the cloud permission on.
    const remote = !!chosen && !localOnly && allowCloud === true
    return (
      chooseVoice(selected, language, remote) ??
      (localOnly ? chooseVoice(voices, language, false) : undefined)
    )
  }
  // An automatic language change can never select a new remote service.
  const other = alternate ? voices.filter((v) => v.voiceURI === alternate) : voices
  if (alternate && !other.length) return
  return (
    chooseVoice(other, language, false) ??
    chooseVoice(voices, language, false) ??
    chooseVoice(selected, primary, false)
  )
}

export function synthesisError(code: string): string {
  switch (code) {
    case 'voice-unavailable':
    case 'language-unavailable':
      return '音色或语言已不可用，请刷新音色后重选'
    case 'audio-busy':
      return '音频输出已被占用，请稍后手动试听'
    case 'audio-hardware':
      return '音频输出不可用，请检查扬声器后重试'
    case 'not-allowed':
      return '播放被宿主限制，请回到前台手动试听'
    case 'network':
      return '语音服务连接失败，未切换服务'
    case 'interrupted':
    case 'canceled':
      return '朗读被中断，请手动重试'
    default:
      return '系统语音播放失败，请重新选择音色'
  }
}

/** Publications can be empty, split into batches, or arrive without an event.
 * The finite probes below only read the current synthesizer's voice list.
 * They never start a microphone, install a voice, or retry an utterance. */
export function resolveSystemVoice(
  synth: SpeechSynthesis,
  request: VoiceRequest,
  pin: string | undefined,
  signal: AbortSignal,
  ready: (voice: SpeechSynthesisVoice) => void,
  waiting: () => void,
  fail: (message: string) => void,
) {
  const { chosen, language, primary, localOnly } = request
  let finished = false
  const timers: ReturnType<typeof setTimeout>[] = []
  const cleanup = () => {
    finished = true
    timers.forEach(clearTimeout)
    synth.removeEventListener?.('voiceschanged', probe)
    signal.removeEventListener('abort', cleanup)
  }
  const reject = (message: string) => {
    cleanup()
    if (!signal.aborted) fail(message)
  }
  function probe() {
    if (finished || signal.aborted) return
    try {
      const voices = synth.getVoices()
      const picked = pin ? voices.find((v) => voiceKey(v) === pin) : selectSystemVoice(voices, request)
      if (picked) {
        cleanup()
        ready(picked)
        return
      }
      if (pin) return reject('当前音色已变化，已停止朗读，请刷新音色后重试')
      // An existing but disallowed URI is not a reason to wait for a different service.
      if (language === primary && chosen && voices.some((v) => v.voiceURI === chosen))
        return reject('所选音色不符合当前语言或隐私设置，请重新选择')
      if (
        localOnly &&
        !chosen &&
        voices.some((v) => typeof v.lang === 'string' && locale(v.lang).code === locale(language).code)
      )
        return reject('没有可用的本地应答音色')
    } catch {
      reject('无法读取系统音色，请手动刷新')
    }
  }
  probe()
  if (finished || signal.aborted) return
  waiting()
  if (signal.aborted) return
  signal.addEventListener('abort', cleanup, { once: true })
  synth.addEventListener?.('voiceschanged', probe)
  for (const delay of [160, 480, 1100, 2300, 3500]) timers.push(setTimeout(probe, delay))
  timers.push(
    setTimeout(
      () =>
        reject(
          chosen ? '所选音色不可用，请刷新音色或重新选择' : '未找到可用的本地音色，请检查系统音色后手动重试',
        ),
      4000,
    ),
  )
}
