import { useCallback, useEffect, useMemo, useState } from 'react'
import { MentorGrid } from '../../components/mentors/MentorGrid'
import { MentorPreviewPanel } from '../../components/mentors/MentorPreviewPanel'
import { GRID_PAGE_SIZE, SITE_COPY } from '../../config/site'
import { useConsultation } from '../../context/ConsultationContext'
import { usePublishedMentors } from '../../hooks/useMentors'
import type { Mentor } from '../../types/mentor'

function buildGridSlots(mentors: Mentor[]): (Mentor | null)[] {
  const slots: (Mentor | null)[] = mentors.slice(0, GRID_PAGE_SIZE)
  while (slots.length < GRID_PAGE_SIZE) slots.push(null)
  return slots
}

export default function MentorsListPage() {
  const { mentors, loading, error } = usePublishedMentors()
  const { openConsultation } = useConsultation()
  const [page, setPage] = useState(0)
  const [active, setActive] = useState<Mentor | null>(null)
  const [isTouch, setIsTouch] = useState(false)

  const pageCount = Math.max(1, Math.ceil(mentors.length / GRID_PAGE_SIZE))

  const pageMentors = useMemo(() => {
    const start = page * GRID_PAGE_SIZE
    return mentors.slice(start, start + GRID_PAGE_SIZE)
  }, [mentors, page])

  const gridSlots = useMemo(() => buildGridSlots(pageMentors), [pageMentors])

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches)
  }, [])

  useEffect(() => {
    if (pageMentors.length > 0) {
      setActive((prev) => {
        if (prev && pageMentors.some((m) => m.id === prev.id)) return prev
        return pageMentors[0]
      })
    } else {
      setActive(null)
    }
  }, [pageMentors])

  const handleAsk = useCallback(() => {
    if (!active) return
    openConsultation({
      mentorId: active.id,
      mentorName: active.name,
      source: 'list_preview',
    })
  }, [active, openConsultation])

  const handleGridActivate = useCallback((mentor: Mentor) => {
    setActive(mentor)
  }, [])

  if (loading) return <div className="page-state">加载中…</div>
  if (error) return <div className="page-state page-state--error">{error}</div>
  if (mentors.length === 0) {
    return <div className="page-state">{SITE_COPY.mentorsList.empty}</div>
  }

  return (
    <div className="mentors-list-page">
      <header className="page-hero">
        <h1>{SITE_COPY.mentorsList.pageTitle}</h1>
        <p>{SITE_COPY.mentorsList.pageSubtitle}</p>
        {isTouch && (
          <p className="hint-mobile">{SITE_COPY.mentorsList.previewPlaceholderMobile}</p>
        )}
      </header>

      <div className="mentors-layout">
        <MentorPreviewPanel mentor={active} onAsk={handleAsk} />
        <div className="mentors-grid-column">
          <MentorGrid
            slots={gridSlots}
            activeId={active?.id ?? null}
            onSelect={setActive}
            onActivate={handleGridActivate}
          />
          {pageCount > 1 && (
            <div className="pagination">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                上一页
              </button>
              <span>
                {page + 1} / {pageCount}
              </span>
              <button
                type="button"
                disabled={page >= pageCount - 1}
                onClick={() => setPage((p) => p + 1)}
              >
                下一页
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
