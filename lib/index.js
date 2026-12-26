// src/nativeWindows.ts
import childProcess from "node:child_process";
import { win32 } from "node:path";
var languages = ["zh-CN", "en-GB"];
var maxWav = 44 + 30 * 16e3 * 2;
var maxPlayback = 8 * 1024 * 1024;
var active = /* @__PURE__ */ new Set();
var boot = String.raw`
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Speech
`;
var readJob = String.raw`
$job = [Console]::In.ReadToEnd() | ConvertFrom-Json
$language = [string]$job.language
if ($language -notin 'zh-CN','en-GB') { throw 'Unsupported language' }
$family = $language.Split('-')[0]
$audio = [System.IO.MemoryStream]::new()
`;
var programs = {
  status: boot + String.raw`
$recognizers = @()
$voices = @()
try {
  $recognizers = @([System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() |
    ForEach-Object { $_.Culture.TwoLetterISOLanguageName })
} catch {}
$synth = $null
try {
  $synth = [System.Speech.Synthesis.SpeechSynthesizer]::new()
  $voices = @($synth.GetInstalledVoices() | Where-Object { $_.Enabled } |
    ForEach-Object { $_.VoiceInfo.Culture.TwoLetterISOLanguageName })
} catch {} finally { if ($null -ne $synth) { $synth.Dispose() } }
$available = @{
  asr = @('zh-CN','en-GB' | Where-Object { $recognizers -contains $_.Split('-')[0] })
  tts = @('zh-CN','en-GB' | Where-Object { $voices -contains $_.Split('-')[0] })
}
[Console]::Out.Write(($available | ConvertTo-Json -Compress))
`,
  asr: boot + readJob + String.raw`
$engines = @([System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() |
  Where-Object { $_.Culture.TwoLetterISOLanguageName -eq $family } |
  Sort-Object { $_.Culture.Name -ne $language })
if (!$engines.Count) { throw 'No offline recognizer for this language' }
$engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new($engines[0])
try {
  $bytes = [Convert]::FromBase64String($job.audio)
  $audio.Write($bytes,0,$bytes.Length)
  $audio.Position = 0
  $engine.SetInputToWaveStream($audio)
  $engine.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
  $result = $engine.Recognize([TimeSpan]::FromSeconds(15))
  if ($null -ne $result) {
    [Console]::Out.Write([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($result.Text)))
  }
} finally { $engine.Dispose(); $audio.Dispose() }
`,
  tts: boot + readJob + String.raw`
$engine = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
  $voices = @($engine.GetInstalledVoices() | Where-Object {
    $_.Enabled -and $_.VoiceInfo.Culture.TwoLetterISOLanguageName -eq $family
  } | Sort-Object { $_.VoiceInfo.Culture.Name -ne $language }, { $_.VoiceInfo.Gender -ne 'Male' })
  if (!$voices.Count) { throw 'No offline voice for this language' }
  $engine.SelectVoice($voices[0].VoiceInfo.Name)
  $engine.Rate = [int]$job.speed
  $engine.SetOutputToWaveStream($audio)
  $engine.Speak([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($job.text)))
  $engine.SetOutputToNull()
  $bytes = $audio.ToArray()
  if ($bytes.Length -gt 8388608) { throw 'Waveform too long' }
  $output = [Console]::OpenStandardOutput()
  $output.Write($bytes,0,$bytes.Length)
  $output.Flush()
} finally { $engine.Dispose(); $audio.Dispose() }
`
};
var errors = {
  404: "not_found",
  413: "too_large",
  422: "invalid_input",
  429: "busy",
  499: "cancelled",
  502: "engine_failed",
  503: "windows_voice_unavailable",
  504: "timeout"
};
function reply(body, status = 200) {
  const audio = Buffer.isBuffer(body);
  const bytes = audio ? Uint8Array.from(body) : new TextEncoder().encode(JSON.stringify(body));
  return new Response(bytes, {
    status,
    headers: {
      "Content-Type": audio ? "audio/wav" : "application/json; charset=utf-8",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
function fail(code) {
  return reply({ error: errors[code] }, code);
}
function fields(value, keys) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if (![null, Object.prototype].includes(Object.getPrototypeOf(value))) return false;
  return Reflect.ownKeys(value).length === keys.length && keys.every((key) => {
    const d = Object.getOwnPropertyDescriptor(value, key);
    return d && d.enumerable && "value" in d;
  });
}
function header(length, rate) {
  const block = Buffer.alloc(44);
  block.write("RIFF", 0);
  block.writeUInt32LE(length + 36, 4);
  block.write("WAVEfmt ", 8);
  block.writeUInt32LE(16, 16);
  block.writeUInt16LE(1, 20);
  block.writeUInt16LE(1, 22);
  block.writeUInt32LE(rate, 24);
  block.writeUInt32LE(rate * 2, 28);
  block.writeUInt16LE(2, 32);
  block.writeUInt16LE(16, 34);
  block.write("data", 36);
  block.writeUInt32LE(length, 40);
  return block;
}
function prepare(path, body) {
  if (path === "status") return fields(body, []) ? "" : 422;
  if (!fields(body, path === "asr" ? ["audio", "language"] : ["text", "language", "rate"])) return 422;
  const { language, audio, text, rate } = body;
  if (language !== "zh-CN" && language !== "en-GB") return 422;
  if (path === "asr") {
    if (typeof audio !== "string") return 422;
    if (audio.length > Math.ceil(maxWav / 3) * 4) return 413;
    const wav = Buffer.from(audio, "base64");
    if (wav.length > maxWav) return 413;
    if (wav.length <= 44 || wav.length % 2 || wav.toString("base64") !== audio || !header(wav.length - 44, 16e3).equals(wav.subarray(0, 44)))
      return 422;
    return JSON.stringify({ language, audio });
  }
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate < 0.5 || rate > 2 || typeof text !== "string" || text.length > 1e3 || [...text].length > 500)
    return 422;
  const plain = text.replace(/\s+/gu, " ").trim();
  if (!plain || /\p{C}|\[\[|\]\]/u.test(plain)) return 422;
  return JSON.stringify({
    language,
    text: Buffer.from(plain, "utf8").toString("base64"),
    speed: Math.round((rate - 1) * 10)
  });
}
function playback(data) {
  if (data.length < 46 || data.toString("latin1", 0, 4) !== "RIFF" || data.toString("latin1", 8, 12) !== "WAVE" || data.readUInt32LE(4) !== data.length - 8)
    return fail(502);
  let rate = 0;
  for (let offset = 12; offset + 8 <= Math.min(65536, data.length); ) {
    const id = data.toString("latin1", offset, offset + 4);
    const n = data.readUInt32LE(offset + 4);
    offset += 8;
    if (offset + n > data.length) return fail(502);
    if (id === "fmt ") {
      if (rate || n < 16) return fail(502);
      rate = data.readUInt32LE(offset + 4);
      if (rate < 8e3 || rate > 48e3 || data.readUInt16LE(offset) !== 1 || data.readUInt16LE(offset + 2) !== 1 || data.readUInt32LE(offset + 8) !== rate * 2 || data.readUInt16LE(offset + 12) !== 2 || data.readUInt16LE(offset + 14) !== 16)
        return fail(502);
    } else if (id === "data") {
      if (!rate || !n || n % 2 || n > rate * 180) return fail(502);
      return reply(Buffer.concat([header(n, rate), data.subarray(offset, offset + n)]));
    }
    offset += n + n % 2;
  }
  return fail(502);
}
function decode(path, data) {
  if (path === "tts") return playback(data);
  const output = new TextDecoder("utf-8", { fatal: true }).decode(data).trim();
  if (path === "status") {
    const result = JSON.parse(output);
    if (!fields(result, ["asr", "tts"])) return fail(502);
    const { asr, tts } = result;
    if (!Array.isArray(asr) || !Array.isArray(tts)) return fail(502);
    return reply({
      asr: languages.filter((x) => asr.includes(x)),
      tts: languages.filter((x) => tts.includes(x))
    });
  }
  const bytes = Buffer.from(output, "base64");
  if (bytes.length > 16384 || bytes.toString("base64") !== output) return fail(502);
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes).replace(/\s+/gu, " ").trim();
  return text.length > 8192 || /\p{C}/u.test(text) ? fail(502) : reply({ text });
}
function run(path, input, root, signal) {
  const directory = win32.join(root, "System32", "WindowsPowerShell", "v1.0");
  const env = {
    SystemRoot: root,
    WINDIR: root,
    SystemDrive: root.slice(0, 2),
    PATH: [directory, win32.join(root, "System32")].join(";"),
    PATHEXT: ".COM;.EXE;.BAT;.CMD",
    PSModulePath: win32.join(directory, "Modules"),
    ComSpec: win32.join(root, "System32", "cmd.exe")
  };
  for (const key of [
    "TEMP",
    "TMP",
    "USERPROFILE",
    "APPDATA",
    "LOCALAPPDATA",
    "ProgramData",
    "ProgramFiles"
  ]) {
    const value = process.env[key];
    if (value && /^[a-z]:\\/i.test(value) && !/[;\x00-\x1f]/.test(value)) env[key] = value;
  }
  const proc = childProcess.spawn(
    win32.join(directory, "powershell.exe"),
    ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command", programs[path]],
    {
      shell: false,
      windowsHide: true,
      cwd: directory,
      stdio: ["pipe", "pipe", "pipe"],
      env
    }
  );
  return new Promise((resolve) => {
    const max = path === "status" ? 1024 : path === "asr" ? 22e3 : maxPlayback;
    const chunks = [];
    let size = 0, settled = false;
    const abort = () => finish(499);
    const timer = setTimeout(() => finish(504), path === "status" ? 25e3 : 45e3);
    function finish(code) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      if (code) {
        if (proc.exitCode === null && proc.signalCode === null && !proc.killed) {
          try {
            proc.kill("SIGKILL");
          } catch {
          }
        }
        proc.stdin.destroy();
        proc.stdout.destroy();
        resolve(fail(code));
      } else {
        try {
          resolve(decode(path, Buffer.concat(chunks, size)));
        } catch {
          resolve(fail(502));
        }
      }
      chunks.length = 0;
    }
    proc.stderr?.on("error", () => finish(503)).resume();
    proc.on("error", () => finish(503));
    proc.stdin.on("error", () => finish(503));
    proc.stdout.on("error", () => finish(502));
    proc.stdout.on("data", (chunk) => {
      if (settled) return;
      size += chunk.length;
      if (size > max) finish(502);
      else chunks.push(chunk);
    });
    proc.once("close", (code) => finish(code === 0 ? void 0 : 503));
    signal.addEventListener("abort", abort, { once: true });
    if (signal.aborted) abort();
    else {
      try {
        proc.stdin.end(input, "ascii");
      } catch {
        finish(503);
      }
    }
  });
}
async function windowsSpeech(path, body, signal) {
  if (path !== "status" && path !== "asr" && path !== "tts") return fail(404);
  if (signal.aborted) return fail(499);
  if (active.has(path)) return fail(429);
  let input;
  try {
    input = prepare(path, body);
  } catch {
    return fail(422);
  }
  if (typeof input === "number") return fail(input);
  const root = process.env.SystemRoot;
  if (process.platform !== "win32" || !root || !/^[a-z]:\\/i.test(root) || /[\x00-\x1f;<>:"|?*/]/.test(root.slice(2)) || root.split("\\").includes(".."))
    return fail(503);
  active.add(path);
  try {
    return await run(path, input, root, signal);
  } catch {
    return fail(503);
  } finally {
    active.delete(path);
  }
}

// src/desktopVoiceRoutes.ts
var limit = { status: 256, tts: 8192, asr: 1284096 };
function reject(status) {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}
async function serve(request, path, action, lifetime, run2) {
  if (lifetime.aborted || request.signal.aborted) return reject(499);
  const url = new URL(request.url);
  const h = request.headers;
  const origin = h.get("origin");
  if (request.method !== "POST" || url.pathname !== path || url.search || url.hash || !/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/.test(h.get("host") ?? "") || origin !== null && origin !== "dsh-app://app" || h.get("x-jarvis-voice") !== "1")
    return reject(403);
  if (h.get("content-type")?.split(";")[0].trim() !== "application/json" || h.has("content-encoding"))
    return reject(415);
  if (Number(h.get("content-length")) > limit[action]) return reject(413);
  let data;
  try {
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength > limit[action]) return reject(413);
    data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return reject(400);
  }
  const signal = AbortSignal.any([request.signal, lifetime]);
  if (signal.aborted) return reject(499);
  try {
    const response = await run2(action, data, signal);
    return signal.aborted ? reject(499) : response;
  } catch {
    return reject(signal.aborted ? 499 : 502);
  }
}
function installWindowsRoutes(ctx, run2 = windowsSpeech) {
  if (ctx.profileContext.name !== "desktop" || ctx.connection.allowsRemoteAuthorities !== false) return;
  ctx.effect(() => {
    const lifetime = new AbortController();
    const removers = [];
    const remove = async () => {
      lifetime.abort();
      await Promise.allSettled(removers.splice(0).map((fn) => Promise.resolve().then(fn)));
    };
    try {
      for (const action of ["status", "asr", "tts"]) {
        const path = "/api/jarvis-hud/windows/" + action;
        removers.push(
          ctx.connection.fetch.register({
            path,
            methods: ["POST"],
            requestBody: "buffered",
            fetch: (request) => serve(request, path, action, lifetime.signal, run2)
          })
        );
      }
    } catch {
      void remove();
    }
    return remove;
  }, "jarvis: desktop offline speech");
}

// src/index.ts
var name = "jarvis-hud";
function apply(ctx) {
  if (process.platform !== "win32" || !process.connected || process.env.ELECTRON_RUN_AS_NODE !== "1") return;
  ctx.inject(["profileContext", "connection"], (scope) => {
    installWindowsRoutes(scope);
  });
}
export {
  apply,
  name
};
