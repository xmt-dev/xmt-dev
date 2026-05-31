import { GlobalWorkerOptions, getDocument, type PDFDocumentProxy } from 'pdfjs-dist'

let workerReady = false

function ensureWorker() {
  if (workerReady) return
  GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString()
  workerReady = true
}

export interface SplitPdfOptions {
  /** 最多拆几页，默认全部 */
  maxPages?: number
  /** 渲染缩放，越大越清晰、文件越大 */
  scale?: number
  /** JPEG 质量 0–1 */
  quality?: number
  onProgress?: (current: number, total: number) => void
}

async function renderPageToJpegBlob(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  scale: number,
  quality: number,
): Promise<Blob> {
  const page = await pdf.getPage(pageNumber)
  const viewport = page.getViewport({ scale })
  const canvas = document.createElement('canvas')
  canvas.width = Math.floor(viewport.width)
  canvas.height = Math.floor(viewport.height)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('无法创建 Canvas 上下文')

  await page.render({ canvasContext: ctx, viewport }).promise

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('PDF 页面转图片失败'))),
      'image/jpeg',
      quality,
    )
  })
}

/** 在浏览器中将 PDF 拆为 JPEG Blob 数组（第 1 页起） */
export async function splitPdfToJpegBlobs(
  file: File,
  options: SplitPdfOptions = {},
): Promise<Blob[]> {
  ensureWorker()
  const { maxPages, scale = 1.4, quality = 0.85, onProgress } = options

  const data = await file.arrayBuffer()
  const pdf = await getDocument({ data }).promise
  const total = maxPages ? Math.min(maxPages, pdf.numPages) : pdf.numPages
  const blobs: Blob[] = []

  for (let i = 1; i <= total; i++) {
    onProgress?.(i, total)
    blobs.push(await renderPageToJpegBlob(pdf, i, scale, quality))
  }

  return blobs
}
