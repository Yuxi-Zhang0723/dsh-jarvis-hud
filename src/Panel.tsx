import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Runtime } from './runtime'
import { cinema, performanceMode } from './settings'
export type Props = { runtime: Runtime; state: ReturnType<Runtime['snapshot']> }
const labels = { offline: '未连接会话', idle: '等待输入', busy: '处理中', streaming: '正在回复' }
const paths = {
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
  const ref = useRef<HTMLElement>(null)
  const [time, setTime] = useState(() => new Date())
  const [coord, setCoord] = useState<{ x: number; y: number }>()
  const drag = useRef<{ id: number; x: number; y: number }>(undefined)
  const [narrow, setNarrow] = useState(() => window.innerWidth < 1120)
  const [expanded, setExpanded] = useState(false)
  const active = !['idle', 'error'].includes(v.phase)
  const folded = !active && v.phase !== 'error' && (s.collapsed || (narrow && !expanded))
  const pct =
    s.effects && s.motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? Math.floor(((time.getTime() / 1000) * s.speed * s.scanSpeed) % 100)
      : 64
  const clamp = (x: number, y: number) => {
    const b = ref.current?.getBoundingClientRect()
    return {
      x: Math.max(6, Math.min(x, innerWidth - (b?.width ?? 0) - 8)),
      y: Math.max(6, Math.min(y, innerHeight - (b?.height ?? 0) - 8)),
    }
  }
  useEffect(() => {
    if (folded) return
    const tick = window.setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(tick)
  }, [folded])
  useLayoutEffect(() => {
    function resize() {
      setNarrow(innerWidth < 1120)
      setCoord((p) => (p ? clamp(p.x, p.y) : p))
    }
    const ro = new ResizeObserver(resize)
    ro.observe(ref.current!)
    window.addEventListener('resize', resize)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])
  const display = time.toTimeString().slice(0, 8)
  const action = (icon: keyof typeof paths, title: string, click: () => void, disabled = false) => (
    <button type="button" title={title} aria-label={title} onClick={click} disabled={disabled}>
      <Glyph name={icon} />
    </button>
  )
  const message = v.phase === 'confirm' ? '核对后发送到当前会话' : s.voice ? v.message : '语音未启用'
  return (
    <aside
      ref={ref}
      className={'jv jv-panel' + (folded ? ' jv-mini' : '')}
      aria-label="J.A.R.V.I.S. 状态"
      style={coord ? { left: coord.x, top: coord.y, right: 'auto' } : undefined}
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
              title="拖动面板，双击复位"
              onDoubleClick={() => setCoord(undefined)}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return
                const b = ref.current!.getBoundingClientRect()
                drag.current = { id: e.pointerId, x: e.clientX - b.left, y: e.clientY - b.top }
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (d?.id === e.pointerId) setCoord(clamp(e.clientX - d.x, e.clientY - d.y))
              }}
              onLostPointerCapture={() => {
                drag.current = undefined
              }}
            >
              <Glyph name="core" /> J.A.R.V.I.S.
            </div>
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
              <span className="jv-status">{labels[status]}</span>
            </div>
            <div className="jv-line jv-micro">
              <span>SCAN / 模拟</span>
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
              <span>{s.cloudAsr || s.cloudTts ? 'CLOUD ALLOWED' : 'LOCAL ONLY'}</span>
            </div>
            <div className="jv-line jv-command">
              <span role="status">{message}</span>
              {active ? (
                <>
                  {v.phase === 'confirm' && action('ok', '确认发送', () => void r.voice.confirm())}
                  {action('stop', '停止或取消', r.voice.stop)}
                </>
              ) : s.voice ? (
                <>
                  {action('listen', '监听唤醒词 Jarvis', () => r.start(true))}
                  {action('mic', '单次语音输入', () => r.start())}
                </>
              ) : (
                <button type="button" onClick={() => r.patch({ voice: true })}>
                  启用语音
                </button>
              )}
            </div>
            {v.phase === 'confirm' && <div className="jv-draft">{v.draft}</div>}
            {quick && (
              <div className="jv-quick">
                <div className="jv-line">
                  <button onClick={() => r.patch(cinema)}>电影</button>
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
  )
}
