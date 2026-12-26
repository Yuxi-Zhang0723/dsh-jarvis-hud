import phrases from '../config/phrases.json'

const allowed = new Set<string>(Object.values(phrases).flat())
export const maxPackSize = 12 * 1024 * 1024
const maxClipSize = 1024 * 1024

/** Only the narrow canonical PCM format produced by voice_pack.py is accepted.
 * No filenames, source paths, executable code, metadata, encoded links or codecs. */
function pcm(encoded: unknown): Blob {
  if (
    typeof encoded !== 'string' ||
    encoded.length > Math.ceil(maxClipSize / 3) * 4 ||
    encoded.length % 4 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)
  )
    throw Error()
  const binary = atob(encoded)
  if (
    binary.length <= 44 ||
    binary.length > maxClipSize ||
    binary.length % 2 ||
    binary.slice(0, 4) !== 'RIFF' ||
    binary.slice(8, 16) !== 'WAVEfmt ' ||
    binary.slice(36, 40) !== 'data'
  )
    throw Error()
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  const view = new DataView(bytes.buffer)
  const word = (n: number) => view.getUint16(n, true)
  const dword = (n: number) => view.getUint32(n, true)
  const hz = dword(24)
  if (
    dword(4) !== bytes.length - 8 ||
    dword(16) !== 16 ||
    word(20) !== 1 ||
    word(22) !== 1 ||
    hz < 8000 ||
    hz > 48000 ||
    dword(28) !== hz * 2 ||
    word(32) !== 2 ||
    word(34) !== 16 ||
    dword(40) !== bytes.length - 44 ||
    dword(40) > hz * 16
  )
    throw Error()
  return new Blob([bytes], { type: 'audio/wav' })
}
export function parseClips(data: string): Map<string, Blob> {
  if (data.length > maxPackSize) throw Error()
  const input = JSON.parse(data)
  if (
    input?.version !== 1 ||
    Object.keys(input).length !== 2 ||
    typeof input.clips !== 'object' ||
    !input.clips ||
    Array.isArray(input.clips)
  )
    throw Error()
  const clips = new Map<string, Blob>()
  for (const [text, sound] of Object.entries(input.clips)) {
    if (!allowed.has(text)) throw Error()
    clips.set(text, pcm(sound))
  }
  if (!clips.size) throw Error()
  return clips
}
