import { CV_LIMITS } from '../config/cvLimits'
import type { CVAdmittedSchool, CVEntry, CVPortfolioItem, CVProfile } from '../types/cv'

function trim(value: string | undefined | null, max: number): string {
  if (!value) return ''
  return value.length <= max ? value : value.slice(0, max)
}

function truncateEntry(entry: CVEntry): CVEntry {
  const { maxBullets, bullet } = CV_LIMITS.timeline
  const bullets = (entry.bullets ?? [])
    .map((b) => trim(b, bullet))
    .filter(Boolean)
    .slice(0, maxBullets)

  return {
    period: trim(entry.period, CV_LIMITS.timeline.period),
    title: trim(entry.title, CV_LIMITS.timeline.title),
    subtitle: entry.subtitle ? trim(entry.subtitle, CV_LIMITS.timeline.subtitle) : undefined,
    description: entry.description
      ? trim(entry.description, CV_LIMITS.timeline.description)
      : undefined,
    bullets: bullets.length > 0 ? bullets : undefined,
  }
}

function truncateEntries(entries: CVEntry[]): CVEntry[] {
  return entries.slice(0, CV_LIMITS.timeline.maxEntries).map(truncateEntry)
}

function truncatePortfolio(items: CVPortfolioItem[]): CVPortfolioItem[] {
  if (!items.length) return items
  const item = items[0]
  return [
    {
      ...item,
      title: trim(item.title, CV_LIMITS.portfolio.title),
      description: item.description
        ? trim(item.description, CV_LIMITS.portfolio.description)
        : undefined,
      pages: item.pages.slice(0, 6),
    },
  ]
}

/** 前端展示：按 A4 容量截断，避免历史超长数据撑破版式 */
export function truncateCVProfile(profile: CVProfile): CVProfile {
  const L = CV_LIMITS
  const S = L.admittedSchools

  return {
    ...profile,
    name: trim(profile.name, L.name),
    title: profile.title ? trim(profile.title, L.title) : profile.title,
    phone: profile.phone ? trim(profile.phone, L.phone) : profile.phone,
    email: profile.email ? trim(profile.email, L.email) : profile.email,
    location: profile.location ? trim(profile.location, L.location) : profile.location,
    summary: profile.summary ? trim(profile.summary, L.summary) : profile.summary,
    basics: {
      school: trim(profile.basics.school, L.shortText),
      major: trim(profile.basics.major, L.shortText),
      teaching_years: trim(profile.basics.teaching_years, L.shortText),
      languages: trim(profile.basics.languages, L.shortText),
    },
    work_experience: truncateEntries(profile.work_experience),
    education: truncateEntries(profile.education),
    projects: truncateEntries(profile.projects),
    admitted_schools: profile.admitted_schools
      .slice(0, S.maxCount)
      .map(
        (school): CVAdmittedSchool => ({
          name: trim(school.name, S.name),
          abbr: school.abbr ? trim(school.abbr, S.abbr) : school.abbr,
          logo_url: school.logo_url,
        }),
      ),
    portfolio: truncatePortfolio(profile.portfolio),
  }
}
