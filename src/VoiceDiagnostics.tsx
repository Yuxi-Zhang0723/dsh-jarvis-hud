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
  const windows = r.windowsDesktop()
  const companion = paired && !service.native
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
  const pairControls = (
    <>
      <div className="jv-line">
        {!(companion || state.pairing) && !r.web && (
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
        {companion || state.pairing ? (
          <button type="button" onClick={r.disconnect}>
            {companion ? '断开本机服务' : '取消连接'}
          </button>
        ) : (
          <button type="button" onClick={connect}>
            连接本机服务
          </button>
        )}
      </div>
      <p role="status">
        {(!windows && state.pairMessage) || '可选。服务仅在手动配对后接收请求。请勿输入 API 密钥。'}
        <br />
        当前来源　{location.origin}
      </p>
    </>
  )
  return (
    <div className="jv-lab">
      {consent.dialog}
      <div className="jv-line">
        <h3>语音调试</h3>
        <small>VOICE &nbsp; / &nbsp; {service?.native ? 'WINDOWS' : paired ? 'PAIRED' : 'STANDBY'}</small>
      </div>
      <p>
        {windows ? '启用时仅检测本机语音组件，无需配对，不会打开麦克风。' : '先测试电平，再试听。'}{' '}
        仅测试电平时不会录制或转写。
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
      {windows ? (
        <>
          <div className="jv-line">
            <strong>Windows 离线语音</strong>
            <button type="button" disabled={!idle || state.pairing} onClick={() => void r.checkWindows()}>
              {companion ? '切回 Windows 语音' : '重新检测'}
            </button>
          </div>
          <p role="status">{state.pairMessage || '点击重新检测，使用内置语音通道。'}</p>
          <details>
            <summary>高级 · 自选模型和云端 API</summary>
            {pairControls}
          </details>
        </>
      ) : (
        pairControls
      )}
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
              {service.asr && (!service.native || service.native.asr.includes(s.language)) && (
                <option value="offline">{service.native ? 'Windows 离线' : '本机 · ' + service.asr}</option>
              )}
              {service.remoteAsr && <option value="remote">API 云端识别</option>}
            </select>
          </label>
          <small>
            本机合成　
            {service.native
              ? service.native.tts.includes(s.language)
                ? 'Windows 离线'
                : '缺少音色'
              : (service.tts ?? '未配置')}
          </small>
        </div>
      )}
      <p>
        {!windows && '系统识别检查只检测 Web Speech。'}
        在主面板点麦克风，讲话后等待静音或点勾结束转写。方块键取消。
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
