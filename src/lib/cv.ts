import type {
  CVAdmittedSchool,
  CVBasics,
  CVEntry,
  CVPortfolioItem,
  CVProfile,
} from '../types/cv'
import type { AdmittedSchool, Mentor } from '../types/mentor'

const emptyBasics = (): CVBasics => ({
  school: '',
  major: '',
  teaching_years: '',
  languages: '',
})

export function parseCVEntries(raw: unknown): CVEntry[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> => item != null && typeof item === 'object')
    .map((item) => ({
      period: String(item.period ?? ''),
      title: String(item.title ?? ''),
      subtitle: item.subtitle != null ? String(item.subtitle) : undefined,
      description: item.description != null ? String(item.description) : undefined,
      bullets: Array.isArray(item.bullets)
        ? item.bullets.map(String).filter(Boolean)
        : undefined,
    }))
    .filter((e) => e.period.trim() || e.title.trim())
}

export function parseCVBasics(raw: unknown, fallback?: { school?: string; major?: string }): CVBasics {
  if (raw == null || typeof raw !== 'object') {
    return {
      ...emptyBasics(),
      school: fallback?.school ?? '',
      major: fallback?.major ?? '',
    }
  }
  const o = raw as Record<string, unknown>
  return {
    school: String(o.school ?? fallback?.school ?? ''),
    major: String(o.major ?? fallback?.major ?? ''),
    teaching_years: String(o.teaching_years ?? ''),
    languages: String(o.languages ?? ''),
  }
}

export function parseCVPortfolio(raw: unknown): CVPortfolioItem[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> => item != null && typeof item === 'object')
    .map((item) => ({
      title: String(item.title ?? ''),
      description: item.description != null ? String(item.description) : undefined,
      file_url: item.file_url != null ? String(item.file_url) : undefined,
      pages: Array.isArray(item.pages) ? item.pages.map(String).filter(Boolean) : [],
    }))
    .filter((p) => p.title.trim())
}

export function parseAdmittedSchoolsForCV(raw: unknown): CVAdmittedSchool[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> => item != null && typeof item === 'object')
    .map((item) => {
      const name = String(item.name ?? item.name_zh ?? '').trim()
      return {
        name,
        logo_url: item.logo_url ? String(item.logo_url) : '',
        abbr: item.abbr != null ? String(item.abbr) : undefined,
      }
    })
    .filter((s) => s.name)
}

export function mapMentorToCVProfile(mentor: Mentor): CVProfile {
  return {
    avatar_url: mentor.avatar_url,
    name: mentor.name,
    title: mentor.title ?? '',
    email: mentor.email ?? undefined,
    phone: mentor.phone ?? undefined,
    location: mentor.location ?? undefined,
    summary: mentor.summary ?? mentor.bio ?? '',
    basics: parseCVBasics(mentor.basics, {
      school: mentor.school ?? '',
      major: mentor.major ?? '',
    }),
    education: mentor.education,
    work_experience: mentor.work_experience,
    projects: mentor.projects,
    admitted_schools: mentor.admitted_schools.map((s) => ({
      name: s.name || s.name_zh,
      logo_url: s.logo_url ?? '',
      abbr: s.abbr,
    })),
    portfolio: mentor.portfolio,
  }
}

export function admittedSchoolsToForm(rows: AdmittedSchool[]): AdmittedSchool[] {
  return rows.map((s) => ({
    name: s.name || s.name_zh || '',
    name_zh: s.name_zh || s.name || '',
    logo_url: s.logo_url,
    abbr: s.abbr,
  }))
}
