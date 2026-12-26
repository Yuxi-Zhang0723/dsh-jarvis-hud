/** A single manually selected frame. Never request system audio or clipboard
 * access and never store the picture in settings, logs, chat or a remote URL. */
export async function captureFrame(signal: AbortSignal): Promise<Blob> {
  if (signal.aborted || document.hidden || !document.hasFocus()) throw Error()
  // Security boundary: only called directly from the trusted confirmation click.
  // The browser must ask for a surface on every invocation. No silent fallback.
  const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false })
  const video = document.createElement('video')
  const stop = () => {
    for (const t of stream.getTracks()) t.stop()
    video.srcObject = null
  }
  signal.addEventListener('abort', stop, { once: true })
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    if (signal.aborted) throw Error()
    video.muted = true
    video.srcObject = stream
    await Promise.race([
      video.play(),
      new Promise<void>((_, reject) => {
        timer = setTimeout(() => reject(Error()), 4000)
      }),
    ])
    const width = video.videoWidth,
      height = video.videoHeight
    if (signal.aborted || !width || !height || width * height > 34_000_000) throw Error()
    const c = document.createElement('canvas')
    c.width = width
    c.height = height
    const ctx = c.getContext('2d')
    if (!ctx) throw Error()
    ctx.drawImage(video, 0, 0)
    stop()
    return await new Promise<Blob>((resolve, reject) =>
      c.toBlob((b) => (b && !signal.aborted ? resolve(b) : reject(Error())), 'image/png'),
    )
  } finally {
    clearTimeout(timer)
    signal.removeEventListener('abort', stop)
    stop()
  }
}
export function saveCapture(blob: Blob) {
  const url = URL.createObjectURL(blob)
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = 'JARVIS-' + Date.now() + '.png'
    link.rel = 'noopener'
    link.click()
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }
}
