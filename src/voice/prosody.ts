import type { Settings } from '../settings'

type Language = Settings['language']

/** Numbers and symbols inherit the requested locale. Keep acronyms such as HUD in Chinese text. */
export function spokenLanguage(text: string, preferred: Language): Language {
  if (/\p{Script=Han}/u.test(text)) return 'zh-CN'
  if (/[a-z]{2,}/i.test(text)) return 'en-GB'
  return preferred
}

function clamp(value: number, min: number, max: number, fallback: number) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback
}

export interface Prosody {
  language: Language
  rate: number
  pitch: number
  volume: number
  pause: number
}

/**
 * Adaptive gain uses only the phrase and a short-lived scalar from this queue.
 * No time-of-day, device volume, microphone or playback samples are inspected.
 * User gain is always the ceiling, including the first phrase and a volume of zero.
 */
export function prosody(text: string, s: Settings, previous?: number): Prosody {
  const language = spokenLanguage(text, s.language)
  const english = language === 'en-GB'
  const rate = clamp(english ? s.rateEn : s.rate, 0.5, 2, 0.95)
  const pitch = clamp(english ? s.pitchEn : s.pitch, 0.5, 1.5, 0.9)
  const pause = clamp(english ? s.pauseEn : s.pause, 0, 800, 0)
  const ending = text.trimEnd().replace(/["'”’）)」』】\]]+$/u, '')
  const weight = /[。.!！？?…]$/u.test(ending)
    ? 1
    : /[；;:：]$/u.test(ending)
      ? 0.65
      : /[,，、]$/u.test(ending)
        ? 0.4
        : 0
  const cap = clamp(s.volume, 0, 1, 0)
  let volume = cap
  if (s.adaptiveVolume) {
    const emphatic = /[！!]{2}|\b[A-Z]{5,}\b/u.test(text)
    const long = text.length >= (english ? 90 : 40)
    const target = cap * (1 - (emphatic ? 0.12 : 0) - (long ? 0.05 : 0))
    volume = previous === undefined ? target : Math.min(cap, previous * 0.4 + target * 0.6)
  }
  return { language, rate, pitch, volume, pause: Math.round(pause * weight) }
}
