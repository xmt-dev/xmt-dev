import type {
  CVBasics,
  CVEntry,
  CVPortfolioItem,
} from '../types/cv'

export interface AdmittedSchool {
  /** 中文校名（与 name 二选一或同时填） */
  name_zh: string
  name?: string
  logo_url?: string
  abbr?: string
}

export interface Mentor {
  id: string
  name: string
  school: string | null
  major: string | null
  highlight: string | null
  bio: string | null
  professional_insight: string | null
  recommended_books: string[]
  admitted_schools: AdmittedSchool[]
  avatar_url: string | null
  title: string | null
  phone: string | null
  email: string | null
  location: string | null
  summary: string | null
  basics: CVBasics
  education: CVEntry[]
  work_experience: CVEntry[]
  projects: CVEntry[]
  portfolio: CVPortfolioItem[]
  sort_order: number
  is_published: boolean
  created_at: string
  updated_at: string
}

export type MentorFormData = Omit<
  Mentor,
  'id' | 'created_at' | 'updated_at'
> & { id?: string }

export const emptyMentorForm = (): MentorFormData => ({
  name: '',
  school: '',
  major: '',
  highlight: '',
  bio: '',
  professional_insight: '',
  recommended_books: [],
  admitted_schools: [],
  avatar_url: null,
  title: '',
  phone: '',
  email: '',
  location: '',
  summary: '',
  basics: {
    school: '',
    major: '',
    teaching_years: '',
    languages: '',
  },
  education: [],
  work_experience: [],
  projects: [],
  portfolio: [],
  sort_order: 0,
  is_published: false,
})

export const emptyCVEntry = (): CVEntry => ({
  period: '',
  title: '',
  subtitle: '',
  description: '',
  bullets: [],
})

export const emptyPortfolioItem = (): CVPortfolioItem => ({
  title: '',
  description: '',
  file_url: '',
  pages: [],
})

export const emptyAdmittedSchool = (): AdmittedSchool => ({
  name_zh: '',
  name: '',
  logo_url: '',
  abbr: '',
})
