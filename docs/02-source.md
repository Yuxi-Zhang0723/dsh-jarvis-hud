# 第二步 · 源码与私有配置的边界

| 可以提交的路径 | 职责 |
| --- | --- |
| src/VoiceDiagnostics.tsx、src/localVoice.ts、src/voice/capture.ts | 电平、本机临时配对、限时录音与 WAV 转换 |
| scripts/local_voice.py、scripts/windows_voice.py、start-windows.cmd | 用户手动启动的回环服务和 Windows 离线引擎 |
| src/OrbitMenu.tsx、src/snapshot.ts | 径向操作与逐次确认的截屏 |
| src/hud/calibration.ts、sequence.ts、signals.ts、surfaces.ts | 开机、模拟准星与线框着色 |
| web、src/web | B 扩展和用户脚本入口、网页选择器、受控适配与透明叠加层 |
| src/platform.ts、src/dsh.ts、src/hostActions.ts | 共用接口与 A 版宿主绑定、语音页面操作 |
| src/desktopVoiceRoutes.ts、src/nativeWindows.ts | Windows Desktop 专属路由，离线识别与合成，取消和资源回收 |
| src/index.ts、src/client.tsx | Host 注册、Client 插槽注册、主题和会话生命周期 |
| src/keyboard.ts、src/ShortcutEditor.tsx | 客户端按键方案、快捷键录制与冲突检查 |
| src/voice/voices.ts | 本机音色过滤、地区匹配和去重 |
| src/runtime.ts、src/settings.ts、src/session.ts | 状态、快捷键、偏好白名单、主会话订阅与文本队列 |
| src/theme.ts、src/skin.css、src/controls.css、src/css.d.ts | 原生变量和皮肤的限定样式 |
| src/hud/Background.tsx、plate.ts、reactor.ts、animation.ts、optics.ts、instrument.ts | 帧调度、矢量绘制、三维几何、资源回收 |
| src/Panel.tsx、src/SettingsPage.tsx、src/consent.tsx、src/layout.tsx、src/placement.ts | 状态、模拟进度、波形、拖拽、折叠、参数、按次权限和音色 |
| src/voice/index.ts、speech.ts、audio.ts、microphone.ts、stream.ts、prosody.ts | 唤醒、语言能力协商、指令、朗读、本地桥接与音频分析 |
| src/voice/voice.test.ts、tests、scripts | 回归测试、真实 WebUI 集成、构建与发行文件检查 |
| src/entrance.ts、src/journal.ts、src/simulation.ts | 临时光束、无正文事件与模拟扫描时钟 |
| src/ClipControl.tsx、src/clipPack.ts | 用户主动选包、格式检查与内存播放 |
| config/voice.example.json、config/phrases.json | 不含个人配置的结构样例、公开短句白名单 |
| scripts/voice_pack.py、tests/voice_pack_test.py | 独立离线工具与模拟模型测试，客户端不运行 Python |
| lib、locale、icon.svg、包清单、锁文件、补丁、说明与许可 | Git 安装所需构建产物及使用信息 |

**仅在本机保留** `private/local-voice.json`、 `private/voice.local.json`、*.jvpack、模型、录音、API 地址、密钥、自定义音色参数、个人路径、.env 文件及日志。项目已设置 .gitignore。实际配置文件不会被分发。离线提供方直接读取这份私有文件，皮肤在明确授权后把朗读正文送给适配器并接收合成音频。若曾误提交秘密，新增忽略规则不能撤销已有历史，应立即撤销或轮换相关密钥并处理历史记录。
