import { Link } from 'react-router-dom'
import { SITE_COPY } from '../../config/site'
import type { Mentor } from '../../types/mentor'

interface Props {
  mentor: Mentor | null
  onAsk: () => void
}

export function MentorPreviewPanel({ mentor, onAsk }: Props) {
  if (!mentor) {
    return (
      <div className="preview-panel preview-panel--empty" aria-live="polite">
        <p>{SITE_COPY.mentorsList.previewPlaceholder}</p>
      </div>
    )
  }

  return (
    <article className="preview-panel" aria-live="polite">
      <div className="preview-photo-wrap">
        {mentor.avatar_url ? (
          <img src={mentor.avatar_url} alt={mentor.name} className="preview-photo" />
        ) : (
          <div className="preview-photo preview-photo--placeholder" />
        )}
        <div className="preview-overlay">
          <h2 className="preview-name">{mentor.name}</h2>
          {mentor.school && (
            <p>
              <span className="label">{SITE_COPY.mentorsList.schoolLabel}</span>
              {mentor.school}
            </p>
          )}
          {mentor.major && (
            <p>
              <span className="label">{SITE_COPY.mentorsList.majorLabel}</span>
              {mentor.major}
            </p>
          )}
          {mentor.highlight && (
            <p>
              <span className="label">{SITE_COPY.mentorsList.highlightLabel}</span>
              {mentor.highlight}
            </p>
          )}
          <div className="preview-actions">
            <Link to={`/mentors/${mentor.id}`} className="btn btn-ghost">
              {SITE_COPY.mentorsList.learnMore}
            </Link>
            <button type="button" className="btn btn-primary" onClick={onAsk}>
              {SITE_COPY.mentorsList.askMentor}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
