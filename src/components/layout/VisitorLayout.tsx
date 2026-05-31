import { Link, Outlet } from 'react-router-dom'
import { ConsultationModal } from '../consultation/ConsultationModal'
import { FloatingConsultButton } from '../consultation/FloatingConsultButton'
import { useConsultation } from '../../context/ConsultationContext'
import { SITE_COPY } from '../../config/site'

export function VisitorLayout() {
  const { openConsultation } = useConsultation()

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/mentors" className="brand">
          {SITE_COPY.brand}
        </Link>
        <nav className="site-nav">
          <Link to="/mentors">{SITE_COPY.nav.mentors}</Link>
          <Link to="/cv">导师 CV</Link>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <FloatingConsultButton onClick={() => openConsultation({ source: 'global' })} />
      <ConsultationModal />
    </div>
  )
}
