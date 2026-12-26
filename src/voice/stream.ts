/** Never persist deltas. Bound the text held while comparing speech to the final message. */
const LIMIT = 64 * 1024
const MAX_PHRASE = 140
const closing = /^[。！？!?…；;."'”’）)」』】\]]+/u
const abbreviation = /(?:^|\s)(?:(?:mr|mrs|ms|dr|prof|st|sr|jr|vs|etc|e\.g|i\.e)|(?:[A-Za-z]\.)*[A-Za-z])\.$/i

/** A trailing digit followed by a dot can still become a decimal in the next delta. */
function periodEnds(text: string, index: number, sealed: boolean): boolean {
  const next = text[index + 1]
  if (next && /[\da-z_]/i.test(next)) return false
  const before = text.slice(0, index + 1)
  if (!next && !sealed && /\d\.$/.test(before)) return false
  return !abbreviation.test(before)
}

/**
 * Search only a bounded prefix. Keep decimals, common abbreviations, closing
 * quotes, punctuation runs and short phrases together. Prefer the last word
 * boundary over splitting a long unpunctuated English passage mid-word.
 */
function boundary(tail: string, sealed: boolean): number {
  let offset = 0
  let count = 0
  let word = 0
  let han = false
  for (const char of tail) {
    if (++count > MAX_PHRASE) break
    if (char === '.' && !periodEnds(tail, offset, sealed)) {
      offset++
      continue
    }
    if (/[。？！!?…；;\n.]/u.test(char)) {
      const end = offset + char.length
      const suffix = closing.exec(tail.slice(end, end + 8))?.[0] ?? ''
      return end + suffix.length
    }
    offset += char.length
    if (/\p{Script=Han}/u.test(char)) han = true
    if (/[\s，,、:：]/u.test(char)) {
      // Keep numeric groupings (1,234) and times (14:30) intact across chunks.
      const numeric =
        /[, :]/.test(char) && /\d/.test(tail[offset - 2] ?? '') && (!tail[offset] || /\d/.test(tail[offset]))
      if (!numeric) {
        word = offset
        if (/[，,、:：]/u.test(char)) {
          // A punctuation-separated language change should switch voices even
          // in a short sentence. Keep acronyms embedded in a Chinese clause.
          const ahead = tail.slice(offset, offset + 24).trimStart()
          const languageChange = han
            ? /^[A-Za-z]?[a-z]{2,}/.test(ahead)
            : /^\p{Script=Han}/u.test(ahead) && /[a-z]{2}/i.test(tail.slice(0, offset))
          if (languageChange || count >= (han ? 18 : 45)) return offset
        }
      }
    }
  }
  if (sealed && offset === tail.length) return offset
  if (count < MAX_PHRASE) return 0
  if (word >= offset / 2) return word
  // One delta may end between the two halves of an emoji.
  if (/[\uD800-\uDBFF]/.test(tail[offset - 1])) offset--
  return offset
}

export type SpeechPurpose = 'stream' | 'reply' | 'preview' | 'local' | 'wake'

export class SpeechQueue {
  private text = ''
  private cursor = 0
  sealed = false
  monitorUntil?: number
  announced = false
  lastVolume?: number
  readonly voicePins = new Map<string, string>()

  constructor(
    readonly purpose: SpeechPurpose = 'stream',
    readonly completion?: string,
  ) {}

  get localOnly(): boolean {
    return this.purpose === 'local' || this.purpose === 'wake'
  }

  get pending(): boolean {
    return this.cursor < this.text.length
  }

  append(delta: string): boolean {
    if (this.sealed || this.text.length + delta.length > LIMIT) return false
    this.text += this.text ? delta : delta.trimStart()
    return true
  }

  /**
   * Only the portion already handed to speech is committed. The final copy
   * supersedes all pending text. If it contradicts that prefix, do not read
   * either the speculative tail or the entire message a second time.
   */
  finish(finalText: string): boolean {
    if (this.sealed || finalText.length > LIMIT || !finalText.trim()) return false
    const full = finalText.trimStart()
    const spoken = this.text.slice(0, this.cursor).trimEnd()
    if (!full.startsWith(spoken)) return false
    this.text = full.slice(spoken.length)
    this.cursor = 0
    this.sealed = true
    return true
  }

  /** Emit a complete sentence, a bounded long phrase, or the last sealed tail. */
  shift(): string | undefined {
    while (this.cursor < this.text.length) {
      const tail = this.text.slice(this.cursor)
      const length = boundary(tail, this.sealed)
      if (!length) return
      const part = tail.slice(0, length).trim()
      this.cursor += length
      if (part && !/^[\s\p{P}]+$/u.test(part)) return part
    }
  }

  clear(): void {
    this.text = ''
    this.cursor = 0
    this.sealed = true
    this.lastVolume = undefined
    this.voicePins.clear()
  }
}
