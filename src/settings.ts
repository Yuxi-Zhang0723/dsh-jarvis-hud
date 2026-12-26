/** Only presentation preferences may be restored without a fresh decision. */
export interface Settings {
  pageAccess: boolean
  snap: number
  grouped: boolean
  ghost: boolean
  depth: number
  ripple: number
  focusGlow: number
  streamBoost: number
  streamRead: boolean
  listenAfterBreak: boolean
  vad: boolean
  vadThreshold: number
  vadSilence: number
  enabled: boolean
  hud: boolean
  panel: boolean
  collapsed: boolean
  effects: boolean
  grid: boolean
  particles: boolean
  scanlines: boolean
  glow: boolean
  reactor: boolean
  motion: boolean
  hover: boolean
  click: boolean
  replyScan: boolean
  stream: boolean
  intensity: number
  density: number
  scanSpeed: number
  opacity: number
  speed: number
  fps: 30 | 60
  adaptive: boolean
  diagnostics: boolean
  instrumentsFolded: boolean
  sound: boolean
  wakeSensitivity: number
  noiseSuppression: boolean
  bargeIn: boolean
  voice: boolean
  cloudAsr: boolean
  cloudTts: boolean
  autoSend: boolean
  autoRead: boolean
  language: 'zh-CN' | 'en-GB'
  rate: number
  volume: number
  tts: 'system' | 'bridge'
  systemVoice: string
  simulatedMeters: boolean
  spin: number
  drift: number
  flow: number
  pulse: number
  interactionSpeed: number
  hudKey: string
  speakKey: string
}
export const permissionsOff = {
  systemVoice: '',
  streamRead: false,
  listenAfterBreak: false,
  voice: false,
  bargeIn: false,
  cloudAsr: false,
  cloudTts: false,
  autoSend: false,
  autoRead: false,
}
export const cinema = {
  depth: 1,
  ripple: 1,
  focusGlow: 1,
  streamBoost: 1,
  effects: true,
  grid: true,
  particles: true,
  scanlines: true,
  glow: true,
  reactor: true,
  motion: true,
  hover: true,
  click: true,
  replyScan: true,
  stream: true,
  simulatedMeters: true,
  spin: 1,
  drift: 1,
  flow: 1,
  pulse: 1,
  interactionSpeed: 1,
  intensity: 0.86,
  density: 54,
  scanSpeed: 0.85,
  opacity: 0.82,
  speed: 1,
  fps: 60 as const,
}
export const ultra = {
  ...cinema,
  depth: 1.65,
  ripple: 1.45,
  focusGlow: 1.32,
  streamBoost: 1.65,
  spin: 1.24,
  drift: 1.25,
  flow: 1.55,
  pulse: 1.14,
  intensity: 1.18,
  density: 95,
  scanSpeed: 1.1,
}
export const performanceMode = {
  ...cinema,
  effects: false,
  reactor: false,
  particles: false,
  glow: false,
  scanlines: false,
  hover: false,
  click: false,
  replyScan: false,
  stream: false,
  motion: false,
  fps: 30 as const,
}
export const defaults: Settings = {
  ...cinema,
  ...permissionsOff,
  pageAccess: false,
  snap: 14,
  grouped: false,
  ghost: false,
  vad: true,
  vadThreshold: 0.055,
  vadSilence: 950,
  enabled: true,
  hud: true,
  panel: true,
  adaptive: true,
  diagnostics: false,
  instrumentsFolded: false,
  sound: true,
  wakeSensitivity: 0.5,
  noiseSuppression: true,
  collapsed: false,
  language: 'zh-CN',
  rate: 0.95,
  volume: 0.8,
  tts: 'system',
  hudKey: 'Alt+Shift+H',
  speakKey: 'Alt+Shift+J',
}
export const bounds = {
  depth: [0, 2, 0.05],
  ripple: [0, 2, 0.05],
  focusGlow: [0, 2, 0.05],
  streamBoost: [0, 2, 0.05],
  snap: [0, 40, 1],
  vadThreshold: [0.01, 0.2, 0.005],
  vadSilence: [400, 2500, 50],
  wakeSensitivity: [0, 1, 0.01],
  spin: [0, 2, 0.05],
  drift: [0, 2, 0.05],
  flow: [0, 2, 0.05],
  pulse: [0, 2, 0.05],
  interactionSpeed: [0.25, 2, 0.05],
  intensity: [0, 1.5, 0.01],
  density: [0, 120, 1],
  scanSpeed: [0.2, 3, 0.05],
  opacity: [0.4, 1, 0.01],
  speed: [0.2, 2, 0.05],
  rate: [0.5, 2, 0.05],
  volume: [0, 1, 0.01],
} as const
export const preferenceKey = 'dsh.jarvis.visual.v1'
const saved = [
  'snap',
  'grouped',
  'ghost',
  'depth',
  'ripple',
  'focusGlow',
  'streamBoost',
  'vad',
  'vadThreshold',
  'vadSilence',
  'enabled',
  'hud',
  'adaptive',
  'diagnostics',
  'instrumentsFolded',
  'sound',
  'wakeSensitivity',
  'noiseSuppression',
  'panel',
  'collapsed',
  'effects',
  'grid',
  'particles',
  'scanlines',
  'glow',
  'reactor',
  'motion',
  'hover',
  'click',
  'replyScan',
  'stream',
  'intensity',
  'density',
  'scanSpeed',
  'opacity',
  'speed',
  'fps',
  'simulatedMeters',
  'spin',
  'drift',
  'flow',
  'pulse',
  'interactionSpeed',
  'hudKey',
  'speakKey',
  'language',
  'rate',
  'volume',
] as const

