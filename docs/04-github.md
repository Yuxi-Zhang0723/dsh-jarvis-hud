# 第四步 · 在个人 GitHub 上发布

仓库建议命名为 `dsh-jarvis-hud`。首次使用私有仓库，避免公开个人资料或未经确认的许可。默认设置 `private: true` 用来阻止意外发布到 npm，GitHub 仓库的可见性需要单独设置。

## 从源码 ZIP 开始

在解压得到的 `dsh-jarvis-hud` 目录中打开终端。若使用现成的 Git 历史，可跳过这里的初始化、暂存和提交。构建需要 Node.js 及 npm，首次下载开发依赖会访问 npm 注册表。

```bash
git init -b main
npm ci --ignore-scripts
npm run check
git check-ignore -v private/voice.local.json config/voice.private.json .env
git add -- .gitattributes .gitignore .prettierrc.json LICENSE README.md THIRD_PARTY.md \
  package.json package-lock.json tsconfig.json cordis.patch.yml icon.svg \
  config/voice.example.json locale src tests scripts lib docs
git status --short
git diff --cached --stat
git diff --cached --check
git commit -m "Build local-first JARVIS HUD for DeepSeek Harness"
```

检查暂存区，只应有项目文件和空模板。不要使用强制添加。若 Git 提示缺少提交者身份，可在当前项目用 `git config user.name` 和 `git config user.email` 配置自己的署名及 GitHub 隐私邮箱。保留已构建的 lib 两个入口，便于从 Git 地址直接安装。若只修改文档也应避免把本地模型、日志、录音和配置混入提交。

## 创建个人仓库并推送

先用 GitHub CLI 登录个人账户。不要把个人令牌放入命令、地址、配置样例或聊天。以下是 macOS / Linux shell 写法。

```bash
gh auth login --hostname github.com --web
gh auth status
gh api user --jq .login
gh auth setup-git
gh repo create dsh-jarvis-hud --private --source=. --remote=origin --push
gh repo view --json nameWithOwner,url,visibility
git status -sb
git ls-remote origin refs/heads/main
git rev-parse HEAD
```

最后两条命令输出的提交 ID 应一致。新仓库若已在网页创建为空仓库，可改用下面的命令，只执行一套推送流程。

```bash
owner="$(gh api user --jq .login)"
git remote add origin "https://github.com/${owner}/dsh-jarvis-hud.git"
git push -u origin main
```

若已有 origin，先检查 `git remote -v`。如果目标已有历史，先获取并核对，切勿强制推送覆盖。需要可下载发行版时，在确认代码推送成功后运行以下可选命令。

```bash
npm run pack:plugin
gh release create v1.0.0 dsh-jarvis-hud-1.0.0.tgz --target main \
  --title "J.A.R.V.I.S. HUD 1.0.0" --notes "DSH Cordis skin with optional voice controls."
```

私有发行包也只应包含已审核内容。公开仓库或发行版前，请另行确定源码授权、品牌展示和第三方许可，并复查全部历史。
