import type { Settings } from './settings'

export type Tokens = Record<string, { light: string; dark: string }>
export interface Theme {
  overrideTokens(id: string, tokens: Tokens): () => void
}
export const source = 'dsh-jarvis-hud'

/** DSH writes the active pair to body. Never mutate the user's theme preference. */
export function tokens(s: Settings): Tokens {
  const glass = (rgb: string, alpha = s.opacity) => 'rgba(' + rgb + ',' + Math.min(1, alpha).toFixed(3) + ')'
  const base = s.hud ? 'rgba(3,7,17,.075)' : '#030711'
  const layer = glass('5,20,36'),
    raised = glass('9,30,49', 0.55 + s.opacity * 0.44),
    menu = glass('7,24,41', 0.96)
  const muted = '#83a1b7',
    ice = '#dcf4ff',
    cyan = '#00e8ff',
    blue = '#78e6fc',
    hover = '#1646619c',
    line = '#28607d8a'
  const values: Record<string, string> = {}
  function put(color: string, keys: string, prefix = '--dsw-alias-') {
    for (const k of keys.split(' ')) values[prefix + k] = color
  }
  put(base, 'bg-base')
  put(layer, 'bg-layer-1 bg-module-platform')
  put(
    raised,
    'bg-layer-2 card-fill settings-card-fill button-elevated-fill button-tool-bar-fill markdown-code-block',
  )
  put('#0d2a43', 'bg-layer-3 card-tile-fill markdown-inline-code markdown-code-block-banner turn-trigger-bg')
  put(
    menu,
    'bg-overlay hovercard-bg menu-group-header-fill tooltip-bg toast-bg button-floating-fill bg-document-preview',
  )
  put('#0206119a', 'bg-mask-1 bg-mask-2 bg-mask-drop')
  put('#08243d', 'bg-skeleton button-primary-dimmed')
  put(ice, 'label-primary label-primary-bluish hovercard-label-primary toast-label tooltip-label')
  put('#abc9db', 'label-secondary label-primary-dimmed hovercard-label-secondary menu-icon')
  put(muted, 'label-tertiary label-caption label-dimmed hovercard-label-tertiary state-idle-primary')
  put('#03101b', 'label-primary-foreground label-on-color label-primary-inverted brand-primary-invert')
  put(
    cyan,
    'brand-primary brand-primary-new-colorprimary-new-color border-selected appearance-selected-border button-primary-fill button-ghost-active-border trajectory-accent',
  )
  put(blue, 'brand-text link button-primary-hover toast-action')
  put('#a9ecff', 'button-contrast-fill switch-thumb')
  put('#287493', 'border-l1')
  put('#26506e', 'border-l2 border-l2-darkmode-thin')
  put(line, 'border-l3 border-l4 settings-card-stroke')
  put(
    '#125470ac',
    'interactive-bg-active interactive-bg-hover-accent bg-multi-select appearance-selected-fill button-ghost-active-fill',
  )
  put(
    hover,
    'interactive-bg-hover button-info-fill button-tool-bar-hover button-ghost-active-hover turn-trigger-bg-hover',
  )
  put('#18435c', 'button-info-hover button-floating-hover interactive-bg-hover-solid card-fill-hover')
  put('#104564', 'state-business-tertiary')
  put('#5fdeff', 'state-business-primary')
  put('#ffb463', 'state-warn-primary state-warn-label')
  put('#ff8893', 'state-error-primary')
  put('#58ead3', 'state-success-primary state-done-primary')
  put('#24759299', 'scrollbar-bg-l1 scrollbar-bg-l2')
  put('#47c4e8', 'scrollbar-hover-l1 scrollbar-hover-l2')
  const sp = '--dsw-specific-'
  put(glass('4,17,33', s.opacity * 0.93), 'sidebar-fill sidebar-glass-fill sidebar-glass-collapsed-fill', sp)
  put('#08162899', 'sidebar-tint sidebar-wash-bottom sidebar-wash-top', sp)
  put(
    '#124865b5',
    'sidebar-nav-item-active sidebar-glass-hover sidebar-glass-collapsed-hover bubble-highlight',
    sp,
  )
  put(cyan, 'sidebar-nav-item-active-accent', sp)
  put(raised, 'input-major login-input bubble', sp)
  put(menu, 'menu selector tip', sp)
  values['--dsw-font-family'] =
    'ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif'
  values['--ds-font-family-code'] =
    'ui-monospace, "SFMono-Regular", Menlo, "Cascadia Mono", Consolas, monospace'
  values['--jv-opacity'] = String(s.opacity)
  values['--jv-speed'] = String(s.speed * s.interactionSpeed)
  values['--jv-glow'] = String(s.effects && s.glow ? s.intensity : 0)
  return Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { light: v, dark: v }]))
}
export function themeLayer(theme: Theme) {
  let previous = '',
    remove: (() => void) | undefined
  return {
    update(s: Settings) {
      const key = JSON.stringify([
        s.enabled,
        s.hud,
        s.opacity,
        s.effects,
        s.intensity,
        s.glow,
        s.speed,
        s.interactionSpeed,
      ])
      if (key === previous) return
      const last = remove
      remove = s.enabled ? theme.overrideTokens(source, tokens(s)) : undefined
      last?.() // A stale disposer cannot withdraw a newer layer with the same owner.
      previous = key
    },
    dispose() {
      remove?.()
      remove = undefined
      previous = ''
    },
  }
}
