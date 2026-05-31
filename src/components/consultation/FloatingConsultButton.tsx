import { SITE_COPY } from '../../config/site'

export function FloatingConsultButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="fab-consult"
      onClick={onClick}
      aria-label={SITE_COPY.consultation.fabLabel}
    >
      {SITE_COPY.consultation.fabLabel}
    </button>
  )
}
