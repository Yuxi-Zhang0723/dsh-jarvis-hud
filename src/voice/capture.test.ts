import { test } from 'node:test'
import assert from 'node:assert/strict'
import { encodePcm16, serviceError } from './capture'
import { afterWakeWord, voiceCommand } from './speech'

test('PCM conversion downmixes, saturates and writes a bounded little-endian RIFF header', async () => {
  const channels = [new Float32Array([-2, 0.2, 1, 1]), new Float32Array([-2, -0.2, 0, 2])]
  const input = {
    length: 4,
    numberOfChannels: 2,
    sampleRate: 16000,
    getChannelData: (index: number) => channels[index],
  } as AudioBuffer
  const wav = encodePcm16(input)
  const bytes = await wav.arrayBuffer()
  const view = new DataView(bytes)
  assert.equal(wav.type, 'audio/wav')
  assert.equal(wav.size, 52)
  assert.equal(new TextDecoder().decode(bytes.slice(0, 4)), 'RIFF')
  assert.equal(new TextDecoder().decode(bytes.slice(8, 16)), 'WAVEfmt ')
  assert.equal(view.getUint32(4, true), 44)
  assert.equal(view.getUint16(20, true), 1)
  assert.equal(view.getUint16(22, true), 1)
  assert.equal(view.getUint32(24, true), 16000)
  assert.equal(view.getUint16(34, true), 16)
  assert.equal(view.getUint32(40, true), 8)
  assert.deepEqual(
    [44, 46, 48, 50].map((off) => view.getInt16(off, true)),
    [-32768, 0, 16384, 32767],
  )
  assert.throws(() => encodePcm16({ ...input, sampleRate: 44100 } as AudioBuffer))
  const long = encodePcm16({
    ...input,
    length: 16 * 16000,
    getChannelData: () => new Float32Array(16 * 16000),
  } as AudioBuffer)
  assert.equal(long.size, 44 + 2 * 15 * 16000)
})

test('wake phrases accept exact Hey Jarvis prefixes and reject embedded or similar names', () => {
  assert.equal(afterWakeWord('Hey Jarvis!'), '')
  assert.equal(afterWakeWord('hey, Jarvis, show the HUD!'), 'show the HUD!')
  assert.equal(afterWakeWord('嘿，贾维斯，关灯'), '关灯')
  for (const text of [
    'whenever I say Hey Jarvis',
    'Hey Jarvisbot',
    'Hey Jarvis2',
    'Hey Travis',
    'HeyJarvis',
    'Hey Jarvis’s notes',
  ]) {
    assert.equal(afterWakeWord(text), undefined)
  }
})

test('only exact model and screenshot phrases request host UI', () => {
  for (const item of ['切换模型', '请打开模型菜单', '选择模型', 'Please switch model.'])
    assert.equal(voiceCommand(item), 'model')
  for (const item of ['截图', '请截屏', 'Take a screenshot.']) assert.equal(voiceCommand(item), 'screenshot')
  for (const item of ['介绍一下模型', '如何截图', '不要截图', 'What is a screenshot?'])
    assert.equal(voiceCommand(item), undefined)
})

test('provider error UI never echoes raw response bodies or secrets', () => {
  for (const [name, pattern] of [
    ['MissingModelError', /模型/],
    ['PairingError', /配对/],
    ['ServiceUnavailableError', /连接/],
    ['TimeoutError', /超时/],
    ['EngineError', /引擎/],
    ['unknown', /失败/],
  ] as const) {
    const message = serviceError({ name, message: 'SECRET' }, true, '听写')
    assert.match(message, pattern)
    assert.doesNotMatch(message, /SECRET/)
  }
})
