import { LabelWithCount } from './CharCount'
import { CV_LIMITS } from '../../config/cvLimits'
import { uploadSchoolLogo } from '../../lib/storage'
import type { AdmittedSchool } from '../../types/mentor'
import { emptyAdmittedSchool } from '../../types/mentor'

interface Props {
  schools: AdmittedSchool[]
  onChange: (schools: AdmittedSchool[]) => void
  mentorId?: string
}

const SL = CV_LIMITS.admittedSchools

export function CVAdmittedSchoolsEditor({ schools, onChange, mentorId }: Props) {
  const atMax = schools.length >= SL.maxCount

  const add = () => {
    if (atMax) return
    onChange([...schools, emptyAdmittedSchool()])
  }

  const remove = (index: number) => {
    onChange(schools.filter((_, i) => i !== index))
  }

  const update = (index: number, patch: Partial<AdmittedSchool>) => {
    onChange(schools.map((s, i) => (i === index ? { ...s, ...patch } : s)))
  }

  const handleLogoUpload = async (index: number, file: File | undefined) => {
    if (!file) return
    if (!mentorId) {
      alert('请先保存导师基础信息，再上传院校 Logo')
      return
    }
    const url = await uploadSchoolLogo(file, mentorId, index)
    update(index, { logo_url: url })
  }

  return (
    <div className="cv-editor-block">
      <div className="cv-editor-block__head">
        <h3>
          学生录取院校
          <span className="form-hint form-hint--inline">（CV 固定展示 {SL.maxCount} 所）</span>
        </h3>
        <button type="button" className="btn btn-ghost btn-sm" onClick={add} disabled={atMax}>
          + 添加院校
        </button>
      </div>

      {atMax && (
        <p className="form-hint">已达 {SL.maxCount} 所上限，请删改后再添加。</p>
      )}

      {schools.map((school, index) => {
        const schoolName = school.name_zh || school.name || ''
        return (
          <div key={index} className="cv-editor-card">
            <div className="cv-editor-card__head">
              <strong>院校 {index + 1}</strong>
              <button type="button" className="link-danger" onClick={() => remove(index)}>
                删除
              </button>
            </div>
            <div className="cv-editor-grid">
              <label>
                <LabelWithCount label="校名" value={schoolName} max={SL.name} />
                <input
                  value={schoolName}
                  maxLength={SL.name}
                  onChange={(e) => {
                    const v = e.target.value
                    update(index, { name: v, name_zh: v })
                  }}
                />
              </label>
              <label>
                <LabelWithCount label="英文缩写（Logo 失败时显示）" value={school.abbr ?? ''} max={SL.abbr} />
                <input
                  value={school.abbr ?? ''}
                  maxLength={SL.abbr}
                  onChange={(e) => update(index, { abbr: e.target.value })}
                  placeholder="RCA"
                />
              </label>
              <label>
                Logo URL
                <input
                  value={school.logo_url ?? ''}
                  onChange={(e) => update(index, { logo_url: e.target.value })}
                />
              </label>
              <label>
                上传 Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handleLogoUpload(index, e.target.files?.[0])}
                />
              </label>
            </div>
          </div>
        )
      })}
    </div>
  )
}
