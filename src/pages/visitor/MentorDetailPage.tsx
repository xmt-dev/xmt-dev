import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE_COPY } from '../../config/site'
import { useConsultation } from '../../context/ConsultationContext'
import { fetchMentorById, subscribeMentors } from '../../lib/mentors'
import type { Mentor } from '../../types/mentor'

export default function MentorDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { openConsultation } = useConsultation()
  const [mentor, setMentor] = useState<Mentor | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    const load = async () => {
      try {
        setError(null)
        const data = await fetchMentorById(id, true)
        setMentor(data)
      } catch (e) {
        setError(e instanceof Error ? e.message : '加载失败')
      } finally {
        setLoading(false)
      }
    }

    void load()
    return subscribeMentors(() => void load())
  }, [id])

  if (loading) return <div className="page-state">加载中…</div>
  if (error) return <div className="page-state page-state--error">{error}</div>
  if (!mentor) {
    return (
      <div className="page-state">
        <p>{SITE_COPY.mentorDetail.notFound}</p>
        <Link to="/mentors">{SITE_COPY.mentorDetail.backToList}</Link>
      </div>
    )
  }

  return (
    <div className="mentor-detail-page">
      <Link to="/mentors" className="back-link">
        ← {SITE_COPY.mentorDetail.backToList}
      </Link>

      <section className="detail-hero">
        <div className="detail-avatar-wrap">
          {mentor.avatar_url ? (
            <img src={mentor.avatar_url} alt={mentor.name} className="detail-avatar" />
          ) : (
            <div className="detail-avatar detail-avatar--placeholder" />
          )}
        </div>
        <div className="detail-hero-text">
          <h1>{mentor.name}</h1>
          <div className="detail-tags">
            {mentor.major && <span className="tag">{mentor.major}</span>}
            {mentor.school && <span className="tag tag--muted">{mentor.school}</span>}
          </div>
          {mentor.highlight && <p className="detail-highlight">{mentor.highlight}</p>}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              openConsultation({
                mentorId: mentor.id,
                mentorName: mentor.name,
                source: 'detail',
              })
            }
          >
            {SITE_COPY.mentorDetail.askMentor}
          </button>
        </div>
      </section>

      {mentor.bio && (
        <section className="detail-section">
          <h2>{SITE_COPY.mentorDetail.sectionBio}</h2>
          <div className="detail-prose">{mentor.bio.split('\n').map((p, i) => (
            <p key={i}>{p}</p>
          ))}</div>
        </section>
      )}

      {mentor.admitted_schools.length > 0 && (
        <section className="detail-section">
          <h2>{SITE_COPY.mentorDetail.sectionSchools}</h2>
          <div className="schools-grid">
            {mentor.admitted_schools.map((school, i) => (
              <div key={`${school.name_zh}-${i}`} className="school-card">
                <div className="school-logo-wrap">
                  {school.logo_url ? (
                    <img src={school.logo_url} alt="" />
                  ) : (
                    <span className="school-logo-fallback">{school.name_zh.charAt(0)}</span>
                  )}
                </div>
                <p>{school.name_zh}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {mentor.professional_insight && (
        <section className="detail-section">
          <h2>{SITE_COPY.mentorDetail.sectionInsight}</h2>
          <div className="detail-prose">{mentor.professional_insight.split('\n').map((p, i) => (
            <p key={i}>{p}</p>
          ))}</div>
        </section>
      )}

      {mentor.recommended_books.length > 0 && (
        <section className="detail-section">
          <h2>{SITE_COPY.mentorDetail.sectionBooks}</h2>
          <ul className="books-list">
            {mentor.recommended_books.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
