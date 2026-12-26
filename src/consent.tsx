import React, { useLayoutEffect, useRef, useState } from 'react'

// Never inherit a grant from settings storage, URL parameters or a previous page.
export const warnings = {
  pair: [
    '连接本机语音服务？',
    '仅向 127.0.0.1:17861 发送本次配对码和空状态请求。请确认服务由你本人启动。选择离线引擎后，听写音频或朗读文字将交给该本机进程。不会自动启用云端。',
  ],
  remoteAsr: [
    '允许 API 云端听写？',
    '普通听写会通过本机服务将音频发送给你配置的第三方识别服务，可能留存录音并计费。仅本次授权，唤醒与打断后的听写仍限本地。',
  ],
  remoteTts: [
    '允许 API 云端合成？',
    '试听和朗读文本将经本机服务发送给你配置的第三方合成服务，可能被留存并计费。授权自动朗读后新回复、流式分句也可能外发。',
  ],
  model: [
    '打开模型选择器？',
    '仅尝试打开当前会话的原生模型菜单。宿主可能联网加载模型列表。请手动核对模型及费用后选择。',
  ],
  screenshot: [
    '截取一帧并保存到本机？',
    '浏览器将请求你选择要截取的窗口或屏幕。图像可能包含敏感信息。只保存一张 PNG，不申请系统音频，不发送到聊天或云端。若宿主不支持，请使用系统截图键。',
  ],
  localReply: [
    '启用本地简短应答？',
    '唤醒、指令和模拟报告可使用本机音色或已授权的本地适配器播报。旁人可能听到。单独说唤醒词后，播完短答会再打开一次本地麦克风接收指令。不会为应答自动改用云端音色。',
  ],
  cloudAsr: [
    '允许云端识别？',
    '本地识别不可用时，普通听写的音频可能传给浏览器的识别服务商，服务商可能留存录音。唤醒始终限本地。',
  ],
  cloudTts: [
    '允许云端播报？',
    '授权后还需手选远程音色，自动优选始终只用本地音色。使用远程系统音色时，试听文本或助手回复正文可能传给语音服务商。若同时启用自动朗读，新回复或尚未完成的分句也可能被发送。',
  ],
  bargeIn: [
    '允许说话打断？',
    '每次朗读时会短暂使用麦克风检测音量，包括自动朗读。检测在本机完成，可能被环境声触发。结束后停止采集。打断后继续听写需另行授权。',
  ],
  pageAccess: [
    '允许适配当前聊天页面？',
    '仅在这个页面观察新消息的角色和状态。只有开启朗读才提取新助手正文。可在核对后填入草稿或操作原生按钮。网站能看到填入的内容，可能自动保存或联网。关闭适配、切换地址或卸载后失效。',
  ],
  streamRead: [
    '边生成边朗读？',
    '分句可能不完整，后续修订无法撤回已经发出的声音。若另行授权云端音色，生成中的正文片段也可能发给服务商。',
  ],
  listenAfterBreak: [
    '打断后开始本地听写？',
    '检测到足够大的声音会中止播报，随即新开一次限时本地识别。请在提示后说出指令。环境噪音也可能误触发。听写不使用云端且需核对后再提交。',
  ],
  fill: [
    '填入当前网页？',
    '确认后会将核对过的文字放入当前网页的空输入框。网页可能立即保存、处理或上传草稿。扩展不会自动按发送。',
  ],
  sendDraft: [
    '发送页面上现有的草稿？',
    '请先在原页面核对文字、附件和当前会话。确认后将点击宿主的发送按钮，可能调用在线模型、工具或其他服务。',
  ],
  clear: [
    '打开空白对话？',
    '只尝试操作当前网站或 DSH 的新建会话控件。会离开当前页面，旧记录会保留。如有未保存内容请取消。',
  ],
  autoRead: [
    '自动朗读新回复？',
    '插件会处理新回复的助手正文，周围的人可能听到内容。若另行允许云端音色，正文可能传给语音服务商。',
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
export function Notice({ item, close }: { item: Action; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opened = useRef(location.href)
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
  }, [item.risk])
  return (
    <dialog className="jv jv-notice" aria-label={title} ref={dialog} onCancel={close}>
      <small>J.A.R.V.I.S.　/　隐私确认</small>
      <h3>{title}</h3>
      <p>{body}</p>
      <p>
        {['install', 'send', 'sendDraft', 'clear', 'fill', 'model', 'screenshot'].includes(item.risk)
          ? '仅执行这一次。'
          : item.risk === 'pageAccess'
            ? '仅授权当前页面。'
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
            // Restore the page editor's focusability before filling a confirmed draft.
            dialog.current?.close()
            if (opened.current === location.href) item.accept()
            close()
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
