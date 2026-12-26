# 公开仓库的维护和发布

项目仓库为 [dsh-jarvis-hud](https://github.com/Yuxi-Zhang0723/dsh-jarvis-hud)。从 v1.1.0 起，原创部分以 MIT 许可发布。公开范围为工程文件、提交历史、文档、许可证和核验过的发行包。package.json 中的 private 只用于防止误发到 npm。

## 在已有仓库上迭代

```bash
git clone https://github.com/Yuxi-Zhang0723/dsh-jarvis-hud.git
cd dsh-jarvis-hud
git switch -c improve-hud
npm ci --ignore-scripts
npm run check
npm run test:privacy
npm run test:web
npm run smoke
git check-ignore -v private/voice.local.json private/preferences.local.json config/voice.private.json .env
git status --short
git add -u
git diff --cached --stat
git diff --cached --check
git commit -m "Improve HUD and verify privacy boundaries"
git push -u origin improve-hud
```

仅在有变更时提交。新文件请逐项核验后按确切文件名暂存，不要强制添加被忽略的配置。使用 GitHub 的隐私邮箱或经过同意的公开署名。合并前检查源码、编译产物和许可，确保用户没有把真实配置写到例子、测试、Git 地址或日志中。

## 从解压源码初始化独立仓库

在全新解压目录运行，保留原始 MIT 和第三方许可。新建仓库前检查自己的 Git 署名和历史。以下流程仅适用于你自己决定公开的新副本。

```bash
git init -b main
git add -- .gitattributes .gitignore .prettierrc.json LICENSE README.md THIRD_PARTY.md \
  package.json package-lock.json tsconfig.json cordis.patch.yml icon.svg \
  config/voice.example.json config/phrases.json locale src web tests scripts lib docs
git diff --cached --stat
git diff --cached --check
git commit -m "Initialize Cordis HUD"
gh auth login --hostname github.com --web
gh auth setup-git
gh repo create my-dsh-hud --public --source=. --remote=origin --push
```

## 版本发布

锁定版本号并同步 web/manifest.json、package.json、package-lock.json、README 直链和文档。在干净的主分支完成构建测试，核对 git 状态、包内文件和校验值。以下为新版本的示例，不要替换或重发已有标签。

```bash
npm run pack:plugin
version="$(node -p 'require("./package.json").version')"
asset="dsh-jarvis-hud-${version}.tgz"
tar -tzf "$asset"
browser="dist/jarvis-hud-browser-${version}.zip"
unzip -l "$browser"
shasum -a 256 "$asset" "$browser"
git status -sb
git ls-remote origin refs/heads/main
git rev-parse HEAD
gh release create "v${version}" "$asset" "$browser" --target "$(git rev-parse HEAD)" \
  --title "J.A.R.V.I.S. HUD ${version}" --generate-notes
```

仅在本地 HEAD 与目标远端提交一致时发布。GitHub Release 会显示下载文件的摘要。在独立测试环境中用固定版本 .tgz URL 检查安装、启用、恢复原生和卸载。个人配置使用 private 目录。若意外提交敏感值，应先撤销相关密钥并控制暴露范围，单纯更新 .gitignore 不能移除历史。
