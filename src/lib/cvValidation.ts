import { CV_LIMITS } from '../config/cvLimits'
import type { CVEntry, CVProfile } from '../types/cv'
import type { MentorFormData } from '../types/mentor'

function overLimit(label: string, len: number, max: number): string | null {
  if (len > max) return `「${label}」超出 ${max} 字（当前 ${len} 字）`
  return null
}

function validateTimelineSection(
  sectionLabel: string,
  entries: CVEntry[],
): string[] {
  const errors: string[] = []
  const { maxEntries, period, title, subtitle, description, maxBullets, bullet } =
    CV_LIMITS.timeline

  if (entries.length > maxEntries) {
    errors.push(`「${sectionLabel}」最多 ${maxEntries} 条（当前 ${entries.length} 条）`)
  }

  entries.forEach((entry, i) => {
    const n = i + 1
    const checks: [string, string | undefined, number][] = [
      [`${sectionLabel} 条目${n} 时间`, entry.period, period],
      [`${sectionLabel} 条目${n} 标题`, entry.title, title],
      [`${sectionLabel} 条目${n} 副标题`, entry.subtitle, subtitle],
      [`${sectionLabel} 条目${n} 补充说明`, entry.description, description],
    ]
    for (const [label, value, max] of checks) {
      const err = overLimit(label, (value ?? '').length, max)
      if (err) errors.push(err)
    }
    const bullets = entry.bullets ?? []
    if (bullets.length > maxBullets) {
      errors.push(`「${sectionLabel} 条目${n} 要点」最多 ${maxBullets} 条`)
    }
    bullets.forEach((b, j) => {
      const err = overLimit(`${sectionLabel} 条目${n} 要点${j + 1}`, b.length, bullet)
      if (err) errors.push(err)
    })
  })

  return errors
}

export function collectMentorCVFormErrors(form: MentorFormData): string[] {
  const errors: string[] = []
  const L = CV_LIMITS

  const simple: [string, string | null | undefined, number][] = [
    ['姓名', form.name, L.name],
    ['方向 / 头衔', form.title, L.title],
    ['个人简历', form.summary, L.summary],
    ['学校', form.school, L.shortText],
    ['专业', form.major, L.shortText],
    ['主要成就', form.highlight, L.highlight],
    ['电话', form.phone, L.phone],
    ['邮箱', form.email, L.email],
    ['城市', form.location, L.location],
    ['毕业院校', form.basics.school, L.shortText],
    ['专业方向', form.basics.major, L.shortText],
    ['教学经验', form.basics.teaching_years, L.shortText],
    ['授课语种', form.basics.languages, L.shortText],
  ]

  for (const [label, value, max] of simple) {
    const err = overLimit(label, (value ?? '').trim().length, max)
    if (err) errors.push(err)
  }

  errors.push(...validateTimelineSection('工作经验', form.work_experience))
  errors.push(...validateTimelineSection('教育背景', form.education))
  errors.push(...validateTimelineSection('项目经验', form.projects))

  if (form.admitted_schools.length > L.admittedSchools.maxCount) {
    errors.push(
      `「学生录取院校」最多 ${L.admittedSchools.maxCount} 所（当前 ${form.admitted_schools.length} 所）`,
    )
  }
  form.admitted_schools.forEach((s, i) => {
    const name = s.name_zh || s.name || ''
    const nameErr = overLimit(`录取院校${i + 1} 校名`, name.length, L.admittedSchools.name)
    if (nameErr) errors.push(nameErr)
    const abbrErr = overLimit(`录取院校${i + 1} 缩写`, (s.abbr ?? '').length, L.admittedSchools.abbr)
    if (abbrErr) errors.push(abbrErr)
  })

  const portfolio = form.portfolio[0]
  if (portfolio) {
    const titleErr = overLimit('作品集标题', portfolio.title.length, L.portfolio.title)
    if (titleErr) errors.push(titleErr)
    const descErr = overLimit(
      '作品集说明',
      (portfolio.description ?? '').length,
      L.portfolio.description,
    )
    if (descErr) errors.push(descErr)
  }

  return errors
}

export function validateMentorCVForm(
  form: MentorFormData,
): { ok: true } | { ok: false; message: string } {
  const errors = collectMentorCVFormErrors(form)
  if (errors.length > 0) return { ok: false, message: errors[0] }
  return { ok: true }
}

/** 前端 CV 预览：检查是否超出 A4 建议容量 */
export function getCVProfileWarnings(profile: CVProfile): string[] {
  const formLike: MentorFormData = {
    name: profile.name,
    school: profile.basics.school,
    major: profile.basics.major,
    highlight: '',
    bio: null,
    professional_insight: null,
    recommended_books: [],
    admitted_schools: profile.admitted_schools.map((s) => ({
      name: s.name,
      name_zh: s.name,
      logo_url: s.logo_url,
      abbr: s.abbr,
    })),
    avatar_url: profile.avatar_url,
    title: profile.title ?? null,
    phone: profile.phone ?? null,
    email: profile.email ?? null,
    location: profile.location ?? null,
    summary: profile.summary,
    basics: profile.basics,
    education: profile.education,
    work_experience: profile.work_experience,
    projects: profile.projects,
    portfolio: profile.portfolio,
    sort_order: 0,
    is_published: true,
  }
  return collectMentorCVFormErrors(formLike)
}
