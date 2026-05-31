import {
  parseAdmittedSchoolsForCV,
  parseCVBasics,
  parseCVEntries,
  parseCVPortfolio,
} from './cv'
import type { AdmittedSchool, Mentor, MentorFormData } from '../types/mentor'
import { isSupabaseConfigured, supabase } from './supabase'

function parseAdmittedSchools(raw: unknown): AdmittedSchool[] {
  return parseAdmittedSchoolsForCV(raw).map((s) => ({
    name: s.name,
    name_zh: s.name,
    logo_url: s.logo_url || undefined,
    abbr: s.abbr,
  }))
}

export function mapMentor(row: Record<string, unknown>): Mentor {
  const school = row.school != null ? String(row.school) : null
  const major = row.major != null ? String(row.major) : null

  return {
    id: String(row.id),
    name: String(row.name ?? ''),
    school,
    major,
    highlight: row.highlight != null ? String(row.highlight) : null,
    bio: row.bio != null ? String(row.bio) : null,
    professional_insight:
      row.professional_insight != null ? String(row.professional_insight) : null,
    recommended_books: Array.isArray(row.recommended_books)
      ? row.recommended_books.map(String)
      : [],
    admitted_schools: parseAdmittedSchools(row.admitted_schools),
    avatar_url: row.avatar_url != null ? String(row.avatar_url) : null,
    title: row.title != null ? String(row.title) : null,
    phone: row.phone != null ? String(row.phone) : null,
    email: row.email != null ? String(row.email) : null,
    location: row.location != null ? String(row.location) : null,
    summary: row.summary != null ? String(row.summary) : null,
    basics: parseCVBasics(row.basics, {
      school: school ?? undefined,
      major: major ?? undefined,
    }),
    education: parseCVEntries(row.education),
    work_experience: parseCVEntries(row.work_experience),
    projects: parseCVEntries(row.projects),
    portfolio: parseCVPortfolio(row.portfolio),
    sort_order: Number(row.sort_order ?? 0),
    is_published: Boolean(row.is_published),
    created_at: String(row.created_at ?? ''),
    updated_at: String(row.updated_at ?? ''),
  }
}

function mentorToPayload(form: MentorFormData) {
  return {
    name: form.name.trim(),
    school: form.school?.trim() || null,
    major: form.major?.trim() || null,
    highlight: form.highlight?.trim() || null,
    bio: form.bio?.trim() || null,
    professional_insight: form.professional_insight?.trim() || null,
    recommended_books: form.recommended_books.filter(Boolean),
    admitted_schools: form.admitted_schools.map((s) => ({
      name: (s.name || s.name_zh || '').trim(),
      name_zh: (s.name_zh || s.name || '').trim(),
      logo_url: s.logo_url?.trim() || null,
      abbr: s.abbr?.trim() || null,
    })),
    avatar_url: form.avatar_url,
    title: form.title?.trim() || null,
    phone: form.phone?.trim() || null,
    email: form.email?.trim() || null,
    location: form.location?.trim() || null,
    summary: form.summary?.trim() || null,
    basics: form.basics,
    education: form.education,
    work_experience: form.work_experience,
    projects: form.projects,
    portfolio: form.portfolio,
    sort_order: form.sort_order,
    is_published: form.is_published,
  }
}

export async function fetchPublishedMentors(): Promise<Mentor[]> {
  if (!isSupabaseConfigured()) return []
  const { data, error } = await supabase
    .from('mentors')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })

  if (error) throw error
  return (data ?? []).map(mapMentor)
}

export async function fetchAllMentors(): Promise<Mentor[]> {
  if (!isSupabaseConfigured()) return []
  const { data, error } = await supabase
    .from('mentors')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return (data ?? []).map(mapMentor)
}

export async function fetchMentorById(id: string, publishedOnly = true): Promise<Mentor | null> {
  if (!isSupabaseConfigured()) return null
  let query = supabase.from('mentors').select('*').eq('id', id)
  if (publishedOnly) query = query.eq('is_published', true)

  const { data, error } = await query.maybeSingle()
  if (error) throw error
  return data ? mapMentor(data) : null
}

export async function fetchFirstPublishedMentor(): Promise<Mentor | null> {
  if (!isSupabaseConfigured()) return null
  const { data, error } = await supabase
    .from('mentors')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error) throw error
  return data ? mapMentor(data) : null
}

export async function upsertMentor(form: MentorFormData): Promise<Mentor> {
  if (!isSupabaseConfigured()) {
    throw new Error('请先配置 .env 中的 Supabase 连接信息')
  }
  const payload = mentorToPayload(form)

  if (form.id) {
    const { data, error } = await supabase
      .from('mentors')
      .update(payload)
      .eq('id', form.id)
      .select()
      .single()
    if (error) throw error
    return mapMentor(data)
  }

  const { data, error } = await supabase.from('mentors').insert(payload).select().single()
  if (error) throw error
  return mapMentor(data)
}

export async function deleteMentor(id: string): Promise<void> {
  const { error } = await supabase.from('mentors').delete().eq('id', id)
  if (error) throw error
}

export function subscribeMentors(onChange: () => void): () => void {
  if (!isSupabaseConfigured()) return () => {}
  const channel = supabase
    .channel('mentors-realtime')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'mentors' },
      () => onChange(),
    )
    .subscribe()

  return () => {
    void supabase.removeChannel(channel)
  }
}