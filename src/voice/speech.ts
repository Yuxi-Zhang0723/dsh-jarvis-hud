import type { Settings } from '../settings'
import { SpeechQueue } from './stream'

// The local-only members are experimental and absent from some lib.dom releases.
export interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  processLocally?: boolean
  onresult: ((event: { resultIndex: number; results: SpeechRecognitionResultList }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start(track: MediaStreamTrack): void
  stop?(): void
  abort(): void
}

interface RecognitionConstructor {
  new (): Recognition
  install?(options: { langs: string[]; processLocally: true }): Promise<boolean>
  available?(options: { langs: string[]; processLocally: true }): Promise<string>
}

export interface SpeechWindow {
  SpeechRecognition?: RecognitionConstructor
  webkitSpeechRecognition?: RecognitionConstructor
}

export type LocalSupport =
  | 'available'
  | 'downloadable'
  | 'downloading'
  | 'unavailable'
  | 'unsupported'
  | 'blocked'
  | 'unknown'

type Route = { recognizer: Recognition; local: boolean }
interface Probe {
  status: LocalSupport
  route?: Route
}

/**
 * Resolve capability without asking for microphone permission or installing a
 * language pack. A policy failure here is not a denied microphone permission.
 */
export async function probeRecognition(
  host: SpeechWindow,
  language: string,
  wake = false,
  allowCloud = false,
): Promise<Probe> {
  try {
    const Constructor = host.SpeechRecognition ?? host.webkitSpeechRecognition
    if (!Constructor) return { status: 'unsupported' }
    const recognizer = new Constructor()
    recognizer.lang = language
    recognizer.continuous = wake
    recognizer.interimResults = false
    let status: LocalSupport = 'unsupported'
    // Setting an unknown property would create a meaningless expando.
    if (typeof recognizer.processLocally === 'boolean' && Constructor.available) {
      const result = await Constructor.available({ langs: [language], processLocally: true })
      if (result === 'available') {
        recognizer.processLocally = true
        if (recognizer.processLocally === true)
          return { status: 'available', route: { recognizer, local: true } }
        return { status: 'unknown' }
      }
      if (result !== 'downloadable' && result !== 'downloading' && result !== 'unavailable')
        return { status: 'unknown' }
      status = result
    }
    // A browser-managed one-shot route can send audio to a provider. Never
    // make it available to the local diagnostic, wake or interruption routes.
    return !wake && allowCloud === true ? { status, route: { recognizer, local: false } } : { status }
  } catch (error) {
    const name = error && typeof error === 'object' && 'name' in error ? error.name : ''
    return { status: name === 'NotAllowedError' || name === 'SecurityError' ? 'blocked' : 'unknown' }
  }
}

export async function prepareRecognition(
  host: SpeechWindow,
  language: string,
  wake: boolean,
  allowCloud: boolean,
): Promise<Route | undefined> {
  return (await probeRecognition(host, language, wake, allowCloud)).route
}

export function localDiagnostic(status: LocalSupport, web = false): string {
  const fallback = web ? '可用键盘输入' : '可用 DSH 原生输入'
  const messages: Record<LocalSupport, string> = {
    available: '本地识别可用，尚未开启麦克风',
    downloadable: '语言包尚未就绪，请手动准备后重试',
    downloading: '语言包正在准备，完成后请重新检查',
    unavailable: `当前语言不支持离线识别，${fallback}`,
    unsupported: `当前环境不支持可验证的离线识别，${fallback}`,
    blocked: `本地识别被宿主策略限制，${fallback}`,
    unknown: '无法确认本地识别能力，请手动重试',
  }
  return messages[status]
}

export function recognitionError(code: string): string {
  switch (code) {
    case 'audio-capture':
      return '采音中断，请检查默认输入设备后重试'
    case 'no-speech':
      return '没有听到语音，请检查麦克风后重试'
    case 'language-not-supported':
      return '当前语言不可用，请重新检查语言包'
    case 'service-not-allowed':
      return '识别服务被宿主限制，请改用键盘输入'
    case 'network':
      return '识别服务连接失败，已停止，请手动重试'
    case 'aborted':
      return '识别已中断，请手动重试'
    default:
      return '识别服务不可用，请手动重试'
  }
}

/**
 * Higher sensitivity lowers the minimum confidence. A missing or zero score
 * cannot authenticate the wake word. The explicit one-shot button still works.
 */
export function confidentWake(confidence: number | undefined, sensitivity: number): boolean {
  if (typeof confidence !== 'number' || !Number.isFinite(confidence) || confidence > 1) return false
  const level = Number.isFinite(sensitivity) ? Math.max(0, Math.min(1, sensitivity)) : 0.5
  return confidence >= (95 - 60 * level) / 100
}

/** A wake word must start the final utterance, not appear in an unrelated sentence. */
export function afterWakeWord(text: string): string | undefined {
  const match =
    /^(?:(?:hey[，,。.!！\s-]+|嘿[，,。.!！\s-]*))?(?:jarvis(?![a-z0-9_'’])|贾维斯|賈維斯)[，,：:。.!！?？\s-]*/i.exec(
      text.trim(),
    )
  return match ? text.trim().slice(match[0].length).trim() : undefined
}

type Feature = 'hud' | 'reactor' | 'glow'
const features: Record<string, Feature> = {
  hud: 'hud',
  界面: 'hud',
  全息界面: 'hud',
  平视显示器: 'hud',
  reactor: 'reactor',
  '3dreactor': 'reactor',
  '3d': 'reactor',
  反应堆: 'reactor',
  '3d反应堆': 'reactor',
  电弧反应堆: 'reactor',
  glow: 'glow',
  发光: 'glow',
  光晕: 'glow',
  发光效果: 'glow',
}

/** Only exact UI commands are handled here. Never parse model output as a command. */
export function skinCommand(text: string): Partial<Settings> | undefined {
  const normalized = text.toLowerCase().replace(/[\s，,。.!！?？-]/g, '')
  const match =
    /^(?:请)?(开启|打开|显示|关闭|隐藏|turnon|turnoff|enable|disable|show|hide)(?:the)?(.+)$/.exec(normalized)
  if (!match) return
  const [, verb, target] = match
  if (!target || !verb || !Object.hasOwn(features, target)) return
  const key = features[target]!
  const on = /^(开启|打开|显示|turnon|enable|show)$/.test(verb)
  return { [key]: on }
}

export { chooseVoice } from './voices'

// Completed and streaming replies share exactly the same punctuation rules.
export function* phrases(text: string): Generator<string> {
  const queue = new SpeechQueue('reply')
  if (!queue.finish(text)) return
  for (let part = queue.shift(); part; part = queue.shift()) yield part
}

export type LocalCommand = 'status' | 'progress' | 'scan' | 'hello' | 'louder' | 'quieter' | 'mute' | 'unmute'

const localCommands: Record<LocalCommand, RegExp> = {
  status:
    /^(?:报告(?:系统)?状态|(?:系统)?状态报告|系统状态|report(?:system)?status|(?:system)?status(?:report)?)$/,
  progress: /^(?:报告)?扫描进度$|^(?:report)?scanprogress$/,
  scan: /^(?:开始|启动|执行|模拟|运行)(?:模拟)?扫描$|^(?:start|run|begin)(?:a)?(?:simulated)?scan$/,
  hello: /^(?:你好|您好|hello|hi)$/,
  louder: /^(?:调高|提高|增大)音量$|^volumeup$/,
  quieter: /^(?:调低|降低|减小)音量$|^volumedown$/,
  mute: /^(?:静音|关闭播报声音|mute)$/,
  unmute: /^(?:取消静音|解除静音|恢复播报声音|unmute)$/,
}

/** Data-free local actions. Generic greetings remain normal input unless local replies are enabled. */
export function localCommand(text: string, greetings: boolean): LocalCommand | undefined {
  const command = text
    .toLowerCase()
    .replace(/[\s，,。.!！?？-]/g, '')
    .replace(/^(请|please)/, '')
  return (Object.keys(localCommands) as LocalCommand[]).find(
    (key) => (key !== 'hello' || greetings) && localCommands[key].test(command),
  )
}

export type VoiceAction =
  | 'scrollUp'
  | 'scrollDown'
  | 'top'
  | 'bottom'
  | 'sendDraft'
  | 'clear'
  | 'model'
  | 'screenshot'

/** Exact spoken UI intents only. The host owns confirmation and execution. */
export function voiceCommand(text: string): VoiceAction | undefined {
  const command = text
    .toLowerCase()
    .replace(/[\s，,。.!！?？-]/g, '')
    .replace(/^(请|please)/, '')
  if (
    /^(?:(?:切换|选择|更换|打开)(?:当前)?模型(?:菜单|列表)?|(?:switch|choose|change|select|open)(?:the)?model(?:menu|list)?)$/.test(
      command,
    )
  )
    return 'model'
  if (/^(?:截图|截屏|屏幕截图|保存截图|(?:take|save)?(?:a)?screenshot|capturescreen)$/.test(command))
    return 'screenshot'
  if (/^(?:向|往)?上(?:滚动?|翻页?)$|^scrollup$/.test(command)) return 'scrollUp'
  if (/^(?:向|往)?下(?:滚动?|翻页?)$|^scrolldown$/.test(command)) return 'scrollDown'
  if (/^(?:滚动到|滚到|回到|跳到|返回)(?:顶部|最上面|开头)$|^(?:scrollto|goto)(?:the)?top$/.test(command))
    return 'top'
  if (/^(?:滚动到|滚到|回到|跳到|返回)(?:底部|最下面|末尾)$|^(?:scrollto|goto)(?:the)?bottom$/.test(command))
    return 'bottom'
  if (/^发送(?:当前|上屏|输入框中的?)?(?:草稿|输入框内容|内容)$|^send(?:the|current)?draft$/.test(command))
    return 'sendDraft'
  if (
    /^清空(?:当前)?(?:会话|对话|聊天|聊天记录)$|^clear(?:the|current)?(?:conversation|chat|session)$/.test(
      command,
    )
  )
    return 'clear'
}
