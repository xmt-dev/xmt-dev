# Supabase 配置指南

按顺序完成以下步骤后，后台上传的数据会与前端 CV **实时同步**。

## 第一步：创建 Supabase 项目

1. 打开 [https://supabase.com](https://supabase.com) 注册并新建项目  
2. 进入 **Project Settings → API**，复制：
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

## 第二步：配置本地环境

```bash
copy .env.example .env
```

编辑 `.env`：

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...
```

验证：

```bash
npm run check:env
```

## 第三步：执行数据库脚本

Supabase Dashboard → **SQL Editor** → 粘贴并运行：

```
supabase/setup-all.sql
```

该脚本会创建：

- `mentors` 表（含全部 CV 字段）
- `admin_users` 表
- RLS 安全策略
- Storage bucket：`mentor-avatars`、`mentor-portfolios`
- Storage 上传/读取策略

## 第四步：创建管理员

1. **Authentication → Users → Add user**（邮箱 + 密码）  
2. 复制该用户的 **UUID**  
3. SQL Editor 执行：

```sql
insert into public.admin_users (user_id) values ('你的-UUID');
```

## 第五步：开启 Realtime

**Database → Replication** → 找到 `mentors` 表 → 开启 Realtime。

保存后，后台修改导师信息，前端 CV 页会自动刷新。

## 第六步：启动项目

```bash
npm install
npm run dev
```

| 地址 | 说明 |
|------|------|
| http://localhost:5173/cv | CV 预览（第一位已发布导师） |
| http://localhost:5173/admin/login | 后台登录 |
| http://localhost:5173/admin/setup | 配置检查清单 |

## 后台使用流程

1. 登录 → **新增导师** → 填写姓名、方向等 → **保存**  
2. 填写 CV 各区块（简介、基础信息、工作/教育/项目、录取院校）  
3. **上传头像**、**院校 Logo**  
4. **上传作品集 PDF** → 系统自动拆页并上传预览图  
5. 勾选 **已发布** → 保存  
6. 点击 **预览 CV** 或访问 `/cv/{导师id}`

## 作品集 PDF 拆页

### 方式 A：后台自动拆页（推荐）

在编辑页「导师作品集」上传 PDF，浏览器会使用 pdf.js：

1. 上传 PDF 到 Storage  
2. 逐页渲染为 JPG  
3. 上传预览图到 Storage  
4. 写入 `portfolio[].pages`

### 方式 B：本地脚本预处理

```bash
pip install pymupdf
python scripts/split_pdf.py "你的作品集.pdf" -o ./output/pages
```

再将生成的 JPG 在后台「补充上传预览图」中批量上传。

## 数据结构速查

| CV 区块 | 数据库字段 |
|---------|-----------|
| 页眉 | `name`, `title`, `phone`, `email`, `location`, `avatar_url` |
| 个人简历 | `summary` |
| 基础信息 | `basics` (JSON) |
| 工作经验 | `work_experience` (JSON 数组) |
| 教育背景 | `education` |
| 项目经验 | `projects` |
| 录取院校 | `admitted_schools` |
| 作品集 | `portfolio` → `{ title, file_url, pages[] }` |

## 常见问题

**Q: CV 仍显示示例数据？**  
A: 检查 `.env`、导师是否勾选「已发布」、`npm run check:env` 是否通过。

**Q: 上传失败？**  
A: 确认已执行 `setup-all.sql`、当前登录用户已在 `admin_users` 中。

**Q: 修改后 CV 不自动更新？**  
A: 确认 `mentors` 表已开启 Realtime，刷新页面后再试。
