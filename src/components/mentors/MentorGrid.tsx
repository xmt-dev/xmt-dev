import type { Mentor } from '../../types/mentor'

interface Props {
  slots: (Mentor | null)[]
  activeId: string | null
  onSelect: (mentor: Mentor) => void
  onActivate: (mentor: Mentor) => void
}

export function MentorGrid({ slots, activeId, onSelect, onActivate }: Props) {
  return (
    <div className="mentor-grid" role="list">
      {slots.map((mentor, index) => {
        if (!mentor) {
          return <div key={`empty-${index}`} className="grid-cell grid-cell--empty" aria-hidden />
        }

        const isActive = mentor.id === activeId

        return (
          <button
            key={mentor.id}
            type="button"
            role="listitem"
            className={`grid-cell ${isActive ? 'grid-cell--active' : ''}`}
            onMouseEnter={() => onSelect(mentor)}
            onFocus={() => onSelect(mentor)}
            onClick={() => onActivate(mentor)}
            aria-label={mentor.name}
            aria-current={isActive ? 'true' : undefined}
          >
            {mentor.avatar_url ? (
              <img src={mentor.avatar_url} alt="" />
            ) : (
              <div className="grid-cell-placeholder" />
            )}
            <span className="grid-cell-name">{mentor.name}</span>
          </button>
        )
      })}
    </div>
  )
}
