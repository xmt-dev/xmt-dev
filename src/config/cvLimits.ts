/** A4 单页 CV 各栏字数/条数上限（后台校验与前端展示截断共用） */
export const CV_LIMITS = {
  name: 8,
  title: 22,
  summary: 160,
  /** 列表区学校 / 专业 / 基础信息单项（双栏窄格） */
  shortText: 22,
  highlight: 56,
  phone: 18,
  email: 36,
  location: 10,
  timeline: {
    maxEntries: 3,
    period: 12,
    title: 22,
    subtitle: 20,
    description: 40,
    maxBullets: 3,
    bullet: 32,
  },
  admittedSchools: {
    maxCount: 6,
    name: 10,
    abbr: 8,
  },
  portfolio: {
    title: 36,
    description: 26,
  },
} as const

export type CVLimits = typeof CV_LIMITS

/** 前端 CSS 行数兜底（与字数上限配合，略宽于后台硬限制） */
export const CV_DISPLAY_CLAMP = {
  summaryLines: 5,
  timelineTitleLines: 2,
  timelineSubtitleLines: 1,
  timelineDescLines: 2,
  bulletLines: 1,
  basicValueLines: 2,
  schoolNameLines: 2,
} as const
