# Windows 与 MacBook 兼容性验证

日常使用只需加载对应的插件包。下面的步骤供维护者在源码目录验证新版本。

## 自动检查覆盖什么

[Desktop compatibility](../.github/workflows/desktop-compat.yml) 在推送到 `main` 后运行，也可在 Actions 中手动启动。三组[托管运行环境](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)独立报告结果。

| 环境 | 重点 |
| --- | --- |
| `windows-2025`，x64 | Windows 路径、命令入口、二进制音频管道和 Chromium 键盘事件 |
| `macos-15`，Apple Silicon | ARM64 构建依赖、Chromium 和本机路径 |
| `macos-15-intel`，Intel | x64 构建依赖与相同的桌面交互回归 |

每组会用完整 Chromium 临时加载解压后的扩展，核对 Manifest V3 工作线程、工具栏点击处理器和权限。聊天交互使用同一 ZIP 内的脚本，配合模拟网页和内存存储测试。测试不访问真实聊天站点。

每组都用 Node.js 24 和 Python 3.12。工作流只请求仓库内容读取权限，检出后不保存凭据，不上传构建包或测试文件。准备工具、依赖和 Chromium 需要联网。界面测试使用本地模拟页面，语音测试使用模拟引擎和短 PCM 样本，不需要账户、模型、麦克风或 `private/` 配置。

**结果以对应提交的 Actions 记录为准。** 无头 Chromium 可以验证构建、交互、绘制、降级和停用清理。Windows Server 无法覆盖所有 Windows 10/11 桌面设置。真实 Electron 窗口、物理键盘、显卡驱动、外接屏和系统语音权限还需单独验证。

`tests/nativeDesktop.mjs` 以内存中的模拟桌面来源、合成麦克风和模拟服务检查启用、撤销、识别、试听以及网页与 macOS 零探测。`tests/desktopVoiceRoutes.test.ts` 检查路由和取消。`tests/windowsRoundtrip.test.ts` 在 Windows 运行器上实际检测 System.Speech，当有匹配的语言时合成 WAV 并测试回读。请查看是否跳过及是否返回非空文本，不能据此推断中文准确率。

Windows 运行器有英文离线语音时，额外在包含中文及空格的临时目录中读取正式模板，实测伴侣的系统语音、子进程隔离和 WAV 格式。仅使用合成句。识别返回非空文本与逐字正确需要分别核对。缺少相关语言组件时，查看步骤中的跳过说明。

## 在本机复现

在干净的源码副本中按顺序运行。Windows 的 PowerShell 如果限制 `npm.ps1`，可把下列 `npm` 换成 `npm.cmd`。macOS 可用 `python3`，Windows 可用 `py -3.12`。

```sh
npm ci --ignore-scripts --no-audit --no-fund
node --test scripts/desktop-tools.test.mjs
npm run check
python -I -B tests/voice_pack_test.py -v
python -I -B tests/local_voice_test.py -v
python -I -B tests/windows_voice_test.py -v
node node_modules/playwright-core/cli.js install chromium
node tests/desktop.mjs
npm run test:layout
node tests/isolated.mjs
npm run test:visual
node tests/extension.mjs
node tests/userscript.mjs
node tests/speech.mjs
node tests/nativeDesktop.mjs
```

已装兼容 Chromium 时，可设置 `CHROMIUM_PATH` 为可执行文件的完整路径并跳过浏览器下载。macOS 需要指向 `.app/Contents/MacOS/` 里的程序。默认使用 [Playwright 对应版本的无头浏览器](https://playwright.dev/docs/browsers)。

打包检查直接用 Node 调用 `npm-cli.js`。Windows 的 [批处理启动方式](https://nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows)与普通可执行文件不同，工具会解析已知的 npm 目录结构，路径中的中文、空格和 `&` 都作为参数传入。遇到非标准安装布局可先用 `npm run check:pack` 让 npm 提供入口。

[离线应答包](voice-pack.md)的配置可用 UTF-8 或带 BOM 的 UTF-8。Windows JSON 路径可写作 `C:/Models/本机 音色/voice.onnx`，也可写相对配置文件的路径。避免使用保留设备名、网络共享、链接或以空格和点结尾的目录。应答包写入 `private/`，使用小写 `.jvpack`。接入 `--stdin` 时通过子进程的字节管道输入一行 UTF-8 文本并关闭输入端，按字节接收 WAV。PowerShell 的文本管道可能转换换行或编码。模拟测试不验证第三方模型本身的架构支持。

## 可选的真实 DSH WebUI 测试

另装官方 DSH CLI 和 pnpm，使用空闲端口，在已完成构建的目录执行 `npm run smoke`。也可用 `npm run smoke -- "./dsh-jarvis-hud.tgz"` 指定本地包。仅测试自己信任的代码。此检查不会在上述 CI 中运行。

- `DSH_CLI_PATH` 可指定官方 CLI 可执行文件或 `@deepseek-ai/dsh/lib/bin.js` 的完整路径。默认查找 PATH 中的 `dsh`。Windows 支持已知目录结构的 npm 与 Desktop 启动器。自定义批处理包装器请直接指定其 JS 入口。
- `TEST_PORT` 默认为 3190，测试只监听回环地址。临时 HOME、DSH_HOME、文档目录和浏览器上下文独立于日常配置。用例不登录、不发送消息，结束时关闭服务并删除临时目录。宿主及包管理器可能自行联网。
- 此项验证 DSH 的 Web 配置。Desktop 配置与 Web 配置应分别检查。

## 发布前的 Electron 真机检查

1. 在独立测试账户中加载本地包。检查标题栏、窗口按钮、侧栏、输入框、对话框。Windows 试用 100%、125%、150% 缩放，MacBook 试用 Retina、全屏与外接显示器。
2. 在非输入区按 Windows 的 `Ctrl+Alt+H` 或 macOS 的 `Control+Command+H` 两次。检查 HUD 关闭与恢复，再测试中文输入法组词、系统快捷键冲突、重新绑定及恢复默认。
3. 拖动并折叠面板，改变窗口宽度并在屏幕间移动。面板不得挡住宿主输入框、菜单、权限提示或窗口操作区。
4. 保持云端选项关闭。先拒绝麦克风权限，检查正常的文字对话界面和本地提示。无法证明离线识别可用时不应自动改走云端。切换到其他应用后检查监听和动画暂停。
5. 对比电影模式、性能模式与系统减弱动态效果。关闭皮肤、重新启用、卸载，检查主题、画布、语音及快捷键是否回收。

记录插件版本、DSH 版本、系统架构、缩放比例和未通过的步骤。请勿粘贴带令牌的本地访问链接、语音内容、聊天记录或私有配置。
