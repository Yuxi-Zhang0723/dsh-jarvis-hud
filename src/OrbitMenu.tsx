import React, { useEffect, useRef, useState } from 'react'
import type { Props } from './Panel'
import { cinema, performanceMode, ultra } from './settings'

/** The wheel replaces the meter in its measured safe rectangle. It never
 * creates an untracked popover above the composer or a host dialog. */
export function OrbitMenu({ runtime: r, state: { settings: s }, close }: Props & { close: () => void }) {
  const [index, setIndex] = useState(0)
  const area = useRef<HTMLDivElement>(null)
  const items: [string, string, () => void, boolean?][] = [
    ['扫描', 'SCAN', r.scan],
    ['电影', 'FILM', () => r.patch(cinema)],
    ['超感', 'PLUS', () => r.patch(ultra)],
    ['性能', 'ECO', () => r.patch(performanceMode)],
    ['日志', 'LOG', () => r.patch({ journal: !s.journal }), s.journal],
    ['仪表', 'DATA', () => r.patch({ diagnostics: !s.diagnostics }), s.diagnostics],
    ['核心', 'CORE', () => r.patch({ reactor: !s.reactor }), s.reactor],
    ['静音', 'MUTE', () => r.patch({ muted: !s.muted }), s.muted],
  ]
  function focus(i: number) {
    area.current?.querySelectorAll('button')[i]?.focus({ preventScroll: true })
  }
  useEffect(() => {
    focus(0)
  }, [])
  return (
    <div
      className="jv-orbit"
      role="group"
      aria-label="环形快捷操作"
      ref={area}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          close()
          return
        }
        const d = ['ArrowRight', 'ArrowDown'].includes(e.key)
          ? 1
          : ['ArrowLeft', 'ArrowUp'].includes(e.key)
            ? -1
            : 0
        if (!d) return
        e.preventDefault()
        e.stopPropagation()
        const i = Array.from(area.current!.querySelectorAll('button')).indexOf(e.target as HTMLButtonElement)
        focus((i + d + 8) % 8)
      }}
    >
      <svg viewBox="-110 -110 220 220" fill="none" stroke="currentColor" strokeWidth=".8" aria-hidden="true">
        <circle r="103" strokeDasharray="1 3.045" strokeWidth="4" />
        <circle r="97" strokeDasharray="45 31.184" />
        <circle r="48" strokeDasharray="2 1.77" />
        <circle r="41" stroke="#f4b66d" strokeDasharray="24 40.4" />
        {items.map(([, id], i) => (
          <g key={id} transform={'rotate(' + i * 45 + ')'}>
            <path
              d="M-18 -50 L-30 -84 Q0 -96 30 -84 L18 -50 Q0 -56 -18 -50Z"
              fill={index === i ? '#16688773' : '#0847632d'}
              stroke={index === i ? '#89f6ff' : '#28637a'}
            />
            <path d="M0 -92v-7" stroke={index === i ? '#ffb465' : '#4caece'} />
          </g>
        ))}
      </svg>
      {items.map(([name, id, act, toggle], i) => (
        <button
          type="button"
          key={id}
          aria-pressed={toggle}
          style={{
            left: 50 + 32.2 * Math.sin((i * Math.PI) / 4) + '%',
            top: 50 - 32.2 * Math.cos((i * Math.PI) / 4) + '%',
          }}
          onMouseEnter={() => setIndex(i)}
          onFocus={() => setIndex(i)}
          onClick={() => {
            act()
            close()
          }}
        >
          {name}
        </button>
      ))}
      <button className="jv-center" type="button" aria-label="返回主面板" onClick={close}>
        <small>{items[index][1]}</small>返回
      </button>
    </div>
  )
}
