import { FormEvent, useState } from 'react'
import { useConsultation } from '../../context/ConsultationContext'
import { SITE_COPY } from '../../config/site'

export function ConsultationModal() {
  const { isOpen, context, closeConsultation } = useConsultation()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const mentorLine =
    context.mentorName != null
      ? `您正在咨询：${context.mentorName}`
      : '欢迎在线咨询，顾问将为您匹配导师。'

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // MVP: 本地展示成功；可接 Edge Function / 第三方客服
    console.info('Consultation lead', { ...context, name, phone, message })
    setSubmitted(true)
  }

  const handleClose = () => {
    closeConsultation()
    setSubmitted(false)
    setName('')
    setPhone('')
    setMessage('')
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={handleClose}>
      <div
        className="modal-panel consultation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="consultation-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <h2 id="consultation-title">{SITE_COPY.consultation.title}</h2>
            <p className="modal-subtitle">{SITE_COPY.consultation.subtitle}</p>
          </div>
          <button type="button" className="icon-btn" onClick={handleClose} aria-label="关闭">
            ×
          </button>
        </header>

        <p className="consultation-mentor-line">{mentorLine}</p>
        <p className="consultation-note">{SITE_COPY.consultation.note}</p>

        {submitted ? (
          <div className="consultation-success">
            <p>{SITE_COPY.consultation.success}</p>
            <button type="button" className="btn btn-primary" onClick={handleClose}>
              好的
            </button>
          </div>
        ) : (
          <form className="consultation-form" onSubmit={handleSubmit}>
            <label>
              姓名
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label>
              手机
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
            <label>
              留言（选填）
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  context.mentorName
                    ? `想了解${context.mentorName}的课程或录取案例…`
                    : '请描述您的咨询需求…'
                }
              />
            </label>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={handleClose}>
                取消
              </button>
              <button type="submit" className="btn btn-primary">
                {SITE_COPY.consultation.submit}
              </button>
            </div>
          </form>
        )}

        <aside className="consultation-aside">
          <h3>{SITE_COPY.consultation.aboutTitle}</h3>
          <p>{SITE_COPY.consultation.aboutBody}</p>
          <p className="consultation-hotline">{SITE_COPY.consultation.hotline}</p>
        </aside>
      </div>
    </div>
  )
}
