/** Never persist deltas. Bound the text held while comparing speech to the final message. */
const LIMIT = 64 * 1024

export class SpeechQueue {
  private text = ''
  private cursor = 0
  sealed = false
  monitorUntil?: number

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
      const window = /^.{1,140}/su.exec(tail)?.[0]
      if (!window) return
      const punctuation = /[。！？!?；;\n]|\.(?=\s|$)/u.exec(window)
      let length = punctuation ? punctuation.index + 1 : window.length
      if (!this.sealed && !punctuation) {
        if ([...window].length < 140) return
        // One delta can end between the two halves of an emoji.
        if (/[\uD800-\uDBFF]$/.test(window)) length--
      }
      const part = window.slice(0, length).trim()
      this.cursor += length
      if (part) return part
    }
  }

  clear(): void {
    this.text = ''
    this.cursor = 0
    this.sealed = true
  }
}
