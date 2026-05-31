# CV 单页：固定标题 vs 后端可变内容

## 固定不可改（前端写死）

| 类型 | 内容 |
|------|------|
| 页面尺寸 | A4：210mm × 297mm，单页 `overflow: hidden` |
| 字号行距 | 正文 9.5pt，行高 1.55（与 cv.html 一致） |
| 板块标题 | 个人简历、基础信息、教育履历、专业技能、工作经验、学生录取院校、导师作品集 |
| 基础信息子标签 | 毕业院校、专业方向、教学经验、授课语种 |

定义位置：`src/config/cvSections.ts`（React）、`preview/cv.html` 内 `TITLES`（静态预览）

## 后端可随时修改

| 字段 | 说明 |
|------|------|
| `avatar_url` | 头像 |
| `name`, `title`, `phone`, `email`, `location` | 页眉 |
| `summary` | 个人简历正文 |
| `basics.school/major/teaching_years/languages` | 基础信息四项取值 |
| `education[]` | 教育履历 |
| `skills[]` | 专业技能 |
| `work_experience[]` | 工作经验 |
| `admitted_schools[]` | 学生录取院校（展示为「 · 」分隔） |
| `portfolio[]` | 导师作品集 `{ title, description? }` |

## 排版说明

- 2×3 网格均分正文区，撑满一页，避免底部留白
- 内容过多时区域内裁剪；运营侧宜控制每条字数以保证单页完整可见
