# 导师信息门户（React + Supabase）

访客端（导师列表 / 详情 / CV 简历）+ 管理端（导师 CRUD、CV 全字段编辑、文件上传）。

## 快速开始

```bash
npm install
cp .env.example .env
# 填写 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY
npm run dev
```

浏览器打开：**http://localhost:5173/cv**

## Supabase 初始化（按顺序）

1. SQL Editor 执行 `supabase/schema.sql`（新库）
2. 若表已存在，再执行 `supabase/migration_cv_fields.sql`（补 CV 字段）
3. Authentication 创建管理员 → 将 UUID 插入 `admin_users`
4. Storage 创建 bucket：
   - `mentor-avatars`（公开读）
   - `mentor-portfolios`（公开读）
5. 执行 `supabase/storage-policies.sql` 与 `supabase/storage-portfolio-policies.sql`
6. Database → Replication：为 `mentors` 启用 **Realtime**
7. （可选）执行 `supabase/seed.example.sql` 导入示例导师

## 路由

| 路径 | 说明 |
|------|------|
| `/cv` | 第一位已发布导师的 CV（无数据则示例） |
| `/cv/:mentorId` | 指定导师 CV |
| `/mentors` | 12 宫格列表 |
| `/mentors/:id` | 导师详情 |
| `/admin/login` | 管理登录 |
| `/admin/mentors` | 导师列表 |
| `/admin/mentors/new` | 新增 |
| `/admin/mentors/:id/edit` | 编辑（含 CV 全字段） |

## 固定 vs 可变

### 前端固定（发版才改）

- A4 版式、区块大标题、基础信息子标签 → `src/config/cvSections.ts`
- 页面结构与样式 → `CVSheet.tsx` / `cv.css`

### 后台 / 数据库可变

| 区域 | 字段 |
|------|------|
| 页眉 | `avatar_url`, `name`, `title`, `phone`, `email`, `location` |
| 个人简历 | `summary` |
| 基础信息 | `basics` JSON |
| 教育 / 工作 / 项目 | `education`, `work_experience`, `projects` JSON 数组 |
| 录取院校 | `admitted_schools` JSON |
| 作品集 | `portfolio` JSON（PDF + 预览图 URLs） |
| 运营 | `is_published`, `sort_order` |

管理端保存后，CV 页通过 Realtime 自动刷新（已配置 Supabase 时）。

## 作品集上传流程

1. 后台保存导师基础信息（获得 `id`）
2. 在「导师作品集」上传 PDF → 写入 Storage → 自动填 `file_url`
3. 批量上传拆页 JPG/PNG → 自动追加到 `pages[]`
4. 前端 CV 展示前 6 页预览，链接打开完整 PDF

## 技术栈

Vite + React 19 + TypeScript + React Router 7 + Supabase

## 上线部署（Vercel）

完整步骤见 **[docs/VERCEL_DEPLOY.md](docs/VERCEL_DEPLOY.md)**。

简要流程：

1. 本地 `npm run build && npm run preview` 验证
2. 代码 push 到 GitHub
3. [Vercel](https://vercel.com) Import 项目
4. 配置环境变量 `VITE_SUPABASE_URL`、`VITE_SUPABASE_ANON_KEY`
5. Deploy 后在 Supabase Auth 填写 Vercel 域名（Site URL + Redirect URLs）

根目录 `vercel.json` 已配置 Vite 构建与 SPA 路由（`/admin/login` 等深链接不会 404）。
