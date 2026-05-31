import { useParams } from 'react-router-dom'
import { CVSheet } from '../components/cv/CVSheet'
import { useCVProfile } from '../hooks/useCVProfile'
import { getCVProfileWarnings } from '../lib/cvValidation'

export default function CVPage() {
  const { mentorId } = useParams<{ mentorId?: string }>()
  const { profile, loading, error, usingMock } = useCVProfile(mentorId)
  const warnings = profile && !usingMock ? getCVProfileWarnings(profile) : []

  const handlePrint = () => window.print()

  if (loading) {
    return <div className="cv-page"><div className="page-state">简历加载中…</div></div>
  }

  if (!profile) {
    return <div className="cv-page"><div className="page-state page-state--error">暂无简历数据</div></div>
  }

  return (
    <div className="cv-page">
      <div className="cv-page-toolbar">
        <span>
          导师简历 · A4 预览
          {usingMock ? '（示例数据）' : '（数据库同步）'}
          {error ? ` · ${error}` : ''}
          {warnings.length > 0 ? ` · ⚠ ${warnings[0]}` : ''}
        </span>
        <button type="button" onClick={handlePrint}>
          打印 / 导出 PDF
        </button>
      </div>
      <CVSheet data={profile} />
    </div>
  )
}
