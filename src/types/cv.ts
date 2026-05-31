/** 后续由 Supabase 返回的同结构数据（标题见 config/cvSections.ts） */
export interface CVEntry {
  period: string
  title: string
  subtitle?: string
  description?: string
  bullets?: string[]
}

export interface CVBasics {
  school: string
  major: string
  teaching_years: string
  languages: string
}

export interface CVPortfolioItem {
  title: string
  description?: string
  /** 完整 PDF 链接 */
  file_url?: string
  /** 拆分后的页面预览图 */
  pages: string[]
}

export interface CVAdmittedSchool {
  name: string
  logo_url: string
  abbr?: string
}

export interface CVProfile {
  avatar_url: string | null
  name: string
  title: string
  email?: string
  phone?: string
  location?: string
  summary: string
  basics: CVBasics
  education: CVEntry[]
  work_experience: CVEntry[]
  projects: CVEntry[]
  admitted_schools: CVAdmittedSchool[]
  portfolio: CVPortfolioItem[]
}