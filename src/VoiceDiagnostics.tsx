import React, { useRef } from 'react'
import { useConsent } from './consent'
import { events } from './journal'
import type { Props } from './Panel'

/** No active discovery. Even the status call requires confirmation. Never put
 * pairing codes in state, preferences, a URL or the diagnostic journal. */
export function VoiceDiagnostics({ runtime: r, state }: Props) {
  const { settings: s, service, voice: v } = state
  const code = useRef<HTMLInputElement>(null)
  const consent = useConsent(s.voice)
  const idle = ['idle', 'error'].includes(v.phase)
  const paired = !!service
  const asr = s.offlineAsr ? 'offline' : s.remoteAsr ? 'remote' : 'system'
  const level = Math.max(0, Math.min(v.micLevel ?? 0, 1))
  function connect() {
    consent.ask('pair', () => {
      // Never render a pairing field in an untrusted site's DOM. Use the
      // isolated browser prompt. Electron does not implement window.prompt.
      let token = ''
      if (r.web) {
        try {
          token = window.prompt('输入本人启动的本机语音服务配对码。请勿输入 API 密钥。')?.trim() ?? ''
        } catch {
          return
        }
        if (!token) return
      } else if (code.current) {
        token = code.current.value.trim()
        code.current.value = ''
      }
      void r.pair(token)
    })
  }
  return (
    <div className="jv-lab">
      {consent.dialog}
      <div className="jv-line">
        <h3>语音调试</h3>
        <small>VOICE &nbsp; / &nbsp; {paired ? 'PAIRED' : 'STANDBY'}</small>
      </div>
      <p>
        先测试电平，再试听。仅测试电平时不会录制或转写。
        {r.device === 'windows' ? ' 若桌面端缺少系统语音，请先双击语音包中的 start-windows.cmd。' : ''}
      </p>
      <div className="jv-line">
        <button type="button" disabled={!idle} onClick={r.testMic}>
          测试电平
        </button>
        <div
          className="jv-gain"
          role="meter"
          aria-label="麦克风电平"
          aria-valuenow={level}
          aria-valuemin={0}
          aria-valuemax={1}
        >
          <i style={{ width: Math.sqrt(level) * 100 + '%' }} />
          <b style={{ left: Math.sqrt(s.vadThreshold) * 100 + '%' }} />
        </div>
        <output>{v.micLevel === undefined ? '—' : level.toFixed(3)} RMS</output>
        <button type="button" disabled={idle} onClick={r.stop}>
          停止测试
        </button>
      </div>
      <div className="jv-line">
        {!(paired || state.pairing) && !r.web && (
          <input
            type="password"
            aria-label="本机配对码"
            ref={code}
            placeholder="本机配对码（仅本次）"
            autoComplete="off"
            spellCheck={false}
            maxLength={48}
            onKeyDown={(e) => e.stopPropagation()}
          />
        )}
        {paired || state.pairing ? (
          <button type="button" onClick={r.disconnect}>
            {paired ? '断开本机服务' : '取消连接'}
          </button>
        ) : (
          <button type="button" onClick={connect}>
            连接本机服务
          </button>
        )}
      </div>
      <p role="status">
        {state.pairMessage || '可选。服务仅在手动配对后接收请求。请勿输入 API 密钥。'}
        <br />
        当前来源　{location.origin}
      </p>
      {paired && (
        <div className="jv-line">
          <label>
            识别引擎　
            <select
              value={asr}
              onChange={(e) => {
                if (e.target.value === 'remote')
                  consent.ask('remoteAsr', () => {
                    if (r.snapshot().service === service) r.patch({ remoteAsr: true })
                  })
                else r.patch({ offlineAsr: e.target.value === 'offline', remoteAsr: false, cloudAsr: false })
              }}
            >
              <option value="system">浏览器 Web Speech</option>
              {service.asr && <option value="offline">本机 · {service.asr}</option>}
              {service.remoteAsr && <option value="remote">API 云端识别</option>}
            </select>
          </label>
          <small>本机合成　{service.tts ?? '未配置'}</small>
        </div>
      )}
      <p>
        系统识别检查只检测 Web
        Speech。使用服务听写时，在主面板点麦克风，讲话后等待静音或点勾结束转写。方块键取消。
      </p>
      <div aria-live="polite">{v.message}</div>
      <details>
        <summary>诊断日志 · 仅当前窗口</summary>
        <ol>
          {state.audioLog?.map((entry) => (
            <li key={entry.id}>
              {entry.time}　{events[entry.kind].join('　')}
            </li>
          ))}
        </ol>
        <button type="button" onClick={r.clearAudioLog}>
          清空诊断日志
        </button>
      </details>
    </div>
  )
}
