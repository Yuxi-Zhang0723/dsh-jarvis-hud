import { VoiceDiagnostics } from './VoiceDiagnostics'
import { ShortcutEditor } from './ShortcutEditor'
import { listSystemVoices } from './voice'
import { desktopLabels } from './keyboard'
import React, { useState, useEffect } from 'react'
import {
  bounds,
  cinema,
  ultra,
  performanceMode,
  voiceProfiles,
  type Settings,
  encode,
  restore,
} from './settings'
import { ClipControl } from './ClipControl'
import { useConsent } from './consent'
import type { Props } from './Panel'
type Flag = { [K in keyof Settings]: Settings[K] extends boolean ? K : never }[keyof Settings]
const effects: [Flag, string][] = [
  ['hud', 'HUD 背景'],
  ['bootSequence', '启动自检序列'],
  ['targeting', '目标锁定与标线'],
  ['radial', '环形快捷菜单'],
  ['bootSound', '首次交互时播放开机音'],
  ['panel', '悬浮面板'],
  ['diagnostics', '独立仪表面板'],
  ['journal', '状态日志面板'],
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
  bootDuration: '开机序列 · ms',
  reticleSpeed: '目标锁定速度',
  scanEcho: '扫描残影',
  interference: '微弱干扰',
  panelDuration: '面板过渡 · ms',
  pitch: '中文音高',
  pitchEn: '英文音高',
  rateEn: '英文语速',
  pause: '中文句间停顿 · ms',
  pauseEn: '英文句间停顿 · ms',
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
  rate: '中文语速',
  volume: '音量',
}
export function SettingsPage({ runtime: r, state }: Props) {
  const { settings: s, voice: v, failure, alert } = state
  const consent = useConsent()
  const [configuration, setConfiguration] = useState('')
  const [hint, setHint] = useState('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [catalogRefresh, refresh] = useState(0)
  useEffect(() => {
    // Only query the speech catalog after the user enables system speech.
    let synth: SpeechSynthesis | undefined
    try {
      if (s.voice && s.tts === 'system') synth = window.speechSynthesis
    } catch {
      /* Disabled by host */
    }
    const list = () => setVoices(listSystemVoices(synth, s.language, s.cloudTts))
    list()
    synth?.addEventListener?.('voiceschanged', list)
    return () => synth?.removeEventListener?.('voiceschanged', list)
  }, [s.voice, s.language, s.cloudTts, s.tts, catalogRefresh])
  const jump = (event: React.MouseEvent, where: string) => {
    const target = event.currentTarget.closest('.jv-settings')?.querySelector<HTMLElement>(where)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  }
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
              k === 'localReply' ||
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
          {s[k].toFixed(
            ['bootDuration', 'snap', 'density', 'vadSilence', 'panelDuration', 'pause', 'pauseEn'].includes(k)
              ? 0
              : k === 'vadThreshold'
                ? 3
                : 2,
          )}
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
  return (
    <section className="jv jv-settings" data-jv-os={r.device} aria-label="J.A.R.V.I.S. 设置">
      {consent.dialog}
      {alert && (
        <p role="alert">
          {alert} <button onClick={r.dismiss}>收起提示</button>
        </p>
      )}
      {failure && <p role="alert">{failure} 已停用皮肤。可先选性能模式，再重新启用。</p>}
      <header>
        <div>
          <small>J.A.R.V.I.S. &nbsp; / &nbsp; HUD · 1.5 · {desktopLabels[r.device]}</small>
          <h2>{r.web ? '网页全息叠加' : '全息界面'}</h2>
        </div>
        {toggle('enabled', '启用皮肤')}
      </header>
      <nav className="jv-line" aria-label="设置导航">
        <button type="button" onClick={(e) => jump(e, '[data-jv-style]')}>
          外观
        </button>
        <button type="button" onClick={(e) => jump(e, '[data-jv-speech]')}>
          语音与权限
        </button>
        <button type="button" onClick={(e) => jump(e, '.jv-hotkeys')}>
          快捷键
        </button>
        <button type="button" onClick={(e) => jump(e, 'summary')}>
          配置备份
        </button>
      </nav>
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
          <h3 tabIndex={-1} data-jv-style="">
            外观与动效
          </h3>
          <button onClick={() => r.patch(cinema)}>电影模式</button>
          <button onClick={() => r.patch(ultra)}>超感模式</button>
          <button onClick={() => r.patch(performanceMode)}>性能模式</button>
        </div>
        <p>
          电影模式降低转速与光晕，侧重阅读。超感模式增强景深和扫描残影。性能模式保留静态网格。视觉预设不会开启语音或联网。
        </p>
        <div className="jv-grid">{effects.map(([k, t]) => toggle(k, t))}</div>
        <div className="jv-grid jv-ranges">
          {(
            [
              'bootDuration',
              'reticleSpeed',
              'scanEcho',
              'interference',
              'panelDuration',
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
        {s.journal && (
          <p>状态日志仅在当前窗口内存中保留最近 32 条时间与事件类型。关闭日志或切换会话会清空内容。</p>
        )}
        <button onClick={r.resetLayout}>复位全部面板</button>
        <button onClick={r.scan}>预览全屏扫描</button>
        <button onClick={() => r.patch({ panel: true, collapsed: false })}>展开面板</button>
      </section>
      <section>
        <div className="jv-line">
          <h3>本地提示音</h3>
          <label className="jv-line">
            音效风格
            <select
              value={s.cueStyle}
              onChange={(e) => r.patch({ cueStyle: e.target.value === 'clear' ? 'clear' : 'soft' })}
            >
              <option value="soft">柔和 · Soft</option>
              <option value="clear">清晰 · Clear</option>
            </select>
          </label>
          <button disabled={!s.enabled || !s.sound} onClick={() => r.voice.confirmTone()}>
            试听确认音
          </button>
        </div>
        <div className="jv-line">
          {(
            [
              ['开机', 'bootTone'],
              ['锁定', 'lockTone'],
              ['指令', 'commandTone'],
              ['打断', 'breakTone'],
              ['扫描', 'scanTone'],
            ] as const
          ).map(([name, k]) => (
            <button key={k} type="button" disabled={!s.enabled || !s.sound} onClick={() => r.voice[k]()}>
              试听{name}音
            </button>
          ))}
        </div>
        <p>唤醒、扫描、执行和打断音均在本机合成。关闭「本地提示与扫描音」可单独关闭提示音。</p>
        <div className="jv-grid">
          {slide('volume')}
          {toggle('muted', '静音朗读')}
        </div>
      </section>
      <section>
        <div className="jv-line">
          <h3 tabIndex={-1} data-jv-speech="">
            语音交互
          </h3>
          {toggle('voice', '本次启用', !s.enabled)}
        </div>
        <p>
          {r.device === 'mac'
            ? '系统设置 → 隐私与安全性 → 麦克风。'
            : r.device === 'windows'
              ? '设置 → 隐私和安全性 → 麦克风，允许桌面应用访问。'
              : '请在系统隐私设置中允许麦克风访问。'}
          {r.web ? '允许浏览器及当前站点访问。' : '桌面版检查 DSH 的权限，WebUI 检查浏览器与站点权限。'}
          更换音频设备后请重新开始听写。
        </p>
        {r.web ? (
          <p>
            网页输入须逐条确认。请只在信任的页面使用麦克风。扩展不会请求自动发送，也不会访问网站内部接口。
          </p>
        ) : (
          <>
            <p>
              {r.windowsDesktop()
                ? '勾选「本次启用」即可检测 Windows 语音，无需下载附加包。下方 DSH 原生语音为另一项可选功能，自动模式可能使用云端。'
                : 'DSH 原生输入由宿主管理。请先指定 SenseVoice 本地模型，自动模式可能使用云端。皮肤不会替你开始录音。'}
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
            <VoiceDiagnostics runtime={r} state={state} />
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
                    if (e.target.value === 'offline') r.patch({ tts: 'offline' })
                    else if (e.target.value === 'remote')
                      consent.ask('remoteTts', () => {
                        if (r.snapshot().service === state.service) r.patch({ tts: 'remote' })
                      })
                    else if (e.target.value === 'bridge')
                      consent.ask('bridge', () => {
                        if (r.hasBridge()) r.patch({ tts: 'bridge' })
                      })
                    else r.patch({ tts: 'system' })
                  }}
                >
                  <option value="system">系统优选</option>
                  {state.service?.tts &&
                    (!state.service.native || state.service.native.tts.includes(s.language)) && (
                      <option value="offline">
                        {state.service.native ? 'Windows 离线' : '本机 · ' + state.service.tts}
                      </option>
                    )}
                  {state.service?.remoteTts && <option value="remote">API 云端合成</option>}
                  {!r.web && (
                    <option value="bridge" disabled={!r.hasBridge()}>
                      Piper / Coqui 桥接{r.hasBridge() ? '' : '（未接入）'}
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
              {toggle('localReply', '本地简短应答')}
              {toggle('adaptiveVolume', '自动平衡语句音量')}
              {toggle('autoRead', '自动朗读新回复', r.web && !s.pageAccess)}
              {toggle('streamRead', '边生成边朗读', !s.autoRead)}
              {!r.web && toggle('autoSend', '跳过确认并自动发送')}
            </div>
            {s.localReply && <ClipControl runtime={r} state={state} />}
            <div className="jv-tuning">
              <div className="jv-line">
                <h3>{s.language === 'zh-CN' ? '中文 · 沉静' : 'English · UK'}</h3>
                <button onClick={() => r.patch(voiceProfiles)}>恢复双语预设</button>
              </div>
              <div className="jv-grid jv-ranges">
                {s.language === 'zh-CN'
                  ? (['rate', 'pitch', 'pause'] as const).map(slide)
                  : (['rateEn', 'pitchEn', 'pauseEn'] as const).map(slide)}
              </div>
              <p>
                语言切换时各自保留调校值。声音名称仅在本次启用中保留，音高与语速受所选引擎支持程度限制。自动平衡只会轻微降低较强语句的音量。
              </p>
              {s.tts === 'system' && (
                <label className="jv-line">
                  本次系统音色
                  <select
                    value={s.systemVoice}
                    onChange={(e) => r.patch({ systemVoice: e.target.value })}
                    style={{ maxWidth: '100%' }}
                  >
                    <option value="">自动优选本地音色</option>
                    {s.systemVoice && !voices.some((v) => v.voiceURI === s.systemVoice) && (
                      <option disabled value={s.systemVoice}>
                        此前音色不可用，请刷新或重选
                      </option>
                    )}
                    {voices.map((v, i) => (
                      <option key={i} value={v.voiceURI}>
                        {v.localService ? '本地' : '云端'} · {v.name} ({v.lang})
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            <p>
              灵敏度越高，Web Speech
              唤醒所需置信度越低，本机服务唤醒所需的音量也越低。发声阈值越高，越不易被噪音触发。端点检测在说话后持续静音时提前收音。打断后请等提示再说下一句。只在前台按次启动，失焦即停止。
              {r.web ? '页面适配关闭时仍可控制皮肤。' : '自动发送可能触发 DSH 工具操作。'}
            </p>
            {s.tts === 'system' && (
              <div className="jv-line">
                <button type="button" onClick={() => refresh((n) => n + 1)}>
                  刷新音色
                </button>
                <span>
                  {voices.some((v) => v.localService)
                    ? '本地音色可用'
                    : '暂无匹配的本地音色，请检查系统语音包。'}
                </span>
              </div>
            )}
            <button type="button" onClick={() => void r.voice.checkLocal()}>
              {r.windowsDesktop() ? '检测 Web Speech' : '检查本地识别'}
            </button>
            <button disabled={s.muted || state.pairing} onClick={() => r.voice.preview()}>
              试听
            </button>
            <button disabled={state.pairing} onClick={() => r.voice.report()}>
              模拟状态汇报
            </button>
            <button onClick={r.stop}>停止</button>
            {!s.offlineAsr && (
              <button onClick={() => consent.ask('install', () => void r.voice.installLanguage())}>
                准备本地语言包（可能联网）
              </button>
            )}
            <p role="status">{v.message}</p>
            <div className="jv-risk">
              <b>浏览器云端权限 · 仅本次</b>
              <p>
                默认只使用本地语音。授权后浏览器可能传出音频或文本。自动优选只使用本地音色，授权后还需手选云端音色。唤醒始终限本地。刷新后授权失效。
              </p>
              <div className="jv-grid">
                {toggle('cloudAsr', '允许云端识别', s.remoteAsr || s.offlineAsr)}
                {toggle('cloudTts', '允许云端播报', s.tts !== 'system')}
              </div>
            </div>
          </>
        )}
      </section>
      <ShortcutEditor runtime={r} state={state} />
      <section>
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
          <button onClick={() => setConfiguration(encode(s, r.device))}>显示当前配置</button>
          <button
            onClick={() => {
              try {
                const obj = JSON.parse(configuration)
                if (
                  !obj ||
                  typeof obj !== 'object' ||
                  Array.isArray(obj) ||
                  !Object.keys(JSON.parse(encode(s, r.device))).some((k) => Object.hasOwn(obj, k))
                )
                  throw Error()
                r.patch(restore(configuration, r.device))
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
