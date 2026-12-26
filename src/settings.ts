import { activeProfile, keyNames, systemKeys, validKey, type Desktop, type KeyProfile } from './keyboard'
export { shortcut, keyNames } from './keyboard'
/** Only presentation preferences may be restored without a fresh decision. */
export interface Settings {
  journal: boolean
  journalFolded: boolean
  panelDuration: number
  scanEcho: number
  interference: number
  cueStyle: 'soft' | 'clear'
  muted: boolean
  localReply: boolean
  adaptiveVolume: boolean
  rateEn: number
  pitch: number
  pitchEn: number
  pause: number
  pauseEn: number
  keyProfile: KeyProfile
  optionsKey: string
  wakeKey: string
  muteKey: string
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
  tts: 'system' | 'bridge' | 'offline' | 'remote'
  offlineAsr: boolean
  remoteAsr: boolean
  bootSequence: boolean
  targeting: boolean
  bootDuration: number
  reticleSpeed: number
  bootSound: boolean
  radial: boolean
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
  offlineAsr: false,
  remoteAsr: false,
  systemVoice: '',
  localReply: false,
  streamRead: false,
  listenAfterBreak: false,
  voice: false,
  bargeIn: false,
  cloudAsr: false,
  cloudTts: false,
  autoSend: false,
  autoRead: false,
}
// Original cinematic tuning. Echo is the decay of the trailing scan, interference
// is restrained lateral distortion. All 0..2 optics controls are unitless multipliers.
export const cinema = {
  // Startup in milliseconds and lock speed in multiples of the quiet sweep.
  bootSequence: true,
  targeting: true,
  bootDuration: 1800,
  reticleSpeed: 1,
  scanEcho: 0.8,
  interference: 0.35,
  panelDuration: 230,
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
  // Slow counter-rotation and a broad breathing envelope, leaving text in focus.
  spin: 0.74,
  drift: 1,
  flow: 1,
  pulse: 0.78,
  interactionSpeed: 1,
  intensity: 0.74,
  density: 42,
  scanSpeed: 0.85,
  opacity: 0.82,
  speed: 1,
  fps: 60 as const,
}
export const ultra = {
  ...cinema,
  reticleSpeed: 1.35,
  scanEcho: 1.25,
  interference: 0.65,
  panelDuration: 280,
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
  bootSequence: false,
  targeting: false,
  scanEcho: 0,
  interference: 0,
  panelDuration: 0,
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
// Bilingual voice profiles. Rates and pitches are speech engine multipliers.
// Sentence pauses use milliseconds. These are listening presets, never an actor's voiceprint.
export const voiceProfiles = {
  rate: 0.95,
  pitch: 0.9,
  pause: 120,
  rateEn: 0.9,
  pitchEn: 0.85,
  pauseEn: 150,
  adaptiveVolume: true,
  volume: 0.8,
}
export const defaults: Settings = {
  ...cinema,
  ...permissionsOff,
  bootSound: false,
  radial: true,
  journal: false,
  journalFolded: false,
  muted: false,
  cueStyle: 'soft',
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
  ...voiceProfiles,
  tts: 'system',
  keyProfile: 'auto',
  ...systemKeys('classic'),
}
export const bounds = {
  bootDuration: [600, 4000, 50],
  reticleSpeed: [0, 2, 0.05],
  panelDuration: [0, 600, 10],
  scanEcho: [0, 2, 0.05],
  interference: [0, 2, 0.05],
  rateEn: [0.5, 2, 0.05],
  pitch: [0.5, 1.5, 0.05],
  pitchEn: [0.5, 1.5, 0.05],
  pause: [0, 800, 10],
  pauseEn: [0, 800, 10],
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
  'bootSequence',
  'targeting',
  'reticleSpeed',
  'bootDuration',
  'bootSound',
  'radial',
  'keyProfile',
  'panelDuration',
  'journal',
  'journalFolded',
  'scanEcho',
  'interference',
  'cueStyle',
  'muted',
  'rateEn',
  'pitch',
  'pitchEn',
  'pause',
  'pauseEn',
  'adaptiveVolume',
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
  'language',
  'rate',
  'volume',
] as const

// An automatic profile serializes only deliberate edits. A backup made on
// Windows inherits the Mac defaults when imported on a Mac and vice versa.
export function encode(s: Settings, device: Desktop = 'classic'): string {
  const base = systemKeys(activeProfile(s.keyProfile, device))
  return JSON.stringify(
    Object.fromEntries([...saved, ...keyNames.filter((k) => s[k] !== base[k])].map((k) => [k, s[k]])),
  )
}
export function restore(value?: string | null, device: Desktop = 'classic'): Settings {
  const s: Settings = { ...defaults, ...systemKeys(device) }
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
      if (k === 'cueStyle' && (v === 'soft' || v === 'clear')) s.cueStyle = v
      if (k === 'fps' && (v === 30 || v === 60)) s.fps = v
      if (k in bounds && typeof v === 'number' && Number.isFinite(v)) {
        const [min, max] = bounds[k as keyof typeof bounds]
        Object.assign(s, { [k]: Math.min(max, Math.max(min, k === 'density' ? Math.round(v) : v)) })
      }
    }
    if (parsed.keyProfile === 'windows' || parsed.keyProfile === 'mac' || parsed.keyProfile === 'classic')
      s.keyProfile = parsed.keyProfile
    const base = systemKeys(activeProfile(s.keyProfile, device))
    Object.assign(s, base)
    const edits = new Set<(typeof keyNames)[number]>()
    for (const key of keyNames) {
      const value = parsed[key]
      // v1.3 saved all four defaults even when the user never edited them.
      if (!Object.hasOwn(parsed, 'keyProfile') && value === defaults[key]) continue
      if (validKey(value)) {
        s[key] = value
        edits.add(key)
      }
    }
    // Two explicit assignments for one chord indicate an ambiguous backup.
    const ambiguous = [...edits].filter((k) => s[k] && [...edits].some((j) => j !== k && s[j] === s[k]))
    for (const key of ambiguous) {
      s[key] = base[key]
      edits.delete(key)
    }
    // Prefer deliberate overrides when an OS change assigns a new default to an
    // existing key. Leave the other command unbound instead of deleting unrelated edits.
    const occupied = new Set<string>()
    for (const name of [...edits, ...keyNames.filter((name) => !edits.has(name))]) {
      const key = s[name]
      if (!key) continue
      if (occupied.has(key)) s[name] = ''
      else occupied.add(key)
    }
  } catch {
    /* A damaged preference never grants a permission. */
  }
  return s
}
