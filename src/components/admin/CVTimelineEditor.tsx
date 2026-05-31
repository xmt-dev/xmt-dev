import { LabelWithCount } from './CharCount'
import { CV_LIMITS } from '../../config/cvLimits'
import type { CVEntry } from '../../types/cv'
import { emptyCVEntry } from '../../types/mentor'

interface Props {
  label: string
  entries: CVEntry[]
  onChange: (entries: CVEntry[]) => void
}

const TL = CV_LIMITS.timeline

function updateEntry(entries: CVEntry[], index: number, patch: Partial<CVEntry>) {
  return entries.map((item, i) => (i === index ? { ...item, ...patch } : item))
}

function parseBullets(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim().slice(0, TL.bullet))
    .filter(Boolean)
    .slice(0, TL.maxBullets)
}

export function CVTimelineEditor({ label, entries, onChange }: Props) {
  const atMax = entries.length >= TL.maxEntries

  const add = () => {
    if (atMax) return
    onChange([...entries, emptyCVEntry()])
  }

  const remove = (index: number) => {
    onChange(entries.filter((_, i) => i !== index))
  }

  const updateBullets = (index: number, text: string) => {
    onChange(updateEntry(entries, index, { bullets: parseBullets(text) }))
  }

  return (
    <div className="cv-editor-block">
      <div className="cv-editor-block__head">
        <h3>
          {label}
          <span className="form-hint form-hint--inline">
            （最多 {TL.maxEntries} 条，每条要点最多 {TL.maxBullets} 行 × {TL.bullet} 字）
          </span>
        </h3>
        <button type="button" className="btn btn-ghost btn-sm" onClick={add} disabled={atMax}>
          + 添加一条
        </button>
      </div>

      {atMax && (
        <p className="form-hint">已达 {TL.maxEntries} 条上限，请删改后再添加。</p>
      )}

      {entries.length === 0 && <p className="form-hint">暂无内容，点击「添加一条」。</p>}

      {entries.map((entry, index) => (
        <div key={index} className="cv-editor-card">
          <div className="cv-editor-card__head">
            <strong>条目 {index + 1}</strong>
            <button type="button" className="link-danger" onClick={() => remove(index)}>
              删除
            </button>
          </div>
          <div className="cv-editor-grid">
            <label>
              <LabelWithCount label="时间" value={entry.period} max={TL.period} />
              <input
                value={entry.period}
                maxLength={TL.period}
                onChange={(e) =>
                  onChange(updateEntry(entries, index, { period: e.target.value }))
                }
                placeholder="2018—2021"
              />
            </label>
            <label>
              <LabelWithCount label="标题" value={entry.title} max={TL.title} />
              <input
                value={entry.title}
                maxLength={TL.title}
                onChange={(e) =>
                  onChange(updateEntry(entries, index, { title: e.target.value }))
                }
                placeholder="机构 / 项目名称"
              />
            </label>
            <label>
              <LabelWithCount label="副标题" value={entry.subtitle ?? ''} max={TL.subtitle} />
              <input
                value={entry.subtitle ?? ''}
                maxLength={TL.subtitle}
                onChange={(e) =>
                  onChange(updateEntry(entries, index, { subtitle: e.target.value }))
                }
                placeholder="职位 / 方向"
              />
            </label>
            <label className="cv-editor-grid__full">
              <LabelWithCount
                label="补充说明"
                value={entry.description ?? ''}
                max={TL.description}
              />
              <input
                value={entry.description ?? ''}
                maxLength={TL.description}
                onChange={(e) =>
                  onChange(updateEntry(entries, index, { description: e.target.value }))
                }
              />
            </label>
            <label className="cv-editor-grid__full">
              <LabelWithCount
                label="要点（每行一条）"
                value={(entry.bullets ?? []).join('\n')}
                max={TL.maxBullets * (TL.bullet + 1)}
              />
              <textarea
                rows={3}
                value={(entry.bullets ?? []).join('\n')}
                onChange={(e) => updateBullets(index, e.target.value)}
                placeholder={`每行一条，最多 ${TL.maxBullets} 行，每行 ${TL.bullet} 字`}
              />
              <span className="form-hint">
                已填 {(entry.bullets ?? []).length}/{TL.maxBullets} 条要点
              </span>
            </label>
          </div>
        </div>
      ))}
    </div>
  )
}
