import React, { useEffect, useState } from 'react'
import type { Props } from './Panel'
import {
  activeProfile,
  composing,
  desktopLabels,
  duplicates,
  formatKey,
  keyLabels,
  keyNames,
  problem,
  shortcut,
  systemKeys,
  type KeyName,
  type KeyProfile,
} from './keyboard'

/** Record only after an explicit click. Focus loss, Escape and Tab never save. */
export function ShortcutEditor({ runtime: r, state: { settings: s } }: Props) {
  const [recording, setRecording] = useState<KeyName>()
  const [notice, setNotice] = useState('')
  const os = activeProfile(s.keyProfile, r.device)
  const [rightAlt, setRightAlt] = useState(false)
  const base = systemKeys(os)
  function cancel(message = '') {
    setRecording(undefined)
    setRightAlt(false)
    setNotice(message)
  }
  useEffect(() => {
    const blur = () => cancel()
    window.addEventListener('blur', blur)
    return () => window.removeEventListener('blur', blur)
  }, [])
  function setKey(name: KeyName, value: string) {
    if (value && keyNames.some((k) => k !== name && s[k] === value))
      return setNotice('此组合已用于另一项操作。')
    const warning = problem(value, os, r.claimed)
    if (warning) return setNotice(warning)
    r.patch({ [name]: value })
    cancel(
      value ? '已设置 · ' + keyLabels[name] + '　' + formatKey(value, os) : '已取消绑定 · ' + keyLabels[name],
    )
  }
  function changeProfile(choice: KeyProfile) {
    const next = systemKeys(activeProfile(choice, r.device))
    for (const key of keyNames) if (s[key] !== base[key]) next[key] = s[key]
    if (duplicates(next)) return setNotice('自定义按键和新方案冲突。请先取消冲突绑定，或恢复本组默认值。')
    r.patch({ keyProfile: choice, ...next })
    cancel('已切换方案。保留已修改或取消的绑定。')
  }
  return (
    <section aria-label="桌面快捷键">
      <div className="jv-line">
        <h3 tabIndex={-1} className="jv-hotkeys">
          快捷键
        </h3>
        <label className="jv-line">
          按键方案
          <select value={s.keyProfile} onChange={(e) => changeProfile(e.currentTarget.value as KeyProfile)}>
            <option value="auto">跟随系统 · {desktopLabels[r.device]}</option>
            <option value="windows">Windows</option>
            <option value="mac">macOS</option>
            <option value="classic">通用 · 旧版</option>
          </select>
        </label>
      </div>
      <p>
        {os === 'mac'
          ? '⌃ Control　⌥ Option　⇧ Shift　⌘ Command。'
          : os === 'windows'
            ? '请使用左 Alt，右 Alt 可能用于输入特殊字符。'
            : '默认使用 Alt + Shift。'}
        仅在前台非编辑区响应。语音输入与唤醒需先启用语音。
      </p>
      <div className="jv-keys">
        {keyNames.map((name) => {
          const key = s[name],
            capture = recording === name
          const issue = problem(key, os, r.claimed)
          return (
            <div className="jv-key-row" key={name}>
              <span>{keyLabels[name]}</span>
              <button
                type="button"
                data-jv-capture={name}
                className="jv-shortcut"
                aria-label={'设置' + keyLabels[name] + '快捷键'}
                title={formatKey(key, os, true)}
                aria-pressed={capture}
                onClick={(e) => {
                  if (e.isTrusted) {
                    e.currentTarget.focus()
                    if (capture) cancel()
                    else {
                      setRecording(name)
                      setNotice('按组合键，Esc 取消。')
                    }
                  }
                }}
                onBlur={() => {
                  if (capture) cancel()
                }}
                onKeyUp={(e) => {
                  if (e.code === 'AltRight') setRightAlt(false)
                }}
                onKeyDown={(e) => {
                  if (!capture || !e.isTrusted) return
                  if (e.key === 'Tab') {
                    cancel()
                    return
                  }
                  if (e.code === 'AltRight') setRightAlt(true)
                  if (composing(e.nativeEvent) || e.repeat) return
                  e.stopPropagation()
                  if (e.key === 'Escape') {
                    e.preventDefault()
                    cancel('已取消录制。')
                    return
                  }
                  if (['Meta', 'Control', 'Alt', 'Shift'].includes(e.key)) return
                  if (rightAlt && os === 'windows') {
                    setNotice('请使用左 Alt。')
                    return
                  }
                  const key = shortcut(e)
                  if (!key) {
                    e.preventDefault()
                    setNotice('请同时按两个修饰键和字母或数字。')
                    return
                  }
                  e.preventDefault()
                  setKey(name, key)
                }}
              >
                <kbd className="jv-keycap">{capture ? '等待按键…' : formatKey(key, os)}</kbd>
              </button>
              <button
                type="button"
                disabled={!key}
                aria-label={'取消绑定' + keyLabels[name]}
                onClick={() => setKey(name, '')}
              >
                清除
              </button>
              <button
                type="button"
                disabled={key === base[name]}
                aria-label={'还原' + keyLabels[name]}
                onClick={() => setKey(name, base[name])}
              >
                还原
              </button>
              {issue && <small role="status">{issue} 已暂停该项，请重新设置。</small>}
            </div>
          )
        })}
      </div>
      <p role="status">{notice || '点按键位开始录制。系统或网页拦截的组合键可能无法送达，请换一组。'}</p>
      <button
        type="button"
        onClick={() => {
          r.patch(base)
          cancel('已恢复当前方案的默认按键。')
        }}
      >
        恢复本组默认值
      </button>
    </section>
  )
}
