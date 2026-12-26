import React, { useLayoutEffect, useRef, useState } from 'react'

// Never inherit a grant from settings storage, URL parameters or a previous page.
export const warnings = {
  cloudAsr: [
    '允许云端识别？',
    '本地识别不可用时，普通听写的音频可能传给浏览器的识别服务商，服务商可能留存录音。唤醒始终限本地。',
  ],
  cloudTts: [
    '允许云端播报？',
    '使用远程系统音色时，试听文本或助手回复正文可能传给语音服务商。若同时启用自动朗读，新的完整回复也可能被发送。',
  ],
  bargeIn: [
    '允许说话打断？',
    '每次朗读时会短暂使用麦克风检测音量，包括自动朗读。检测在本机完成，可能被环境声触发。结束后停止采集，不自动听写。',
  ],
  autoRead: [
    '自动朗读新回复？',
    '插件会处理新完成的助手正文，周围的人可能听到内容。若另行允许云端音色，正文可能传给语音服务商。',
  ],
  autoSend: [
    '跳过发送确认？',
    '普通识别结果将直接交给 DSH，可能发送到远程模型并触发工具。误识别的旁人说话也可能被提交。',
  ],
  bridge: [
    '使用外部合成适配器？',
    '适配器会收到朗读文本。插件无法核实它是否在本机推理或记录数据。仅在你已确认该提供方可信时继续。',
  ],
  install: [
    '下载语言包？',
    '浏览器可能连接语言包服务并传出语言选择、IP 地址等请求信息。拒绝下载不会开启云端识别。',
  ],
  send: [
    '交给当前 DSH 会话？',
    '核对过的语音文本将由 DSH 处理。若使用远程主机或在线模型，文本可能离开本机，也可能触发工具。',
  ],
} as const
export type Risk = keyof typeof warnings
type Action = { risk: Risk; accept: () => void }
function Notice({ item, close }: { item: Action; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [title, body] = warnings[item.risk]
  useLayoutEffect(() => {
    const surface = dialog.current!
    if (typeof surface.showModal !== 'function') {
      close()
      return
    }
    surface.showModal()
    // The operation must still have a foreground page when it is accepted.
    window.addEventListener('blur', close)
    return () => {
      window.removeEventListener('blur', close)
      surface.close()
    }
  }, [item])
  return (
    <dialog className="jv jv-notice" aria-label={title} ref={dialog} onCancel={close}>
      <small>J.A.R.V.I.S.　/　隐私确认</small>
      <h3>{title}</h3>
      <p>{body}</p>
      <p>
        {['install', 'send'].includes(item.risk)
          ? '仅执行这一次。'
          : '仅对当前窗口的本次启用生效，关闭语音或刷新后失效。'}
      </p>
      <footer>
        <button type="button" autoFocus onClick={close}>
          取消
        </button>
        <button
          type="button"
          onClick={(event) => {
            if (!event.isTrusted || document.hidden || !document.hasFocus()) return
            close()
            item.accept()
          }}
        >
          我已了解，继续
        </button>
      </footer>
    </dialog>
  )
}
export function useConsent(active = true) {
  const [pending, set] = useState<Action>()
  useLayoutEffect(() => {
    if (!active) set(undefined)
  }, [active])
  const ask = (risk: Risk, accept: () => void) => set({ risk, accept })
  return { ask, dialog: pending ? <Notice item={pending} close={() => set(undefined)} /> : null }
}
