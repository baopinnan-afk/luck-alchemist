# 倒霉转运炼金术 · 部署指南（Cloudflare Pages / Vercel 通用）

本项目同时内置了两套服务端代理，**你的 DeepSeek API Key 只保存在云端环境变量里**，任何打开网页的朋友都无需配置密钥，即可针对任意倒霉事件实时生成高情商回答：
- Cloudflare Pages 后端：`functions/api/generate.js`
- Vercel 后端：`api/generate.js`

---

## 方案 A：部署到 Cloudflare Pages（推荐，邮箱注册即可）

### 1. 注册并登录 Cloudflare
打开 [dash.cloudflare.com](https://dash.cloudflare.com)，用邮箱免费注册并登录。

### 2. 部署项目（任选其一）
- **方法 1：用命令行一键上传（不用建 GitHub 仓库）**
  在 `D:\luck-alchemist` 目录打开终端执行：
  ```powershell
  npx.cmd wrangler login
  npx.cmd wrangler pages deploy . --project-name luck-alchemist
  ```
- **方法 2：关联 GitHub 仓库**
  1. 把 `D:\luck-alchemist` 上传到你的 GitHub 仓库（`.gitignore` 已保护好不会上传密钥）。
  2. 在 Cloudflare 控制台进入 **Workers & Pages → Create → Pages → Connect to Git**。
  3. 选择你的仓库，构建命令留空，输出目录填 `.`（或直接留空），点击 **Save and Deploy**。

> 注意：请勿使用网页端“Direct Upload（直接拖静态文件夹）”，因为纯静态拖拽不会激活 `functions/api/generate.js` 后端接口；使用上面的 `wrangler` 命令或 GitHub 关联即可自动激活。

### 3. 配置隐藏密钥（关键一步）
1. 进入 Cloudflare Pages 项目的 **Settings → Variables and Secrets**。
2. 添加以下 **Environment Variables**（建议加密勾选 Secret）：
   - `AI_API_KEY`：`你的 DeepSeek API Key`
   - `AI_BASE_URL`：`https://api.deepseek.com/v1`
   - `AI_MODEL`：`deepseek-chat`
3. 回到 **Deployments** 重新部署一次（Retry deployment）使变量生效，之后访问你的 `https://luck-alchemist.pages.dev` 即可！

---

## 方案 B：部署到 Vercel
1. 把 `D:\luck-alchemist` 上传到 GitHub，或在终端运行 `npx.cmd vercel login` 后执行 `npx.cmd vercel --prod`。
2. 在 Vercel 项目 **Settings → Environment Variables** 中添加上述同样的 3 个环境变量并 **Redeploy**。