export function shortcut(e: Pick<KeyboardEvent, 'ctrlKey' | 'metaKey' | 'altKey' | 'shiftKey' | 'code'>) {
  if (!(e.ctrlKey || e.metaKey || e.altKey) || !/^Key[A-Z]$/.test(e.code)) return ''
  return [
    e.ctrlKey && 'Ctrl',
    e.metaKey && 'Meta',
    e.altKey && 'Alt',
    e.shiftKey && 'Shift',
    e.code.slice(-1),
  ]
    .filter(Boolean)
    .join('+')
}
export function encode(s: Settings): string {
  return JSON.stringify(Object.fromEntries(saved.map((k) => [k, s[k]])))
}
export function restore(value?: string | null): Settings {
  const s = { ...defaults }
  try {
    const parsed: Record<string, unknown> = JSON.parse(value ?? '{}')
    if (!parsed || typeof parsed !== 'object') return s
    // v1 called the purely decorative gauge "telemetry". No metrics have ever been sent.
    if (!Object.hasOwn(parsed, 'simulatedMeters') && typeof parsed.telemetry === 'boolean')
      parsed.simulatedMeters = parsed.telemetry
    for (const k of saved) {
      const v = parsed[k]
      if (typeof v === 'boolean' && typeof s[k] === 'boolean') Object.assign(s, { [k]: v })
      if (k === 'language' && (v === 'zh-CN' || v === 'en-GB')) s.language = v
      if (k === 'fps' && (v === 30 || v === 60)) s.fps = v
      if (
        (k === 'speakKey' || k === 'hudKey') &&
        typeof v === 'string' &&
        /^(?=Ctrl|Meta|Alt)(Ctrl\+)?(Meta\+)?(Alt\+)?(Shift\+)?[A-Z]$/.test(v)
      )
        s[k] = v
      if (k in bounds && typeof v === 'number' && Number.isFinite(v)) {
        const [min, max] = bounds[k as keyof typeof bounds]
        Object.assign(s, { [k]: Math.min(max, Math.max(min, k === 'density' ? Math.round(v) : v)) })
      }
    }
    if (s.speakKey === s.hudKey) {
      s.speakKey = defaults.speakKey
      s.hudKey = defaults.hudKey
    }
  } catch {
    /* A damaged preference never grants a permission. */
  }
  return s
}
