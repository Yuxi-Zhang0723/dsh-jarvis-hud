# 选配本机语音伴侣

**Windows DSH Desktop 使用内置语音可跳过全文。** 只需勾选「本次启用」。详见[内置语音](../README.md#windows-桌面版语音)。如需自行管理模型、其他平台的本机服务或自配云 API，可另选 [jarvis-voice-1.5.1.zip](https://github.com/Yuxi-Zhang0723/dsh-jarvis-hud/releases/download/v1.5.1/jarvis-voice-1.5.1.zip)。桌面版配对入口在「高级 · 自选模型和云端 API」内。两条路径互斥，点「切回 Windows 语音」即可停用伴侣连接。

适用于希望在 DSH 桌面端或浏览器中使用本机语音的用户。伴侣是一个手动启动的 Python 进程。关闭它仍可使用皮肤。它只接收已配对客户端交给它的短音频或待朗读文字，不自行开启麦克风、读取聊天记录、浏览文档目录或注册开机启动项。

## Windows 先试系统语音

1. 将语音伴侣 ZIP 完整解压到自己可写的本机文件夹。不要在压缩包内直接运行，也不要把配置放进同步或共享目录。需要已安装的 Python 3.10 或更新版本。可在终端运行 `py -3 --version` 或 `python --version` 检查。
2. 双击根目录下的 `start-windows.cmd`。启动器优先使用 `py -3`，再尝试 `python`，不自动安装依赖。首次启动会按 `config/local-voice.windows.json` 创建 `private/local-voice.json`。再次启动会保留你的配置。双击启动始终关闭可选云端接口。
3. 保持终端窗口打开。在自己的终端内找到 `Temporary token` 后的 43 个字符。不要把配对码发到聊天框、截图、日志或 GitHub。每次重启服务都会更换配对码。
4. 在 J.A.R.V.I.S. 设置中启用本次语音，找到“语音调试”。桌面端在“本机配对码”中填入配对码，点击“连接本机服务”并确认。浏览器扩展会在确认后单独弹出输入框。连接成功只代表配对已完成。
5. 在“识别引擎”选择“本机 · windows”，在播报设置选择本机合成。用一段无敏感信息的短句试听。麦克风授权后可先点“测试电平”，再用主面板麦克风听写一句短指令。等待静音或点勾结束识别，点方块取消。首次测试保持自动发送关闭。“检查本地识别”只检查 Web Speech，无法用来判断伴侣能否工作。
6. 结束时点击“断开本机服务”，再回到终端按 `Ctrl+C`。待终端退出后，本次配对码失效。关闭皮肤不会强制结束用户独立启动的进程。

Windows 模板调用 Windows PowerShell 和 .NET `System.Speech`，只使用系统已安装的离线识别器和音色。无需预先下载 Whisper 或 Piper。不同 Windows 版本、语言包和组织策略提供的能力不同。先尝试与已安装语音包一致的中文或英文。没有完全匹配的地区音色时，会尝试同语言的其他本机音色。缺少识别器时仍可能可以播报，反之亦然。

若提示系统语音不可用，检查 Windows 的“时间和语言”中对应语言的语音组件、已安装的本地声音以及组织的 PowerShell 限制。系统能在线听写并不保证 `System.Speech` 已装离线识别器。无需修改执行策略。可改用下文的独立模型。

## macOS 或自选离线引擎

服务本身只需 Python 标准库。用户自行准备受信任的离线引擎、模型及其许可证。服务不执行安装命令，不检索在线模型库。Python 依赖装在运行本服务的同一虚拟环境内。路径支持中文和空格。相对路径从私有配置所在目录解析。请使用真实本机路径，避免链接、网络共享、`..`、环境变量和 `~`。Windows JSON 路径可用正斜杠。

首次使用时，在解压根目录创建自己的私有配置。已有文件请直接编辑。

**macOS**

```sh
mkdir -p private
chmod 700 private
cp -n config/local-voice.example.json private/local-voice.json
chmod 600 private/local-voice.json
```

**Windows PowerShell**

```powershell
New-Item -ItemType Directory -Force private | Out-Null
if (-not (Test-Path private/local-voice.json)) {
  Copy-Item config/local-voice.example.json private/local-voice.json
}
```

使用普通文本编辑器填写配置，保存为 UTF-8。下面示意在 Mac 上使用本地 faster-whisper 和 Piper 的组合。示例中的文件夹和模型名称需要换成自己已准备好的文件。只需要一个方向时，可省略另一项。

```json
{
  "origins": ["dsh-app://app"],
  "asr": {
    "engine": "faster-whisper",
    "model": "models/tiny"
  },
  "tts": {
    "engine": "piper",
    "executable": "/Users/example/voice-env/bin/piper-tts",
    "zh-CN": {
      "model": "models/zh.onnx",
      "config": "models/zh.onnx.json"
    },
    "en-GB": {
      "model": "models/en.onnx",
      "config": "models/en.onnx.json"
    }
  }
}
```

把上述 `asr` 对象换成对应的配置即可切换识别方式。

| 识别引擎 | 配置与准备 |
| --- | --- |
| Windows 系统 | `{"engine":"windows"}`，仅 Windows，使用本机系统语音。播报也可用这一对象。 |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | `{"engine":"whisper.cpp","executable":"C:/Voice/whisper-cli.exe","model":"models/ggml-tiny.bin"}`，macOS 可执行文件名为 `whisper-cli`。中文请选择多语种模型。 |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | `{"engine":"faster-whisper","model":"models/tiny"}`。需要本机 Python 包 `faster-whisper`、NumPy 和完整的 CTranslate2 模型目录，含 `model.bin`、`config.json`、`tokenizer.json` 及配套词表。使用 CPU int8、`local_files_only=True`。 |
| [SenseVoice](https://k2-fsa.github.io/sherpa/onnx/sense-voice/index.html) | `{"engine":"sensevoice","model":"models/model.int8.onnx","tokens":"models/tokens.txt"}`。需要 `sherpa-onnx`、NumPy 及配套的本地模型和词表。 |

[Piper CLI](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md) 使用支持 `--output-raw` 和 `--length-scale` 的 `piper-tts` 或 `piper`。Windows 使用带 `.exe` 的可执行文件。每个需要的语言分别填写单声道模型和对应 JSON。没有匹配模型的语言不会自动切换到其他服务。使用 `pinyin` 前端时需先自行准备模型同目录下完整的 `g2pW` 资源，含 `g2pW/g2pw.onnx`，并使用支持 `--extra-models-dir` 的版本。服务在资源缺失时停止该操作。仅使用自己获准使用的普通音色。

保存后在解压根目录手动启动。修改配置后需要重启和重新配对。

```sh
python3 -I -B scripts/local_voice.py --config private/local-voice.json
```

Windows 可把 `python3` 换为 `py -3`，在虚拟环境中请使用其 Python 可执行文件。程序要求交互式终端，拒绝将配对码重定向到文件。使用 `-I` 隔离用户级 Python 包和路径设置，使用 `-B` 避免产生字节码缓存。每次推理都启动独立进程，大型模型可能超时。建议从较小的多语种模型开始。

## 来源与隐私

- 只监听 `127.0.0.1:17861`。请勿映射到局域网、公网或反向代理。默认模板只接受桌面来源 `dsh-app://app`。
- 在 WebUI 或网页端，需要时把确实使用的来源逐个加入 `origins`，例如 `["dsh-app://app","http://127.0.0.1:3000","https://chatgpt.com"]`。示例端口需要替换成自己实际使用的端口。不要添加访问路径、查询参数、末尾斜杠、通配符或 `null`。明文 HTTP 仅限 `localhost` 和 `127.0.0.1`。
- 仅将配对码交给信任的客户端。支持无 Origin 的本机请求，每次 POST 均必须携带有效的 Bearer 配对码。来源限制无法鉴别非浏览器应用。拿到配对码的本机程序也可能调用已授权的云端服务。怀疑泄露时立即停服并更换配对码。
- 配对前不会主动联系任何供应商。离线接口只将音频或文字交给本机引擎。服务通过内存和标准输入输出管道传递数据，不保存录音、识别结果或请求日志。子进程使用私有目录下一次性的临时工作区，正常结束时清理。异常断电后可能留有工作目录。
- Python 离线识别进程使用离线环境设置、Python 审计钩子和受限输入。外部可执行程序、原生库和模型仍需自行核实来源。进程隔离不能阻止恶意本地程序联网。如需更强保证，在断网环境或通过系统出站限制运行纯离线配置。
- 不提交 `private/`、密钥、模型、录音或个人音色。Windows 上请限制配置目录的读取权限。macOS 请仅允许自己的账户读取配置。DSH 后续如何处理你确认发送的识别结果，仍由 DSH 和所选模型决定。

## 可选云端 API

**云端可能收费并保留录音或文字。** 仅在明确了解供应商政策后使用。默认启动、Windows 双击启动和本地识别失败都不会触发云端。

1. 在 `private/local-voice.json` 中仅填写需要的 `remoteAsr` 或 `remoteTts` 对象。每项均需完整的 HTTPS 接口 URL、`apiKey`、`model`。播报还需供应商允许的 `voice` 名称。使用完整接口路径，不含用户名、查询参数、密钥或 URL 片段。不可直接填写基础域名。
2. 仅在明确授权的终端中运行下列命令。使用 Windows 时可将 `python3` 替换为 `py -3`。
3. 重新配对后，分别在客户端确认 API 听写或 API 播报的风险提示。离线语音、浏览器系统语音和该 API 各有自己的授权范围。

```sh
python3 -I -B scripts/local_voice.py --config private/local-voice.json --allow-remote
```

示例只展示字段。空密钥不可用，示例域名不会提供服务。

```json
{
  "remoteAsr": {
    "url": "https://speech.example.invalid/v1/audio/transcriptions",
    "apiKey": "",
    "model": ""
  },
  "remoteTts": {
    "url": "https://speech.example.invalid/v1/audio/speech",
    "apiKey": "",
    "model": "",
    "voice": ""
  }
}
```

识别采用 [OpenAI 风格的 multipart 请求](https://platform.openai.com/docs/api-reference/audio/createTranscription)，发送单段 WAV、识别语言及模型名。播报采用 [OpenAI 风格的 JSON 请求](https://platform.openai.com/docs/api-reference/audio/createSpeech)，发送这一段文字、模型、音色、语速与 WAV 格式。只支持上述请求模式和返回格式。服务使用系统信任的 HTTPS 证书，不接受客户端指定的地址，不跟随重定向，不自动重试，不自动切换到其他供应商。连接超时 25 秒，连接建立后的请求与读取合计限时 25 秒。操作系统 DNS 解析时间可能另计。撤销授权无法收回已发出的请求。彻底关闭云端请停止服务，再去掉 `--allow-remote` 启动。

## 本机协议和故障排查

所有业务请求使用 `POST`、`Content-Type: application/json` 和 `Authorization: Bearer <本次配对码>`。只接受准确的 `Host: 127.0.0.1:17861`、固定路径及明确的 Content-Length。CORS 预检仅响应白名单来源的 POST，支持请求中的 Private Network Access 标记。浏览器、Electron 的内容安全策略或本地网络权限仍可拒绝请求。请勿为此关闭浏览器安全机制。

| 路径 | JSON 请求 | 成功响应 |
| --- | --- | --- |
| `/v1/status` | `{}` | `asr`、`tts` 返回已配置的引擎名或 `null`，`remoteAsr`、`remoteTts` 返回布尔值。不会加载模型、测试云端密钥或连接外网。 |
| `/v1/asr`、`/v1/remote/asr` | `audio` 为标准 Base64 WAV，`language` 为 `zh-CN` 或 `en-GB` | `{"text":"识别结果"}`，允许空结果。 |
| `/v1/tts`、`/v1/remote/tts` | `text` 为 1 到 500 个字符的纯文本，`language` 同上，`rate` 为 0.5 到 2 的数字 | 二进制 `audio/wav`，单声道 PCM16，8 到 48 kHz，不超过 90 秒或 8 MiB。 |

服务只接受标准 44 字节头的单声道 16 kHz PCM16 WAV，最长 30 秒。客户端录音窗口可能更短。服务同时最多处理 6 个连接、1 项识别和 1 项播报。同方向正在处理时会拒绝新任务。单次本机引擎调用限时 45 秒。状态只报告配置存在，不能保证模型兼容、语音包已安装或云端密钥有效。

失败时返回 `{"error":"固定错误代码"}`，不返回输入文本、引擎原始错误、路径或密钥。

| 状态 | 处理方法 |
| --- | --- |
| 400、404、405、411、413、415、422、431 | 检查路径、POST、请求头、JSON 键名、音频格式、纯文本及长度限制。 |
| 401、403 | 核对当前配对码、来源、端口与预检头。服务重启后需重新配对。 |
| 429 | 等待当前识别或播报结束。 |
| 502 | 检查 CLI、语言模型及云端请求格式。3xx 重定向或不支持的音频会被拒绝。 |
| 503 | 检查引擎、对应语言的音色和显式授权。`windows_voice_unavailable` 表示 Windows 语音组件无法运行或没有匹配的语音包。 |
| 504 | 缩短输入、换小模型或检查所选远程服务。不会自动更换服务。 |

启动失败时先确认整个 ZIP 已解压在本地，终端输出没有被重定向，私有 JSON 完整，端口没有被另一实例占用。端口已占用时，请先确认自己是否已启动了伴侣，不要将配对码发给未知服务。

## 开发者验证

源码目录中运行 `python3 -I -B tests/local_voice_test.py -v`。测试用临时目录、回环连接、合成字节和模拟云端响应。Windows 另可运行 `py -3 -I -B tests/windows_voice_test.py -v`。未安装合适的系统语音组件时，真机用例可能跳过。测试不需要真实麦克风、个人录音、私有配置或付费服务。
