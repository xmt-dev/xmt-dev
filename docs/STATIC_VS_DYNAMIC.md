# 静态布局 vs 动态数据对照表

## 永久不变（改 UI 需发版）

| 类别 | 位置 | 示例 |
|------|------|------|
| 文案标签 | `src/config/site.ts` | 「师资团队」「向 TA 提问」「导师简介」 |
| 页面骨架 | 各 Page / Component | 左预览 + 右 12 宫格；详情区块顺序 |
| 栅格规则 | `GRID_PAGE_SIZE = 12` | 每页 12 格，不足补空位 |
| 主题样式 | `src/styles/global.css` | 黑底、金色强调、圆角 |
| 咨询弹窗结构 | `ConsultationModal.tsx` | 表单字段、关于我们侧栏 |
| 路由路径 | `App.tsx` | `/mentors`、`/admin/mentors` |

## 随 Supabase 实时变更（管理端保存 → 访客端更新）

| 字段 | 表列 | 展示位置 |
|------|------|----------|
| 姓名 | `name` | 预览区、宫格、详情标题 |
| 学校 | `school` | 预览区、详情标签 |
| 专业 | `major` | 预览区、详情标签 |
| 主要成就 | `highlight` | 预览区、详情摘要 |
| 头像 | `avatar_url` | 预览大图、宫格缩略图、详情头像 |
| 简介 | `bio` | 详情「导师简介」区块（有则显示） |
| 录取院校 | `admitted_schools` | 详情 Logo 网格（有则显示） |
| 专业解读 | `professional_insight` | 详情区块（有则显示） |
| 推荐书目 | `recommended_books` | 详情列表（有则显示） |
| 排序 | `sort_order` | 列表顺序 |
| 发布状态 | `is_published` | 是否出现在访客端 |

## 半动态（结构固定，内容来自上下文）

| 元素 | 说明 |
|------|------|
| 咨询弹窗首行 | 有 `mentorName` 时显示「您正在咨询：XXX」 |
| 列表左侧预览 | 显示当前 hover/选中的导师，非固定人选 |
| 详情 section | 区块标题固定，无数据则不渲染该 section |
