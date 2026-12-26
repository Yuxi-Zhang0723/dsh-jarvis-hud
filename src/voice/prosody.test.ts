import { test } from 'node:test'
import assert from 'node:assert/strict'
import { defaults } from '../settings'
import { VoiceActivity, InterruptionGate } from './microphone'
import { prosody, spokenLanguage } from './prosody'
import { SpeechQueue } from './stream'
import { localCommand, phrases } from './speech'

test('speech boundaries retain decimals, honorifics, ellipses and closing quotes', () => {
  const queue = new SpeechQueue()
  queue.append('Dr.')
  assert.equal(queue.shift(), undefined)
  queue.append(' Chen, the value is 3.')
  assert.equal(queue.shift(), undefined)
  queue.append('14. “Wait?!” 好的……')
  assert.equal(queue.shift(), 'Dr. Chen, the value is 3.14.')
  assert.equal(queue.shift(), '“Wait?!”')
  assert.equal(queue.shift(), '好的……')
  assert.equal(queue.shift(), undefined)
  assert.equal(queue.finish('Dr. Chen, the value is 3.14. “Wait?!” 好的…… 完成'), true)
  assert.equal(queue.shift(), '完成')
  assert.equal(queue.shift(), undefined)
})

test('word boundaries are preferred for long passages and no emoji is split over deltas', () => {
  const sentence = 'several short phrases '.repeat(23).trim()
  const split = [...phrases(sentence)]
  assert.equal(split.join(' '), sentence)
  assert.ok(split.every((part) => part.length <= 140))
  const queue = new SpeechQueue()
  queue.append('x'.repeat(139) + '\ud83c')
  assert.equal(queue.shift(), 'x'.repeat(139))
  queue.append('\udf10。')
  assert.equal(queue.shift(), '🌐。')
  queue.append('！”')
  assert.equal(queue.shift(), undefined)
})

test('bilingual profiles apply independent rates and punctuation-weighted pauses', () => {
  const settings = {
    ...defaults,
    rate: 0.8,
    pitch: 0.85,
    pause: 200,
    rateEn: 1.2,
    pitchEn: 1.1,
    pauseEn: 400,
    adaptiveVolume: false,
  }
  assert.deepEqual(prosody('HUD 已启动！', settings), {
    rate: 0.8,
    pitch: 0.85,
    pause: 200,
    language: 'zh-CN',
    volume: settings.volume,
  })
  assert.deepEqual(prosody('“The display is on.”', settings), {
    rate: 1.2,
    pitch: 1.1,
    pause: 400,
    language: 'en-GB',
    volume: settings.volume,
  })
  assert.equal(prosody('先等一下，', settings).pause, 80)
  assert.equal(prosody('Please wait;', settings).pause, 260)
  assert.equal(prosody('无标点', settings).pause, 0)
  assert.equal(spokenLanguage('100%', 'en-GB'), 'en-GB')
})

test('adaptation uses only text and never exceeds the user volume cap', () => {
  const settings = { ...defaults, volume: 0.4, adaptiveVolume: true }
  const emphasis = prosody('ATTENTION!!', settings)
  const restored = prosody('All done.', settings, emphasis.volume)
  assert.ok(emphasis.volume < restored.volume)
  assert.ok(restored.volume < settings.volume)
  assert.equal(prosody('All done.', settings, 1).volume, settings.volume)
  assert.equal(prosody('All done.', { ...settings, volume: 0 }, 1).volume, 0)
})

test('interruption requires five strong frames and may bridge a soft consonant once', () => {
  const gate = new InterruptionGate(0.08)
  for (const frame of [0.1, 0.11, 0.071, 0.09, 0.1]) assert.equal(gate.push(frame), false)
  assert.equal(gate.push(0.09), true)
  const dropout = new InterruptionGate(0.08)
  for (const frame of [0.1, 0.1, 0.07, 0.07, 0.09, 0.1, 0.1]) assert.equal(dropout.push(frame), false)
})

test('VAD hysteresis retains soft speech and rejects invalid readings', () => {
  const vad = new VoiceActivity(0.08, 500)
  for (const time of [0, 40, 80]) assert.equal(vad.push(0.09, time), false)
  assert.equal(vad.push(0.07, 540), false)
  assert.equal(vad.push(Number.NaN, 800), false)
  assert.equal(vad.push(0, 1039), false)
  assert.equal(vad.push(0, 1040), true)
})

test('only complete local commands are recognized, normal greetings remain available for dictation', () => {
  assert.equal(localCommand('请报告状态', false), 'status')
  assert.equal(localCommand('start scan!', false), 'scan')
  assert.equal(localCommand('音量怎么调低？', true), undefined)
  assert.equal(localCommand('你好', false), undefined)
  assert.equal(localCommand('hello', true), 'hello')
  assert.equal(localCommand('please volume up.', true), 'louder')
  assert.equal(localCommand('不要静音', true), undefined)
  assert.equal(localCommand('取消静音！', true), 'unmute')
})
