import { CV_SECTION_TITLES } from '../../config/cvSections'
import type { CVAdmittedSchool, CVEntry, CVPortfolioItem, CVProfile } from '../../types/cv'
import '../../styles/cv.css'

interface Props {
  data: CVProfile
}

function Timeline({ entries }: { entries: CVEntry[] }) {
  if (!entries.length) return null
  return (
    <ul className="cv-timeline">
      {entries.map((item, i) => (
        <li key={`${item.period}-${i}`} className="cv-timeline-item">
          <span className="cv-period">{item.period}</span>
          <div className="cv-timeline-body">
            <h4>{item.title}</h4>
            {item.subtitle && <p className="cv-subtitle">{item.subtitle}</p>}
            {item.description && <p className="cv-desc">{item.description}</p>}
            {item.bullets && item.bullets.length > 0 && (
              <ul className="cv-bullets">
                {item.bullets.map((b, j) => (
                  <li key={`${i}-${j}`}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

function SchoolBadge({ school }: { school: CVAdmittedSchool }) {
  return (
    <div className="cv-school-badge" title={school.name}>
      <div className="cv-school-badge__logo">
        <img
          src={school.logo_url}
          alt=""
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget
            img.style.display = 'none'
            const fallback = img.nextElementSibling
            if (fallback) (fallback as HTMLElement).style.display = 'flex'
          }}
        />
        <span className="cv-school-badge__fallback" aria-hidden>
          {school.abbr ?? school.name.slice(0, 3)}
        </span>
      </div>
      <span className="cv-school-badge__name">{school.name}</span>
    </div>
  )
}

function PortfolioWork({ item }: { item: CVPortfolioItem }) {
  return (
    <div className="cv-portfolio-work">
      <div className="cv-portfolio-work__meta">
        <div className="cv-portfolio-work__text">
          <strong>{item.title}</strong>
          {item.description && <span>{item.description}</span>}
        </div>
        {item.file_url && (
          <a
            className="cv-portfolio-work__link"
            href={item.file_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            查看完整 PDF（共 {item.pages.length} 页）
          </a>
        )}
      </div>
      <div className="cv-portfolio-pages">
        {item.pages.slice(0, 6).map((src, i) => (
          <div key={src} className="cv-portfolio-page">
            <img src={src} alt={`${item.title} 第 ${i + 1} 页`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  )
}

export function CVSheet({ data }: Props) {
  const L = CV_SECTION_TITLES.basicsLabels

  return (
    <article className="cv-sheet" aria-label={`${data.name} 的简历`}>
      <header className="cv-header">
        <div className="cv-avatar-wrap">
          {data.avatar_url ? (
            <img className="cv-avatar" src={data.avatar_url} alt={data.name} />
          ) : (
            <div className="cv-avatar cv-avatar--placeholder" aria-hidden />
          )}
        </div>
        <div className="cv-header-text">
          <h1 className="cv-name">{data.name}</h1>
          <p className="cv-title">{data.title}</p>
          <ul className="cv-contact">
            {data.phone && <li>{data.phone}</li>}
            {data.email && <li>{data.email}</li>}
            {data.location && <li>{data.location}</li>}
          </ul>
        </div>
      </header>

      <div className="cv-body">
        <section className="cv-section cv-section--summary">
          <h2 className="cv-section-title">{CV_SECTION_TITLES.summary}</h2>
          <p className="cv-summary">{data.summary}</p>
        </section>

        <div className="cv-grid">
          <section className="cv-section cv-cell">
            <h2 className="cv-section-title">{CV_SECTION_TITLES.basics}</h2>
            <dl className="cv-basics cv-basics--grid">
              <div className="cv-basic-row">
                <dt>{L.school}</dt>
                <dd>{data.basics.school}</dd>
              </div>
              <div className="cv-basic-row">
                <dt>{L.major}</dt>
                <dd>{data.basics.major}</dd>
              </div>
              <div className="cv-basic-row">
                <dt>{L.teaching}</dt>
                <dd>{data.basics.teaching_years}</dd>
              </div>
              <div className="cv-basic-row">
                <dt>{L.languages}</dt>
                <dd>{data.basics.languages}</dd>
              </div>
            </dl>
          </section>

          <section className="cv-section cv-cell">
            <h2 className="cv-section-title">{CV_SECTION_TITLES.work}</h2>
            <Timeline entries={data.work_experience} />
          </section>

          <section className="cv-section cv-cell">
            <h2 className="cv-section-title">{CV_SECTION_TITLES.education}</h2>
            <Timeline entries={data.education} />
          </section>

          <section className="cv-section cv-cell">
            <h2 className="cv-section-title">{CV_SECTION_TITLES.projects}</h2>
            <Timeline entries={data.projects} />
          </section>

          <section className="cv-section cv-cell cv-cell--full cv-section--schools">
            <h2 className="cv-section-title">{CV_SECTION_TITLES.admittedSchools}</h2>
            <div className="cv-school-badges">
              {data.admitted_schools.map((school) => (
                <SchoolBadge key={school.name} school={school} />
              ))}
            </div>
          </section>

          <section className="cv-section cv-cell cv-cell--full cv-section--portfolio">
            <h2 className="cv-section-title">{CV_SECTION_TITLES.portfolio}</h2>
            {data.portfolio[0] && <PortfolioWork item={data.portfolio[0]} />}
          </section>
        </div>
      </div>
    </article>
  )
}