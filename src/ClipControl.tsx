import React, { useRef, useState } from 'react'
import type { Props } from './Panel'
import { maxPackSize, parseClips } from './clipPack'

export function ClipControl({ runtime: r, state }: Props) {
  const [hint, setHint] = useState('')
  const chooser = useRef<HTMLInputElement>(null)
  return (
    <div className="jv-pack">
      <p>Piper / Coqui · 本地短应答包</p>
      <p>
        仅处理你手动选择的 .jvpack。限 12
        MiB，仅留在内存。固定短答优先用本地录制的成品，动态文字仍交给所选语音引擎。
      </p>
      <input
        hidden
        type="file"
        accept=".jvpack"
        ref={chooser}
        onChange={async (e) => {
          const input = e.currentTarget
          const file = input.files?.[0]
          input.value = ''
          if (!e.nativeEvent.isTrusted || !file || !state.settings.localReply) return
          try {
            if (file.size > maxPackSize || !file.name.endsWith('.jvpack')) throw Error()
            // Only read this user-selected object. No directory enumeration, path storage or file upload.
            const clips = parseClips(await file.text())
            if (chooser.current !== input || !input.isConnected || !r.snapshot().settings.localReply) return
            r.loadClips(clips)
            setHint('')
          } catch {
            setHint('无法读取。请检查应答包格式和大小。')
          }
        }}
      />
      <div className="jv-line">
        <button
          type="button"
          onClick={(e) => {
            if (e.isTrusted) chooser.current?.click()
          }}
        >
          选择本地应答包
        </button>
        <span>{state.clipCount} 条</span>
        <button
          disabled={!state.clipCount}
          onClick={() => {
            r.loadClips(new Map())
            setHint('')
          }}
        >
          移除应答包
        </button>
      </div>
      {hint && <p role="status">{hint}</p>}
    </div>
  )
}
