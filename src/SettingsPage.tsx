import React, { useState, useEffect } from 'react'
import { bounds, cinema, ultra, performanceMode, shortcut, type Settings, encode, restore } from './settings'
import { useConsent } from './consent'
import type { Props } from './Panel'
type Flag = { [K in keyof Settings]: Settings[K] extends boolean ? K : never }[keyof Settings]
const effects: [Flag, string][] = [
  ['hud', 'HUD 背景'],
  ['panel', '悬浮面板'],
  ['diagnostics', '独立仪表面板'],
  ['grouped', '组合拖动面板'],
  ['ghost', '闲置面板半隐'],
  ['adaptive', '空闲自动降帧'],
  ['sound', '本地提示与扫描音'],
  ['effects', '特效总开关'],
  ['motion', '动态效果'],
  ['reactor', '三维反应堆'],
  ['grid', '电路网格'],
  ['scanlines', '周期扫描线'],
  ['particles', '粒子'],
  ['glow', '光晕'],
  ['click', '点击脉冲'],
  ['hover', '悬浮流光'],
  ['stream', '流式入场'],
  ['replyScan', '回复扫描'],
  ['simulatedMeters', '模拟仪表'],
]
const sliders = {
  depth: '动态景深',
  ripple: '三维扰动',
  focusGlow: '扫描焦点',
  streamBoost: '回复联动',
  snap: '吸附距离 · px',
  vadThreshold: '发声阈值 · RMS',
  vadSilence: '静音端点 · ms',
  wakeSensitivity: '唤醒灵敏度',
  spin: '反应堆转速',
  drift: '粒子速度',
  flow: '电路流速',
  pulse: '光晕频率',
  interactionSpeed: '交互动效速度',
  intensity: '光晕强度',
  density: '粒子数量',
  scanSpeed: '扫描速度',
  opacity: '面板不透明度',
  speed: '动画速度',
  rate: '朗读速度',
  volume: '音量',
}
export function SettingsPage({ runtime: r, state: { settings: s, voice: v, failure } }: Props) {
  const consent = useConsent()
  const [configuration, setConfiguration] = useState('')
  const [hint, setHint] = useState('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  useEffect(() => {
    // Do not initialize the browser voice catalog before opt-in.
    const synth = s.voice && s.tts === 'system' ? window.speechSynthesis : undefined
    if (!synth || typeof synth.getVoices !== 'function') {
      setVoices([])
      return
    }
    const list = () =>
      setVoices(
        synth
          .getVoices()
          .filter(
            (v) =>
              v.lang.slice(0, 2).toLowerCase() === s.language.slice(0, 2) &&
              (v.localService === true || (s.cloudTts && v.localService === false)),
          ),
      )
    list()
    synth.addEventListener?.('voiceschanged', list)
    return () => synth.removeEventListener?.('voiceschanged', list)
  }, [s.voice, s.language, s.cloudTts, s.tts])
  const toggle = (k: Flag, label: string, disabled = false) => (
    <label className="jv-toggle" key={k}>
      {label}
      <input
        type="checkbox"
        checked={s[k]}
        disabled={disabled}
        onChange={(e) => {
          const yes = e.currentTarget.checked
          if (
            yes &&
            (k === 'cloudTts' ||
              k === 'cloudAsr' ||
              k === 'autoRead' ||
              k === 'autoSend' ||
              k === 'bargeIn' ||
              k === 'streamRead' ||
              k === 'listenAfterBreak' ||
              k === 'pageAccess')
          ) {
            consent.ask(k, () => {
              if (
                r.snapshot().settings.voice ||
                (k === 'pageAccess' && r.web && r.snapshot().settings.enabled)
              )
                r.patch({ [k]: true })
            })
          } else r.patch({ [k]: yes })
        }}
      />
    </label>
  )
  const slide = (k: keyof typeof bounds) => {
    const [min, max, step] = bounds[k]
    return (
      <label key={k} className="jv-slide">
        {sliders[k]}
        <output>
          {s[k].toFixed(['snap', 'density', 'vadSilence'].includes(k) ? 0 : k === 'vadThreshold' ? 3 : 2)}
        </output>
        <input
          type="range"
          value={s[k]}
          min={min}
          max={max}
          step={step}
          onChange={(e) => r.patch({ [k]: e.currentTarget.valueAsNumber })}
        />
      </label>
    )
  }
  const hotkey = (k: 'hudKey' | 'speakKey', label: string) => (
    <label className="jv-line">
      {label}
      <button
        type="button"
        data-jv-capture=""
        onFocus={() => setHint('按下带 Ctrl、Alt 或 Meta 的字母组合键。')}
        onKeyDown={(e) => {
          if (e.key === 'Tab' || e.key === 'Escape') return
          e.preventDefault()
          e.stopPropagation()
          const key = shortcut(e)
          if (!key) return
          if (key === s[k === 'hudKey' ? 'speakKey' : 'hudKey']) return setHint('这两个快捷键不能相同。')
          r.patch({ [k]: key })
          setHint('快捷键已更新。如果与宿主冲突，请另选组合。')
        }}
      >
        {s[k]}
      </button>
    </label>
  )
  return (
    <section className="jv jv-settings" aria-label="J.A.R.V.I.S. 设置">
      {consent.dialog}
      {failure && <p role="alert">{failure} 已停用皮肤。可先选性能模式，再重新启用。</p>}
      <header>
        <div>
          <small>J.A.R.V.I.S. &nbsp; / &nbsp; 01</small>
          <h2>{r.web ? '网页全息叠加' : '全息界面'}</h2>
        </div>
        {toggle('enabled', '启用皮肤')}
      </header>
      {r.web && (
        <section>
          <div className="jv-line">
            <h3>页面适配</h3>
            {toggle('pageAccess', '允许当前页面适配', !s.enabled)}
          </div>
          <p>
            {['chatgpt.com', 'chat.openai.com'].includes(location.hostname) ? 'ChatGPT' : '通用语义标签'} ·
            默认仅叠加。授权后只跟踪接下来新一轮的助手消息，朗读还需单独开启。切换页面地址后请重新授权。网页结构不匹配时请手动操作。
          </p>
        </section>
      )}
      <section>
        <div className="jv-line">
          <h3>外观与动效</h3>
          <button onClick={() => r.patch(cinema)}>电影模式</button>
          <button onClick={() => r.patch(ultra)}>超感模式</button>
          <button onClick={() => r.patch(performanceMode)}>性能模式</button>
        </div>
        <p>性能模式保留静态网格。特效关闭时，三维、粒子、扫线、光晕和交互动效暂停。</p>
        <div className="jv-grid">{effects.map(([k, t]) => toggle(k, t))}</div>
        <div className="jv-grid jv-ranges">
          {(
            [
              'depth',
              'ripple',
              'focusGlow',
              'streamBoost',
              'snap',
              'intensity',
              'density',
              'scanSpeed',
              'opacity',
              'speed',
              'spin',
              'drift',
              'flow',
              'pulse',
              'interactionSpeed',
            ] as const
          ).map(slide)}
          <label className="jv-line">
            目标帧率
            <select value={s.fps} onChange={(e) => r.patch({ fps: e.target.value === '30' ? 30 : 60 })}>
              <option>30</option>
              <option>60</option>
            </select>
          </label>
        </div>
        <p>
          窗口失焦时暂停动效。开启自适应后，空闲时降至 12 帧。双击标题可复位单块面板，位置只保存在此浏览器。
        </p>
        <button onClick={r.resetLayout}>复位全部面板</button>
        <button onClick={r.scan}>预览全屏扫描</button>
        <button onClick={() => r.patch({ panel: true, collapsed: false })}>展开面板</button>
      </section>
      <section>
        <div className="jv-line">
          <h3>语音交互</h3>
          {toggle('voice', '本次启用', !s.enabled)}
        </div>
        {r.web ? (
          <p>
            网页输入须逐条确认。请只在信任的页面使用麦克风。扩展不会请求自动发送，也不会访问网站内部接口。
          </p>
        ) : (
          <>
            <p>
              DSH 原生输入由宿主管理。请先指定 SenseVoice
              本地模型，自动模式可能使用云端。皮肤不会替你开始录音。
            </p>
            <button
              onClick={() => {
                if (!r.openNative()) setHint('请在 DSH 插件管理中查找「语音输入」。')
              }}
            >
              前往 DSH 原生语音
            </button>
          </>
        )}
        {s.voice && (
          <>
            <div className="jv-grid">
              <label className="jv-line">
                语言
                <select
                  value={s.language}
                  onChange={(e) => r.patch({ language: e.target.value === 'zh-CN' ? 'zh-CN' : 'en-GB' })}
                >
                  <option value="zh-CN">中文</option>
                  <option value="en-GB">English · UK</option>
                </select>
              </label>
              <label className="jv-line">
                音源
                <select
                  value={s.tts}
                  onChange={(e) => {
                    if (e.target.value === 'bridge')
                      consent.ask('bridge', () => {
                        if (r.hasBridge()) r.patch({ tts: 'bridge' })
                      })
                    else r.patch({ tts: 'system' })
                  }}
                >
                  <option value="system">系统优选</option>
                  {!r.web && (
                    <option value="bridge" disabled={!r.hasBridge()}>
                      本地桥接{r.hasBridge() ? '' : '（未接入）'}
                    </option>
                  )}
                </select>
              </label>
              {slide('wakeSensitivity')}
              {toggle('noiseSuppression', '麦克风降噪')}
              {toggle('vad', '语音端点检测')}
              {slide('vadThreshold')}
              {slide('vadSilence')}
              {toggle('bargeIn', '说话打断朗读')}
              {toggle('listenAfterBreak', '打断后本地听写', !s.bargeIn)}
              {slide('rate')}
              {slide('volume')}
              {toggle('autoRead', '自动朗读新回复', r.web && !s.pageAccess)}
              {toggle('streamRead', '边生成边朗读', !s.autoRead)}
              {!r.web && toggle('autoSend', '跳过确认并自动发送')}
            </div>
            {s.tts === 'system' && (
              <label className="jv-line">
                本次系统音色
                <select
                  value={s.systemVoice}
                  onChange={(e) => r.patch({ systemVoice: e.target.value })}
                  style={{ maxWidth: '100%' }}
                >
                  <option value="">自动优选本地音色</option>
                  {voices.map((v, i) => (
                    <option key={i} value={v.voiceURI}>
                      {v.localService ? '本地' : '云端'} · {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </label>
            )}
            <p>
              灵敏度越高，唤醒所需置信度越低。发声阈值越高，越不易被噪音触发。端点检测在说话后持续静音时提前收音。打断后请等提示再说下一句。只在前台按次启动，失焦即停止。
              {r.web ? '页面适配关闭时仍可控制皮肤。' : '自动发送可能触发 DSH 工具操作。'}
            </p>
            <button onClick={() => r.voice.preview()}>试听</button>
            <button onClick={r.stop}>停止</button>
            <button onClick={() => consent.ask('install', () => void r.voice.installLanguage())}>
              准备本地语言包（可能联网）
            </button>
            <p role="status">{v.message}</p>
            <div className="jv-risk">
              <b>云端权限 · 仅本次</b>
              <p>
                默认只使用本地语音。授权后浏览器可能传出音频或文本。两个开关独立，唤醒始终限本地。刷新后授权失效。
              </p>
              <div className="jv-grid">
                {toggle('cloudAsr', '允许云端识别')}
                {toggle('cloudTts', '允许云端播报', s.tts === 'bridge')}
              </div>
            </div>
          </>
        )}
      </section>
      <section>
        <h3>快捷键</h3>
        <p>点选后按组合键。只在当前窗口非编辑区生效。</p>
        <div className="jv-grid">
          {hotkey('hudKey', '切换背景')}
          {hotkey('speakKey', '语音输入 / 停止')}
        </div>
        <details>
          <summary>本机配置备份与恢复</summary>
          <p>
            可把下方偏好 JSON 保存到
            private/preferences.local.json。恢复时仅粘贴普通偏好。不要填写密钥、路径或音色。权限不会导出或导入。
          </p>
          <textarea
            aria-label="本机偏好 JSON"
            rows={4}
            maxLength={8192}
            spellCheck={false}
            autoComplete="off"
            value={configuration}
            onChange={(e) => setConfiguration(e.currentTarget.value)}
          />
          <button onClick={() => setConfiguration(encode(s))}>显示当前配置</button>
          <button
            onClick={() => {
              try {
                const obj = JSON.parse(configuration)
                if (
                  !obj ||
                  typeof obj !== 'object' ||
                  Array.isArray(obj) ||
                  !Object.keys(JSON.parse(encode(s))).some((k) => Object.hasOwn(obj, k))
                )
                  throw Error()
                r.patch(restore(configuration))
                setConfiguration('')
                setHint('已导入本机偏好，语音授权已关闭。')
              } catch {
                setHint('配置格式无效，未进行更改。')
              }
            }}
          >
            应用并关闭语音
          </button>
        </details>
        <p role="status">{hint}</p>
        <button
          onClick={() => {
            setConfiguration('')
            r.reset()
            setHint('已清除本地偏好并关闭语音。')
          }}
        >
          清除偏好并恢复默认值
        </button>
      </section>
    </section>
  )
}
