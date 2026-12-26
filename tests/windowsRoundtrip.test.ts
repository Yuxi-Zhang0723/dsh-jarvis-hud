import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { win32 } from 'node:path'
import { tmpdir } from 'node:os'
import childProcess from 'node:child_process'
import { windowsSpeech } from '../src/nativeWindows'
const windows = process.platform === 'win32'
const signal = () => new AbortController().signal
function wav(pcm = Buffer.from([0, 0, 13, 10, 26, 0]), rate = 16000) {
  const data = Buffer.alloc(pcm.length + 44)
  data.write('RIFF', 0)
  data.writeUInt32LE(data.length - 8, 4)
  data.write('WAVEfmt ', 8)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(rate, 24)
  data.writeUInt32LE(rate * 2, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write('data', 36)
  data.writeUInt32LE(pcm.length, 40)
  pcm.copy(data, 44)
  return data
}
test(
  'real Windows System.Speech status and in-memory round trip when language packs are installed',
  { skip: !windows, timeout: 125000 },
  async (t) => {
    const response = await windowsSpeech('status', {}, signal())
    if (response.status !== 200) {
      // Pinpoint initialization failures using only a constant program. Never
      // print paths, environment values, exception messages or engine output.
      const root = process.env.SystemRoot!
      const bin = win32.join(root, 'System32', 'WindowsPowerShell', 'v1.0')
      const file = win32.join(bin, 'powershell.exe')
      const probe = async (label: string, extra: Record<string, string>, cwd?: string) => {
        const env = {
          SystemRoot: root,
          WINDIR: root,
          SystemDrive: root.slice(0, 2),
          PATH: bin + ';' + win32.join(root, 'System32'),
          ...extra,
        }
        const program =
          "[Console]::Out.Write('1'); Add-Type -AssemblyName System.Speech -ErrorAction Stop; [Console]::Out.Write('2'); $e = [System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers(); [Console]::Out.Write('3'); $s=[System.Speech.Synthesis.SpeechSynthesizer]::new(); $null=$s.GetInstalledVoices(); $s.Dispose(); [Console]::Out.Write('4')"
        const job = childProcess.spawn(
          file,
          ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', program],
          { env, cwd, windowsHide: true, timeout: 12000 },
        )
        job.stdin.end()
        let phase = 0
        job.stderr.resume()
        job.stdout.on('data', (chunk) => {
          for (const byte of chunk) if (byte === 49 + phase) phase++
        })
        await new Promise<void>((done) =>
          job.once('close', (code) => {
            t.diagnostic('PowerShell initialization ' + label + ' stage ' + phase + ' exit ' + String(code))
            done()
          }),
        )
      }
      const temp = tmpdir()
      const paths = {
        TMP: temp,
        TEMP: temp,
        USERPROFILE: temp,
        HOME: temp,
        APPDATA: temp,
        LOCALAPPDATA: temp,
      }
      await Promise.all([
        probe('minimal', {}, bin),
        probe('scratch', paths, temp),
        probe('system', paths, bin),
        probe(
          'platform',
          { ...paths, PROCESSOR_ARCHITECTURE: 'AMD64', OS: 'Windows_NT', PATHEXT: '.COM;.EXE;.BAT;.CMD' },
          temp,
        ),
      ])
    }
    assert.equal(response.status, 200)
    const status = (await response.json()) as { asr: string[]; tts: string[] }
    assert.ok(Array.isArray(status.tts) && Array.isArray(status.asr))
    for (const entry of [...status.tts, ...status.asr]) assert.ok(entry === 'en-GB' || entry === 'zh-CN')
    const language = status.tts.find((lang) => status.asr.includes(lang)) ?? status.tts[0]
    if (!language) {
      t.diagnostic('Status succeeded. No supported offline voice on this image.')
      return
    }
    const text =
      language === 'en-GB'
        ? 'Hello, this is a test of local speech recognition.'
        : '你好，这是本机语音识别测试。'
    const sound = await windowsSpeech('tts', { language, text, rate: 1 }, signal())
    assert.equal(sound.status, 200)
    const audio = Buffer.from(await sound.arrayBuffer())
    const rate = audio.readUInt32LE(24)
    assert.ok(rate >= 8000 && rate <= 48000)
    assert.ok(audio.length > rate)
    assert.deepEqual(audio, wav(audio.subarray(44), rate))
    t.diagnostic('System.Speech generated PCM16 WAV in memory.')
    if (!status.asr.includes(language)) {
      t.diagnostic('No corresponding offline recognizer on this image.')
      return
    }
    const frames = Math.floor((((audio.length - 44) / 2) * 16000) / rate)
    const pcm = Buffer.alloc(frames * 2)
    for (let i = 0; i < frames; i++)
      pcm.writeInt16LE(audio.readInt16LE(44 + 2 * Math.floor((i * rate) / 16000)), 2 * i)
    const recognition = await windowsSpeech('asr', { language, audio: wav(pcm).toString('base64') }, signal())
    assert.equal(recognition.status, 200)
    const answer = (await recognition.json()) as { text: string }
    assert.equal(typeof answer.text, 'string')
    t.diagnostic('System.Speech accepted the synthetic clip. Nonempty transcript = ' + Boolean(answer.text))
  },
)
