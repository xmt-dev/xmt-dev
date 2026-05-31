import { useState } from 'react'
import { LabelWithCount } from './CharCount'
import { CV_LIMITS } from '../../config/cvLimits'
import { uploadPortfolioPdfWithSplit } from '../../lib/portfolioUpload'
import { uploadPortfolioPages } from '../../lib/storage'
import type { CVPortfolioItem } from '../../types/cv'
import { emptyPortfolioItem } from '../../types/mentor'

interface Props {
  items: CVPortfolioItem[]
  onChange: (items: CVPortfolioItem[]) => void
  mentorId?: string
}

export function CVPortfolioEditor({ items, onChange, mentorId }: Props) {
  const item = items[0] ?? emptyPortfolioItem()
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const updateItem = (patch: Partial<CVPortfolioItem>) => {
    onChange([{ ...item, ...patch }])
  }

  const requireMentorId = (): string | null => {
    if (mentorId) return mentorId
    alert('请先保存导师基础信息，再上传作品集')
    return null
  }

  const handlePdfUpload = async (file: File | undefined) => {
    const id = requireMentorId()
    if (!file || !id) return

    setBusy(true)
    setUploadError(null)
    setProgress('准备上传…')

    try {
      const result = await uploadPortfolioPdfWithSplit({
        mentorId: id,
        file,
        portfolioSlug: 'main',
        onProgress: setProgress,
      })
      updateItem({ file_url: result.file_url, pages: result.pages })
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : '上传失败')
    } finally {
      setBusy(false)
      setProgress(null)
    }
  }

  const handlePagesUpload = async (files: FileList | null) => {
    const id = requireMentorId()
    if (!files?.length || !id) return

    setBusy(true)
    setUploadError(null)
    try {
      const urls = await uploadPortfolioPages(Array.from(files), id)
      updateItem({ pages: [...item.pages, ...urls] })
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : '预览图上传失败')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="cv-editor-block">
      <h3>导师作品集（建议 1 个项目）</h3>
      <p className="form-hint">
        上传 PDF 后将<strong>自动拆页</strong>并上传预览图到 Supabase Storage。前端 CV 默认展示前 6 页。
      </p>

      {progress && <p className="form-hint form-hint--progress">{progress}</p>}
      {uploadError && <p className="form-error">{uploadError}</p>}

      <div className="cv-editor-grid">
        <label>
          <LabelWithCount label="项目标题" value={item.title} max={CV_LIMITS.portfolio.title} />
          <input
            value={item.title}
            maxLength={CV_LIMITS.portfolio.title}
            onChange={(e) => updateItem({ title: e.target.value })}
            disabled={busy}
          />
        </label>
        <label>
          <LabelWithCount
            label="项目说明"
            value={item.description ?? ''}
            max={CV_LIMITS.portfolio.description}
          />
          <input
            value={item.description ?? ''}
            maxLength={CV_LIMITS.portfolio.description}
            onChange={(e) => updateItem({ description: e.target.value })}
            disabled={busy}
          />
        </label>
        <label>
          PDF URL
          <input
            value={item.file_url ?? ''}
            onChange={(e) => updateItem({ file_url: e.target.value })}
            disabled={busy}
          />
        </label>
        <label>
          上传 PDF（自动拆页）
          <input
            type="file"
            accept="application/pdf"
            disabled={busy}
            onChange={(e) => void handlePdfUpload(e.target.files?.[0])}
          />
        </label>
        <label className="cv-editor-grid__full">
          补充上传预览图（可多选，可选）
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={busy}
            onChange={(e) => void handlePagesUpload(e.target.files)}
          />
        </label>
        <label className="cv-editor-grid__full">
          预览图 URL（每行一个，可手动粘贴）
          <textarea
            rows={4}
            value={item.pages.join('\n')}
            disabled={busy}
            onChange={(e) =>
              updateItem({
                pages: e.target.value
                  .split('\n')
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
          />
        </label>
      </div>

      {item.pages.length > 0 && (
        <p className="form-hint">已上传 {item.pages.length} 页预览图</p>
      )}

      {item.pages.length > 0 && (
        <div className="portfolio-preview-thumbs">
          {item.pages.slice(0, 6).map((url, i) => (
            <img key={`${url}-${i}`} src={url} alt={`预览 ${i + 1}`} />
          ))}
        </div>
      )}
    </div>
  )
}
