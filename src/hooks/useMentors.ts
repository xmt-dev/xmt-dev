import { useCallback, useEffect, useState } from 'react'
import {
  fetchAllMentors,
  fetchPublishedMentors,
  subscribeMentors,
} from '../lib/mentors'
import type { Mentor } from '../types/mentor'

export function usePublishedMentors() {
  const [mentors, setMentors] = useState<Mentor[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setError(null)
      const data = await fetchPublishedMentors()
      setMentors(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
    return subscribeMentors(() => void load())
  }, [load])

  return { mentors, loading, error, reload: load }
}

export function useAllMentors() {
  const [mentors, setMentors] = useState<Mentor[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setError(null)
      const data = await fetchAllMentors()
      setMentors(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
    return subscribeMentors(() => void load())
  }, [load])

  return { mentors, loading, error, reload: load }
}
