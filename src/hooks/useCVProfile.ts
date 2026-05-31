import { useCallback, useEffect, useState } from 'react'
import { mockCVProfile } from '../data/cvMock'
import { mapMentorToCVProfile } from '../lib/cv'
import { truncateCVProfile } from '../lib/cvTruncate'
import {
  fetchFirstPublishedMentor,
  fetchMentorById,
  subscribeMentors,
} from '../lib/mentors'
import { isSupabaseConfigured } from '../lib/supabase'
import type { CVProfile } from '../types/cv'

interface UseCVProfileResult {
  profile: CVProfile | null
  loading: boolean
  error: string | null
  usingMock: boolean
  reload: () => void
}

export function useCVProfile(mentorId?: string): UseCVProfileResult {
  const [profile, setProfile] = useState<CVProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [usingMock, setUsingMock] = useState(false)

  const load = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setProfile(truncateCVProfile(mockCVProfile))
      setUsingMock(true)
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)
    setUsingMock(false)

    try {
      const mentor = mentorId
        ? await fetchMentorById(mentorId, true)
        : await fetchFirstPublishedMentor()

      if (!mentor) {
        setProfile(truncateCVProfile(mockCVProfile))
        setUsingMock(true)
        setError(mentorId ? '未找到该导师或尚未发布，当前展示示例数据' : '暂无已发布导师，当前展示示例数据')
        return
      }

      setProfile(truncateCVProfile(mapMentorToCVProfile(mentor)))
    } catch (e) {
      setProfile(truncateCVProfile(mockCVProfile))
      setUsingMock(true)
      setError(e instanceof Error ? e.message : '加载失败，当前展示示例数据')
    } finally {
      setLoading(false)
    }
  }, [mentorId])

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    if (!isSupabaseConfigured()) return
    return subscribeMentors(() => {
      void load()
    })
  }, [load])

  return { profile, loading, error, usingMock, reload: load }
}
