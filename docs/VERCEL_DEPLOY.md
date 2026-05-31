# Vercel 上线指南

按顺序完成以下步骤，即可将「导师信息门户 + CV」部署到公网。

---

## 第 0 步：确认 Supabase 已就绪

在 [Supabase Dashboard](https://supabase.com/dashboard) 中确认：

- [ ] 已执行 `supabase/setup-all.sql`
- [ ] 管理员 UUID 已写入 `admin_users` 表
- [ ] `mentors` 表已开启 **Realtime**
- [ ] 至少一位导师已勾选 **已发布**

记下 **Project Settings → API** 中的：

- `Project URL` → 对应 `VITE_SUPABASE_URL`
- `anon public` key → 对应 `VITE_SUPABASE_ANON_KEY`

---

## 第 1 步：本地验证生产构建

在项目根目录打开终端：

```powershell
cd "c:\Users\Meeting\Desktop\实习秋招\导师信息"
npm install
npm run check:env
npm run build
npm run preview
```

浏览器打开 `http://localhost:4173/cv`，确认 CV 与后台功能正常。

---

## 第 2 步：将代码推送到 GitHub

### 2.1 初始化 Git（若尚未初始化）

```powershell
git init
git add .
git commit -m "Initial commit: mentor portal with CV and Supabase"
```

> 不要提交 `.env`（已在 `.gitignore` 中）。

### 2.2 创建 GitHub 仓库

1. 打开 [https://github.com/new](https://github.com/new)
2. 仓库名例如 `mentor-portal`
3. 选 **Private** 或 **Public**
4. **不要**勾选「Add README」（本地已有代码）
5. 创建仓库

### 2.3 推送代码

按 GitHub 页面提示执行（示例）：

```powershell
git remote add origin https://github.com/你的用户名/mentor-portal.git
git branch -M main
git push -u origin main
```

---

## 第 3 步：在 Vercel 导入项目

1. 打开 [https://vercel.com](https://vercel.com)，用 GitHub 登录
2. 点击 **Add New… → Project**
3. 在列表中找到刚推送的仓库，点 **Import**
4. **Configure Project** 页面确认（通常会自动识别 Vite）：

| 配置项 | 值 |
|--------|-----|
| Framework Preset | Vite |
| Root Directory | `./`（默认） |
| Build Command | `npm run build` |
| Output Directory | `dist` |

项目根目录的 `vercel.json` 已包含上述配置，一般无需手改。

---

## 第 4 步：配置环境变量（必做）

在 Vercel 的 **Environment Variables** 区域添加：

| Key | Value | 环境 |
|-----|--------|------|
| `VITE_SUPABASE_URL` | `https://你的项目.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | 你的 anon public key | Production, Preview, Development |

**注意：**

- 只用 **anon public**，不要用 `service_role`
- 变量名必须以 `VITE_` 开头，Vite 才会打进前端包
- 修改环境变量后需 **Redeploy** 才会生效

点击 **Deploy**，等待 1～3 分钟。

---

## 第 5 步：配置 Supabase 允许 Vercel 域名

部署成功后 Vercel 会给出地址，例如：

`https://mentor-portal-xxx.vercel.app`

### 5.1 设置 Site URL

1. Supabase → **Authentication** → **URL Configuration**
2. **Site URL** 改为你的 Vercel 地址（或自定义域名）  
   例：`https://mentor-portal-xxx.vercel.app`

### 5.2 添加 Redirect URLs

在同一页面 **Redirect URLs** 中添加：

```
https://mentor-portal-xxx.vercel.app/**
http://localhost:5173/**
http://localhost:5174/**
```

（把 `mentor-portal-xxx` 换成你的实际子域名；本地端口用于开发。）

保存。

---

## 第 6 步：上线验收

在浏览器访问（替换为你的 Vercel 域名）：

| 地址 | 检查项 |
|------|--------|
| `/cv` | 显示已发布导师，工具栏为「数据库同步」 |
| `/cv/导师UUID` | 指定导师 CV 正常 |
| `/admin/login` | 能打开登录页（非 localhost 直连报错） |
| 登录 → 编辑导师 | 能保存、上传 PDF |
| 修改内容后刷新 `/cv` | 数据已更新 |

**SPA 路由：** 直接访问 `/admin/login` 不应 404（由 `vercel.json` 的 rewrites 处理）。

---

## 第 7 步（可选）：绑定自定义域名

1. Vercel 项目 → **Settings → Domains**
2. 添加你的域名（如 `mentors.example.com`）
3. 按 Vercel 提示在域名 DNS 添加 CNAME 记录
4. 回到 Supabase **URL Configuration**，把 **Site URL** 和 **Redirect URLs** 改为新域名

---

## 日常更新

### 只改导师内容（文字、图片、PDF）

→ 登录线上 `/admin/login` 编辑即可，**无需重新部署**。

### 改代码（版式、字数规则、功能）

```powershell
git add .
git commit -m "描述你的修改"
git push
```

Vercel 会自动重新构建并发布。

---

## 常见问题

| 现象 | 处理 |
|------|------|
| 线上 CV 仍是示例数据 | 检查 Vercel 环境变量是否配置；Redeploy |
| `/admin/login` 404 | 确认仓库含 `vercel.json` 并已重新部署 |
| 登录失败 | Supabase Site URL / Redirect URLs 是否包含 Vercel 域名 |
| 保存 403 | `admin_users` 是否包含当前登录用户 UUID |
| 构建失败 | 本地先 `npm run build`，根据报错修复后再 push |

---

## 项目内相关文件

| 文件 | 作用 |
|------|------|
| `vercel.json` | Vercel 构建与 SPA 路由回退 |
| `.env.example` | 环境变量模板 |
| `docs/SUPABASE_SETUP.md` | Supabase 初始化 |
| `scripts/check-env.mjs` | 本地检查 `.env` |
