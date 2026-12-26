# 在本机生成 Piper 或 Coqui 短应答包

DSH 插件和浏览器扩展共用 `.jvpack`。在独立的本机 Python 环境中把 [固定短句](../config/phrases.json) 合成为音频，再在客户端手动导入。命中原句时优先播放包内音频。任意助手正文仍由另行选择、授权的朗读引擎处理。短应答包不包含模型，也不会给浏览器增加模型推理或麦克风权限。

## 1. 准备本机环境

使用源码目录和 Python 3.10 或更高版本。下文命令均在项目根目录运行。如本机命令为 `python3`，请替换 `python`。使用 `-I` 隔离用户级模块搜索路径，`-B` 避免写入字节码。建议使用独立的本机虚拟环境。

- 事先准备可信的离线安装包和经授权使用的单音色模型。生成器不安装依赖，不搜索模型库，不接收远端模型名、链接、密钥、演员名、参考录音或自定义命令。只需安装实际使用的引擎。
- Piper 使用 `piper-tts` 和其配套的 ONNX 文件、JSON 配置。中文拼音模型还需要对应语言依赖和预先放好的 `g2pW/g2pw.onnx`。该目录与语音 ONNX 文件同级。缺文件时工具会停止。
- Coqui 使用 `coqui-tts`、兼容的本机 PyTorch 和可直接按路径加载的单语单音色检查点。按引擎所支持的 Python 版本建环境。只使用自己信任的模型与配置。需要动态下载或要求放宽检查点安全加载限制的模型不适用。
- 选用本机磁盘，避开网络挂载、符号链接及云同步目录。运行工具时断开网络或使用禁止外连的操作系统环境。工具设置离线环境变量、要求 PyTorch 仅加载权重，并拒绝 Python 审计事件中的套接字、网络请求和子进程。审计钩子无法约束所有原生库行为，不能替代操作系统隔离。不要用它打开来源不明的模型。

## 2. 创建本地配置

在项目根目录新建 `private/`，将 [空模板](../config/voice.example.json) 复制到 `private/voice.local.json`。不要修改模板。每个配置选择一个模型。模型路径可用本机绝对路径，或相对于该配置所在目录的文件名。Windows 在 JSON 里可用正斜杠。下表中的文件名仅为示例。

| 字段 | Piper | Coqui |
| --- | --- | --- |
| `engine` | `piper` | `coqui` |
| `modelPath` | `models/zh/voice.onnx` | `models/en/model.pth` |
| `configPath` | `models/zh/voice.onnx.json`，留空则使用模型文件名加 `.json` | 必填，例如 `models/en/config.json` |
| `vocoderPath` 和 `vocoderConfigPath` | 留空 | 可选，需要外置声码器时同时指定本机权重与 JSON 配置 |
| `apiBase`、`apiKey`、`voiceId` | 均为空字符串 | 均为空字符串 |
| `speaker` | `null` | `null` |

若旧版配置含有服务地址、凭据或音色 ID，请另外复制空模板，只填写生成器需要的本地字段。模型与语种需要自行匹配。`--language` 只选择要合成的短句，不会转换语种、克隆声音或寻找其他音色。

## 3. 生成与导入

以下三条命令按需选择。每次使用新的输出文件名。输出目录须已存在，工具不会覆盖现有文件。

```bash
python -I -B scripts/voice_pack.py --config private/voice.local.json --language zh-CN --output private/zh.jvpack
python -I -B scripts/voice_pack.py --config private/english.local.json --language en-GB --output private/en.jvpack
python -I -B scripts/voice_pack.py --config private/voice.local.json --language zh-CN --other-config private/english.local.json --output private/bilingual.jvpack
```

双语命令用第一份配置生成选定语种，第二份配置生成另一种。两份配置可以选不同的引擎。打包时只写入 `version` 和 `clips`，后者以原文为键，以标准 Base64 编码的 WAV 为值。每条 WAV 使用 44 字节标准头、单声道 PCM16、8000 至 48000 Hz，时长最多 8 秒，文件不超过 1 MiB。UTF-8 JSON 整包最多 12 MiB。超限时会拒绝生成，不截断语音。

在 DSH 设置中的 J.A.R.V.I.S. 页面或浏览器扩展的设置面板，启用本次语音并确认「本地简短应答」，再点「选择本地应答包」。检查条目数量。导入仅用于当前客户端内存，刷新后需重新选择。点击「移除应答包」只清除内存里的音频，不删除磁盘文件。两个客户端分别导入，不会自动同步。

包里有可以直接解码的声音和短句明文。只保存在 `private/`，不要提交到仓库或附在问题报告中。客户端只接受当前版本短句清单里的原文。若提示格式错误，请用与客户端同版本的源码重新生成。

## 4. 为可信的 DSH 适配器生成单条 WAV

```bash
python -I -B scripts/voice_pack.py --config private/voice.local.json --stdin
```

这是给本机适配器调用的进程接口。适配器使用固定程序路径和参数数组启动进程，关闭 shell 解析。把一条普通短句写入标准输入后关闭输入管道。输入最多 240 个字符且不超过 1024 个 UTF-8 字节，可带一个行尾换行。不要把用户文本拼进命令行。

成功时退出码为 0，标准输出只含一个上述格式的 WAV。失败时丢弃输出，错误提示从标准错误读取。请使用二进制管道，不要直接把音频送到终端或经文本编码转换。适配器负责检查退出码与大小、响应取消信号、超时终止子进程并将音频交回 `jarvisLocalVoice.synthesize`。每次调用都会重新加载模型。生成器本身不注册 Cordis 服务、不开端口，也不接收浏览器的自动请求。

## 5. 验证与排错

```bash
python -I -B tests/voice_pack_test.py -v
```

测试使用临时目录与模拟引擎，覆盖双语打包、WAV 规范化、路径边界、语音输入限制与失败清理。无需引擎、真实模型、账号或网络。实际音质、模型兼容性、系统隔离效果需在自己的环境中另行验证。

- 缺少依赖时检查当前虚拟环境中的包。Piper 1.9 起的导入名为 `piper_tts`，较早的 `piper-tts` 使用 `piper`。不要安装同名的无关包。
- 出现路径或配置错误时，检查所选 JSON 的位置、文件扩展名和配套文件是否齐全。引擎尝试联网、运行额外命令或加载不受支持的资源时，请换用完整的离线模型，保留安全限制。
- 不向公共日志粘贴本地配置、路径、音频或实际对话。示例模板和测试无需任何个人数据。

### 接口依据

- [Piper 官方 Python API](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_PYTHON.md) 与 [中文模型配套文件说明](https://github.com/OHF-Voice/piper1-gpl/releases)
- [Coqui 官方 Python API](https://coqui-tts.readthedocs.io/en/latest/main_classes/tts_api.html) 与 [Synthesizer 采样率实现](https://github.com/idiap/coqui-ai-TTS/blob/dev/TTS/utils/synthesizer.py)
- [Python 审计钩子的适用范围](https://docs.python.org/3/library/sys.html#sys.addaudithook) 与 [PyTorch 安全加载说明](https://docs.pytorch.org/docs/stable/notes/serialization.html)
