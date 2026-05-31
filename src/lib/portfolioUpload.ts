import { splitPdfToJpegBlobs } from './pdfSplit'
import {
  uploadPortfolioPageBlobs,
  uploadPortfolioPdf,
} from './storage'

export interface UploadPortfolioResult {
  file_url: string
  pages: string[]
}

export interface UploadPortfolioOptions {
  mentorId: string
  file: File
  portfolioSlug?: string
  maxPreviewPages?: number
  onProgress?: (message: string) => void
}

/** 上传 PDF 并自动拆页上传预览图 */
export async function uploadPortfolioPdfWithSplit(
  options: UploadPortfolioOptions,
): Promise<UploadPortfolioResult> {
  const {
    mentorId,
    file,
    portfolioSlug = 'main',
    maxPreviewPages,
    onProgress,
  } = options

  onProgress?.('正在上传 PDF…')
  const file_url = await uploadPortfolioPdf(file, mentorId, portfolioSlug)

  onProgress?.('正在拆分 PDF 页面…')
  const blobs = await splitPdfToJpegBlobs(file, {
    maxPages: maxPreviewPages,
    scale: 1.4,
    quality: 0.85,
    onProgress: (current, total) => onProgress?.(`正在渲染第 ${current}/${total} 页…`),
  })

  onProgress?.('正在上传预览图…')
  const pages = await uploadPortfolioPageBlobs(blobs, mentorId, portfolioSlug)

  onProgress?.('完成')
  return { file_url, pages }
}
