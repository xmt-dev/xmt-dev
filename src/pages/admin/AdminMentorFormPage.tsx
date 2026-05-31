import { FormEvent, useEffect, useState } from 'react'
import { Link, useMatch, useNavigate, useParams } from 'react-router-dom'
import { CVAdmittedSchoolsEditor } from '../../components/admin/CVAdmittedSchoolsEditor'
import { CVPortfolioEditor } from '../../components/admin/CVPortfolioEditor'
import { CVTimelineEditor } from '../../components/admin/CVTimelineEditor'
import { LabelWithCount } from '../../components/admin/CharCount'
import { CV_LIMITS } from '../../config/cvLimits'
import { fetchMentorById, upsertMentor } from '../../lib/mentors'
import { validateMentorCVForm } from '../../lib/cvValidation'
import { uploadMentorAvatar } from '../../lib/storage'
import { emptyMentorForm, type MentorFormData } from '../../types/mentor'

function parseLines(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
}

export default function AdminMentorFormPage() {
  const { id } = useParams<{ id: string }>()
  const isNew = useMatch('/admin/mentors/new') != null || id === 'new'
  const navigate = useNavigate()
  const [form, setForm] = useState<MentorFormData>(emptyMentorForm())
  const [booksText, setBooksText] = useState('')
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isNew || !id) return

    void (async () => {
      try {
        const mentor = await fetchMentorById(id, false)
        if (!mentor) {
          setError('导师不存在')
          return
        }
        setForm({
          id: mentor.id,
          name: mentor.name,
          school: mentor.school ?? '',
          major: mentor.major ?? '',
          highlight: mentor.highlight ?? '',
          bio: mentor.bio ?? '',
          professional_insight: mentor.professional_insight ?? '',
          recommended_books: mentor.recommended_books,
          admitted_schools: mentor.admitted_schools,
          avatar_url: mentor.avatar_url,
          title: mentor.title ?? '',
          phone: mentor.phone ?? '',
          email: mentor.email ?? '',
          location: mentor.location ?? '',
          summary: mentor.summary ?? '',
          basics: mentor.basics,
          education: mentor.education,
          work_experience: mentor.work_experience,
          projects: mentor.projects,
          portfolio: mentor.portfolio,
          sort_order: mentor.sort_order,
          is_published: mentor.is_published,
        })
        setBooksText(mentor.recommended_books.join('\n'))
      } catch (e) {
        setError(e instanceof Error ? e.message : '加载失败')
      } finally {
        setLoading(false)
      }
    })()
  }, [id, isNew])

  const update = <K extends keyof MentorFormData>(key: K, value: MentorFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const updateBasics = (key: keyof MentorFormData['basics'], value: string) => {
    setForm((prev) => ({
      ...prev,
      basics: { ...prev.basics, [key]: value },
      school: key === 'school' ? value : prev.school,
      major: key === 'major' ? value : prev.major,
    }))
  }

  const buildPayload = (): MentorFormData => ({
    ...form,
    recommended_books: parseLines(booksText),
    school: form.basics.school || form.school || '',
    major: form.basics.major || form.major || '',
    basics: {
      ...form.basics,
      school: form.basics.school || form.school || '',
      major: form.basics.major || form.major || '',
    },
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    const payload = buildPayload()
    const validation = validateMentorCVForm(payload)
    if (!validation.ok) {
      setError(validation.message)
      return
    }

    setSaving(true)

    try {
      let saved = await upsertMentor(payload)

      if (avatarFile) {
        const url = await uploadMentorAvatar(avatarFile, saved.id)
        saved = await upsertMentor({ ...buildPayload(), id: saved.id, avatar_url: url })
      }

      if (isNew) {
        navigate(`/admin/mentors/${saved.id}/edit`, { replace: true })
      } else {
        navigate('/admin/mentors')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存失败')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="page-state">加载中…</div>

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>{isNew ? '新增导师' : '编辑导师'}</h1>
        <div className="admin-header-actions">
          {form.id && (
            <Link to={`/cv/${form.id}`} className="btn btn-ghost" target="_blank">
              预览 CV
            </Link>
          )}
          <Link to="/admin/mentors" className="btn btn-ghost">
            返回列表
          </Link>
        </div>
      </header>

      <form className="admin-form" onSubmit={handleSubmit}>
        <p className="form-hint">
          CV 为 A4 单页固定版式，各栏已设严格字数上限（个人简历 {CV_LIMITS.summary} 字，每栏时间线最多{' '}
          {CV_LIMITS.timeline.maxEntries} 条）。超出将无法保存。
        </p>
        <section className="form-section">
          <h2>列表 / 详情（访客端）</h2>
          <label>
            <LabelWithCount label="姓名" value={form.name} max={CV_LIMITS.name} required />
            <input
              value={form.name}
              maxLength={CV_LIMITS.name}
              onChange={(e) => update('name', e.target.value)}
              required
            />
          </label>
          <label>
            <LabelWithCount label="学校（列表用，可与 CV 基础信息同步）" value={form.school ?? ''} max={CV_LIMITS.shortText} />
            <input
              value={form.school ?? ''}
              maxLength={CV_LIMITS.shortText}
              onChange={(e) => update('school', e.target.value)}
            />
          </label>
          <label>
            <LabelWithCount label="专业" value={form.major ?? ''} max={CV_LIMITS.shortText} />
            <input
              value={form.major ?? ''}
              maxLength={CV_LIMITS.shortText}
              onChange={(e) => update('major', e.target.value)}
            />
          </label>
          <label>
            <LabelWithCount label="主要成就（列表预览短文案）" value={form.highlight ?? ''} max={CV_LIMITS.highlight} />
            <textarea
              rows={2}
              maxLength={CV_LIMITS.highlight}
              value={form.highlight ?? ''}
              onChange={(e) => update('highlight', e.target.value)}
            />
          </label>
          <label>
            排序
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => update('sort_order', Number(e.target.value))}
            />
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => update('is_published', e.target.checked)}
            />
            已发布（访客可见）
          </label>
        </section>

        <section className="form-section">
          <h2>CV 页眉</h2>
          {form.avatar_url && <img src={form.avatar_url} alt="" className="form-avatar-preview" />}
          <label>
            上传头像
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setAvatarFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <label>
            <LabelWithCount label="方向 / 头衔" value={form.title ?? ''} max={CV_LIMITS.title} />
            <input
              value={form.title ?? ''}
              maxLength={CV_LIMITS.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="艺术留学导师 · 产品与设计方向"
            />
          </label>
          <div className="cv-editor-grid">
            <label>
              <LabelWithCount label="电话" value={form.phone ?? ''} max={CV_LIMITS.phone} />
              <input
                value={form.phone ?? ''}
                maxLength={CV_LIMITS.phone}
                onChange={(e) => update('phone', e.target.value)}
              />
            </label>
            <label>
              <LabelWithCount label="邮箱" value={form.email ?? ''} max={CV_LIMITS.email} />
              <input
                value={form.email ?? ''}
                maxLength={CV_LIMITS.email}
                onChange={(e) => update('email', e.target.value)}
              />
            </label>
            <label>
              <LabelWithCount label="城市" value={form.location ?? ''} max={CV_LIMITS.location} />
              <input
                value={form.location ?? ''}
                maxLength={CV_LIMITS.location}
                onChange={(e) => update('location', e.target.value)}
              />
            </label>
          </div>
        </section>

        <section className="form-section">
          <h2>CV 正文</h2>
          <label>
            <LabelWithCount label="个人简历" value={form.summary ?? ''} max={CV_LIMITS.summary} />
            <textarea
              rows={4}
              maxLength={CV_LIMITS.summary}
              value={form.summary ?? ''}
              onChange={(e) => update('summary', e.target.value)}
            />
          </label>

          <h3 className="form-subtitle">基础信息</h3>
          <div className="cv-editor-grid">
            <label>
              <LabelWithCount label="毕业院校" value={form.basics.school} max={CV_LIMITS.shortText} />
              <input
                value={form.basics.school}
                maxLength={CV_LIMITS.shortText}
                onChange={(e) => updateBasics('school', e.target.value)}
              />
            </label>
            <label>
              <LabelWithCount label="专业方向" value={form.basics.major} max={CV_LIMITS.shortText} />
              <input
                value={form.basics.major}
                maxLength={CV_LIMITS.shortText}
                onChange={(e) => updateBasics('major', e.target.value)}
              />
            </label>
            <label>
              <LabelWithCount label="教学经验" value={form.basics.teaching_years} max={CV_LIMITS.shortText} />
              <input
                value={form.basics.teaching_years}
                maxLength={CV_LIMITS.shortText}
                onChange={(e) => updateBasics('teaching_years', e.target.value)}
              />
            </label>
            <label>
              <LabelWithCount label="授课语种" value={form.basics.languages} max={CV_LIMITS.shortText} />
              <input
                value={form.basics.languages}
                maxLength={CV_LIMITS.shortText}
                onChange={(e) => updateBasics('languages', e.target.value)}
              />
            </label>
          </div>

          <CVTimelineEditor
            label="工作经验"
            entries={form.work_experience}
            onChange={(entries) => update('work_experience', entries)}
          />
          <CVTimelineEditor
            label="教育背景"
            entries={form.education}
            onChange={(entries) => update('education', entries)}
          />
          <CVTimelineEditor
            label="项目经验"
            entries={form.projects}
            onChange={(entries) => update('projects', entries)}
          />

          <CVAdmittedSchoolsEditor
            schools={form.admitted_schools}
            onChange={(schools) => update('admitted_schools', schools)}
            mentorId={form.id}
          />

          <CVPortfolioEditor
            items={form.portfolio}
            onChange={(portfolio) => update('portfolio', portfolio)}
            mentorId={form.id}
          />
        </section>

        <section className="form-section">
          <h2>详情页扩展（可选）</h2>
          <label>
            导师简介（详情页，可与 CV 简介不同）
            <textarea rows={4} value={form.bio ?? ''} onChange={(e) => update('bio', e.target.value)} />
          </label>
          <label>
            专业解读
            <textarea
              rows={4}
              value={form.professional_insight ?? ''}
              onChange={(e) => update('professional_insight', e.target.value)}
            />
          </label>
          <label>
            推荐书目（每行一本）
            <textarea rows={3} value={booksText} onChange={(e) => setBooksText(e.target.value)} />
          </label>
        </section>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? '保存中…' : '保存'}
          </button>
        </div>
      </form>
    </div>
  )
}
