import { idleVoice } from './voice'
import { OrbitMenu } from './OrbitMenu'
import { activeProfile, formatKey, problem, type KeyName } from './keyboard'
import React, { useEffect, useRef, useState } from 'react'
import { events } from './journal'
import { scanPercent } from './simulation'
import { useSafetyLayout } from './layout'
import { Notice, useConsent } from './consent'
import type { Runtime } from './runtime'
import { cinema, ultra, performanceMode } from './settings'
export type Props = { runtime: Runtime; state: ReturnType<Runtime['snapshot']> }
const labels = { offline: '未连接会话', idle: '等待输入', busy: '处理中', streaming: '正在回复' }
const paths = {
  muted: 'M3 9h4l5-4v14l-5-4H3zM16 9l6 6M22 9l-6 6',
  speaker: 'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12',
  journal: 'M3 5h18v14H3zM7 9h2m3 0h5M7 13h2m3 0h5',
  menu: 'M3 6h12m4 0h2M3 18h2m4 0h12M3 12h4m4 0h10M15 4v4M7 16v4M9 10v4',
  fold: 'M5 12h14',
  close: 'M5 5l14 14M5 19L19 5',
  mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0zM5 10a7 7 0 1 0 14 0M12 17v4M9 21h6',
  stop: 'M6 6h12v12H6z',
  listen: 'M12 4v16M8 8v8M4 10v4M16 7v10M20 10v4',
  core: 'M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M8 10h8l-4 6zM12 1v3M12 20v3M1 12h3M20 12h3',
  ok: 'M4 12l5 5L20 6',
}
function Glyph({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
function Signal({ runtime, state: { settings: s, voice: v } }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const context = canvas.current?.getContext('2d')
    if (!context) return
    const pcm = new Uint8Array(128)
    let timer = 0
    function draw() {
      if (!context) return
      context.clearRect(0, 0, 456, 52)
      runtime.voice.samples(pcm)
      for (let i = 0; i < 76; i++) {
        const value = Math.abs(pcm[Math.floor((i * 128) / 76)] - 128)
        const h = Math.min(48, Math.max(2, value * 1.4))
        context.fillStyle = v.wave === 'none' ? (i % 8 ? '#23617b' : '#63a3ba') : '#44eeff'
        const y = v.wave === 'none' && i % 8 === 0 ? 6 : h
        context.fillRect(i * 6, 26 - y / 2, 3, y)
      }
    }
    draw()
    if (v.wave !== 'none' && s.effects && s.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      timer = window.setInterval(draw, 1000 / 30)
    return () => clearInterval(timer)
  }, [runtime, v.wave, s.effects, s.motion])
  return <canvas aria-hidden="true" ref={canvas} width="456" height="52" />
}

export function Panel(props: Props) {
  const {
    runtime: r,
    state: { settings: s, voice: v, status, quick },
  } = props
  const consent = useConsent(v.phase === 'confirm')
  const [time, setTime] = useState(() => new Date())
  const [narrow, setNarrow] = useState(() => window.innerWidth < 1120)
  const [expanded, setExpanded] = useState(false)
  const active = !['idle', 'error'].includes(v.phase)
  const folded =
    !(quick && !r.web) && !active && v.phase !== 'error' && (s.collapsed || (narrow && !expanded))
  const [wheel, showWheel] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const opened = s.radial && wheel && !active && !folded && !quick
  useEffect(() => {
    if (!opened) showWheel(false)
  }, [opened])
  const pct = scanPercent(s, time.getTime())
  useEffect(() => {
    const resize = () => setNarrow(innerWidth < 1120)
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  useEffect(() => {
    if (folded) return
    const id = window.setInterval(() => {
      if (!document.hidden && document.hasFocus()) setTime(new Date())
    }, 1000)
    return () => clearInterval(id)
  }, [folded])
  const display = time.toTimeString().slice(0, 8)
  const bindings: Partial<Record<keyof typeof paths, KeyName>> = {
    menu: 'optionsKey',
    mic: 'speakKey',
    listen: 'wakeKey',
    muted: 'muteKey',
    speaker: 'muteKey',
    stop: 'speakKey',
  }
  const os = activeProfile(s.keyProfile, r.device)
  const action = (icon: keyof typeof paths, title: string, click: () => void, disabled = false) => {
    const name = bindings[icon]
    const key = name ? s[name] : ''
    const enabled = key && !disabled && !problem(key, os, r.claimed)
    return (
      <button
        type="button"
        title={enabled ? title + ' · ' + formatKey(key, os) : title}
        aria-label={title}
        aria-keyshortcuts={enabled ? key.replace('Ctrl', 'Control') : undefined}
        onClick={click}
        disabled={disabled}
      >
        <Glyph name={icon} />
      </button>
    )
  }
  const message =
    v.phase === 'confirm'
      ? v.reviewAction
        ? '核对后执行界面操作'
        : r.web
          ? '核对后填入网页'
          : '核对后发送到当前会话'
      : s.voice
        ? (!active && props.state.notice) ||
          (r.windowsDesktop() &&
            (props.state.pairing || (v.phase === 'idle' && v.message === idleVoice.message)) &&
            props.state.pairMessage) ||
          v.message
        : '语音未启用'
  const pending = props.state.pending
  return (
    <>
      {pending && (
        <Notice
          item={{ risk: pending.kind, accept: () => r.resolveCommand(pending, true) }}
          close={() => r.resolveCommand(pending, false)}
        />
      )}
      {v.phase === 'confirm' && consent.dialog}
      <aside
        data-jv-os={r.device}
        data-jv-panel="console"
        data-live={active || undefined}
        data-ghost={(s.ghost && !active) || undefined}
        className={'jv jv-panel' + (folded ? ' jv-mini' : '')}
        aria-label="J.A.R.V.I.S. 状态"
      >
        {folded ? (
          action('core', '展开全息面板', () => {
            setExpanded(true)
            r.patch({ collapsed: false })
          })
        ) : (
          <>
            <header>
              <div
                className="jv-grip"
                tabIndex={0}
                role="group"
                aria-label="移动面板，方向键微调，按住 Shift 加快，Home 复位"
                title="拖动面板，双击复位"
              >
                <Glyph name="core" /> J.A.R.V.I.S.
              </div>
              {s.voice &&
                action(s.muted ? 'muted' : 'speaker', s.muted ? '恢复朗读' : '静音朗读', () =>
                  r.patch({ muted: !s.muted }),
                )}
              {action('menu', '界面设置', r.toggleQuick)}
              {action('fold', '折叠并停止语音', () => {
                setExpanded(false)
                r.patch({ collapsed: true })
              })}
              {action('close', '隐藏面板并关闭语音', () => r.patch({ panel: false }))}
            </header>
            <div className="jv-body">
              <div className="jv-line">
                <time>{display}</time>
                {s.radial && (
                  <button
                    type="button"
                    aria-label="环形菜单"
                    title="环形菜单"
                    ref={trigger}
                    className="jv-dial"
                    aria-expanded={opened}
                    disabled={active}
                    onClick={() => {
                      if (quick) r.toggleQuick()
                      showWheel(!opened)
                    }}
                  >
                    <svg
                      viewBox="0 0 26 26"
                      fill="none"
                      stroke="currentColor"
                      width="23"
                      height="23"
                      aria-hidden="true"
                    >
                      <circle cx="13" cy="13" r="10" strokeDasharray="5 2.854" strokeWidth="2.3" />
                      <circle cx="13" cy="13" r="6.5" strokeDasharray="1 1.55" />
                      <circle cx="13" cy="13" r="2.2" fill="currentColor" />
                    </svg>
                  </button>
                )}
                <span className="jv-status">
                  {r.web && status === 'offline'
                    ? s.pageAccess
                      ? '等候新消息'
                      : '仅叠加显示'
                    : labels[status]}
                </span>
              </div>
              {opened ? (
                <OrbitMenu
                  {...props}
                  close={() => {
                    showWheel(false)
                    trigger.current?.focus({ preventScroll: true })
                  }}
                />
              ) : (
                <>
                  <div className="jv-line jv-micro">
                    <span>
                      <i className="jv-spectrum" aria-hidden="true" />
                      SCAN　/　模拟
                    </span>
                    <b>{String(pct).padStart(2, '0')} %</b>
                  </div>
                  <div className="jv-meter">
                    <div style={{ width: pct + '%' }} />
                  </div>
                  <Signal {...props} />
                  <div className="jv-line jv-micro">
                    <span>
                      {v.wave === 'live'
                        ? 'LIVE / 实时波形'
                        : v.wave === 'simulated'
                          ? 'SYNTH / 模拟波形'
                          : 'AUDIO / 待机'}
                    </span>
                    <span>
                      {s.cloudAsr || s.cloudTts || s.remoteAsr || s.tts === 'remote'
                        ? 'CLOUD ALLOWED'
                        : s.tts === 'bridge'
                          ? 'VOICE BRIDGE'
                          : 'LOCAL ONLY'}
                    </span>
                  </div>
                </>
              )}
              {props.state.alert && (
                <div role="status" className="jv-advice">
                  {props.state.alert}
                  <button onClick={r.dismiss} aria-label="收起提示">
                    <Glyph name="close" />
                  </button>
                </div>
              )}
              <div className="jv-line jv-command">
                <span role="status">{message}</span>
                {active ? (
                  <>
                    {v.phase === 'confirm' &&
                      v.reviewAction &&
                      action('ok', '确认操作', () => {
                        if (r.snapshot().voice === v) void r.voice.confirm()
                      })}
                    {v.phase === 'confirm' &&
                      !v.reviewAction &&
                      action('ok', r.web ? '核对并填入' : '确认发送', () =>
                        consent.ask(r.web ? 'fill' : 'send', () => {
                          if (r.snapshot().voice === v) void r.voice.confirm()
                        }),
                      )}
                    {v.recording && action('ok', '结束并转写', () => r.voice.finishRecording())}
                    {action('stop', '停止或取消', r.stop)}
                  </>
                ) : s.voice ? (
                  <>
                    {action('listen', '监听唤醒词 Jarvis', () => r.start(true), props.state.pairing)}
                    {action('mic', '单次语音输入', () => r.start(), props.state.pairing)}
                  </>
                ) : (
                  <button type="button" onClick={() => r.patch({ voice: true })}>
                    启用语音
                  </button>
                )}
              </div>
              {v.phase === 'confirm' && <div className="jv-draft">{v.draft}</div>}
              {quick && !r.web && (
                <div className="jv-quick">
                  <div className="jv-line">
                    <button onClick={() => r.patch(cinema)}>电影</button>
                    <button onClick={() => r.patch(ultra)}>超感</button>
                    <button onClick={() => r.patch(performanceMode)}>性能</button>
                    <button onClick={() => r.patch({ hud: !s.hud })}>{s.hud ? '关' : '开'}背景</button>
                  </div>
                  {s.voice && <button onClick={() => r.patch({ voice: false })}>关闭语音</button>}
                  <span>完整选项在设置 → J.A.R.V.I.S.</span>
                </div>
              )}
            </div>
          </>
        )}
      </aside>
    </>
  )
}

function Instruments({ runtime: r, state: { settings: s } }: Props) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (
      s.instrumentsFolded ||
      !s.motion ||
      !s.effects ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const id = window.setInterval(() => {
      if (!document.hidden && document.hasFocus()) setTick((n) => (n + 1) % 120)
    }, 1000)
    return () => clearInterval(id)
  }, [s.instrumentsFolded, s.effects, s.motion])
  const points = Array.from({ length: 56 }, (_, i) => {
    const angle = ((i + tick) * Math.PI) / 12
    return i * 4 + ',' + (21 + 10 * Math.sin(angle) + 3 * Math.cos(3 * angle)).toFixed(1)
  }).join(' ')
  return (
    <aside
      data-jv-os={r.device}
      data-ghost={s.ghost || undefined}
      className="jv jv-panel jv-instruments"
      data-jv-panel="instruments"
      aria-label="反应堆模拟仪表"
    >
      <header>
        <div
          className="jv-grip"
          tabIndex={0}
          role="group"
          aria-label="移动面板，方向键微调，按住 Shift 加快，Home 复位"
          title="拖动面板，双击复位"
        >
          <Glyph name="core" />
          ARC　/　模拟
        </div>
        <button
          aria-label={s.instrumentsFolded ? '展开仪表' : '折叠仪表'}
          onClick={() => r.patch({ instrumentsFolded: !s.instrumentsFolded })}
        >
          <Glyph name={s.instrumentsFolded ? 'listen' : 'fold'} />
        </button>
        <button aria-label="隐藏仪表" onClick={() => r.patch({ diagnostics: false })}>
          <Glyph name="close" />
        </button>
      </header>
      {!s.instrumentsFolded && (
        <div className="jv-body">
          <div className="jv-line">
            <span className="jv-micro">COIL　/　07</span>
            <b>{(97 + 1.6 * Math.sin((tick * Math.PI) / 12)).toFixed(1)} %</b>
          </div>
          <svg aria-hidden="true" width="100%" viewBox="0 0 220 42" fill="none">
            <path stroke="#20607a" strokeDasharray="2 4" d="M0 21H220M0 6H220M0 36H220" />
            <polyline points={points} stroke="#00e8ff" strokeWidth="1.4" />
          </svg>
          <div className="jv-line jv-micro">
            <span>模拟信号</span>
            <button disabled={!s.hud || !s.effects || !s.motion} onClick={r.scan}>
              扫描
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}
function Journal({ runtime: r, state: { settings: s, journal } }: Props) {
  return (
    <aside
      data-jv-os={r.device}
      className="jv jv-panel jv-journal"
      data-jv-panel="journal"
      data-ghost={s.ghost || undefined}
      aria-label="状态日志"
    >
      <header>
        <div
          className="jv-grip"
          tabIndex={0}
          role="group"
          aria-label="移动面板，方向键微调，按住 Shift 加快，Home 复位"
          title="拖动面板，双击复位"
        >
          <Glyph name="journal" />
          LOG　/　事件
        </div>
        <button
          aria-label={s.journalFolded ? '展开日志' : '折叠日志'}
          onClick={() => r.patch({ journalFolded: !s.journalFolded })}
        >
          <Glyph name={s.journalFolded ? 'listen' : 'fold'} />
        </button>
        <button aria-label="关闭并清空日志" onClick={() => r.patch({ journal: false })}>
          <Glyph name="close" />
        </button>
      </header>
      {!s.journalFolded && (
        <div className="jv-body">
          {journal.length === 0 ? (
            <p>待命。尚无事件。</p>
          ) : (
            <ol aria-label="最近事件">
              {journal.map((item) => (
                <li key={item.id}>
                  <time>{item.time}</time>
                  <b>{events[item.kind][0]}</b>
                  <span>{events[item.kind][1]}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="jv-line jv-micro">
            <span>仅本次　/　{journal.length} · 32</span>
            <button onClick={r.clearJournal} disabled={!journal.length}>
              清空日志
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}
export function Panels(props: Props) {
  const { settings: s, layoutRevision } = props.state
  const root = useSafetyLayout(props.runtime, s.enabled, layoutRevision, s.grouped)
  return (
    <div
      ref={root}
      data-jv-panels=""
      data-motion={(s.motion && s.effects && s.panelDuration > 0) || undefined}
      style={
        { '--jv-panel-ms': s.panelDuration / (s.speed * s.interactionSpeed) + 'ms' } as React.CSSProperties
      }
    >
      {s.panel && <Panel {...props} />}
      {s.diagnostics && <Instruments {...props} />}
      {s.journal && <Journal {...props} />}
    </div>
  )
}
