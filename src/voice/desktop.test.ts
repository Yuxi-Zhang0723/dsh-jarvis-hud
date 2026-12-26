import { test } from 'node:test'
import assert from 'node:assert/strict'
import { listSystemVoices } from './index'
import { chooseVoice, selectSystemVoice } from './voices'
import { recognitionError } from './speech'
import { microphoneError } from './microphone'

function fixture(lang: string, name: string, voiceURI: string, localService = true): SpeechSynthesisVoice {
  return { lang, name, voiceURI, localService, default: false }
}

test('British locale ranking accepts underscore and script subtags without relying on OS checks', () => {
  const us = fixture('en-US', 'US example', 'us')
  const british = fixture('en-Latn-GB', 'British example', 'uk')
  const britishMale = fixture('en_GB', 'Daniel (Enhanced)', 'uk-2')
  const remote = fixture('en-GB', 'George (Online)', 'remote', false)
  assert.equal(chooseVoice([remote, us, british, britishMale], 'en-GB', false), britishMale)
  assert.equal(chooseVoice([remote, us, british], 'en-GB', false), british)
  assert.equal(chooseVoice([remote, us], 'en-GB', true), us)
})

test('local Mandarin tags are matched conservatively and unrelated locales are excluded', () => {
  const tradition = fixture('zh-TW', 'Traditional', 'tw')
  const simplified = fixture('zh_Hans', 'System voice', 'cn')
  const explicit = fixture('cmn-Hans-CN', 'Microsoft Kangkang Desktop', 'cn-2')
  const other = fixture('yue-HK', 'Other', 'hk')
  assert.equal(chooseVoice([tradition, simplified, explicit], 'zh-CN', false), explicit)
  assert.equal(chooseVoice([tradition, simplified], 'zh-CN', false), simplified)
  assert.equal(chooseVoice([other], 'zh-CN', false), undefined)
})

test('catalog is sorted, filtered and deduplicated by user-selectable URI', () => {
  const local = fixture('en_GB', 'Local', 'a')
  const remote = fixture('en-GB', 'Online', 'b', false)
  const options = [
    remote,
    fixture('en_GB', 'Remote duplicate', 'a', false),
    fixture('zh_CN', 'Chinese', 'cn'),
    fixture('en-US', 'Unselectable', ''),
    local,
    local,
    { ...local, localService: undefined, voiceURI: 'unknown' },
  ]
  const synth = { getVoices: () => options } as unknown as SpeechSynthesis
  assert.deepEqual(listSystemVoices(synth, 'en-GB', false), [local])
  assert.deepEqual(listSystemVoices(synth, 'en-GB', true), [local, remote])
  assert.deepEqual(listSystemVoices(undefined, 'en-GB', true), [])
  const blocked = {
    getVoices() {
      throw Error('blocked')
    },
  } as unknown as SpeechSynthesis
  assert.deepEqual(listSystemVoices(blocked, 'en-GB', true), [])
})

test('cloud permission alone cannot select a remote voice or enable it for short answers', () => {
  const remote = fixture('en_GB', 'Online', 'remote', false)
  const request = {
    language: 'en-GB',
    primary: 'en-GB',
    chosen: '',
    localOnly: false,
    allowCloud: true,
  } as const
  assert.equal(selectSystemVoice([remote], request), undefined)
  assert.equal(selectSystemVoice([remote], { ...request, chosen: 'remote', allowCloud: false }), undefined)
  assert.equal(selectSystemVoice([remote], { ...request, chosen: 'remote', localOnly: true }), undefined)
  assert.equal(selectSystemVoice([remote], { ...request, chosen: 'remote' }), remote)
})

test('driver and ASR errors are presented without provider details', () => {
  assert.match(microphoneError({ name: 'OverconstrainedError' }), /设置/)
  assert.match(microphoneError({ name: 'AbortError' }), /中断/)
  assert.match(recognitionError('audio-capture'), /采音/)
  assert.match(recognitionError('language-not-supported'), /语言包/)
  assert.match(recognitionError('service-not-allowed'), /宿主/)
  assert.doesNotMatch(recognitionError('synthetic_secrets'), /synthetic/)
  assert.doesNotMatch(microphoneError({ name: 'synthetic_secrets' }), /synthetic/)
})
