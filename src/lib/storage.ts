import { AVATAR_BUCKET, isSupabaseConfigured, PORTFOLIO_BUCKET, supabase } from './supabase'

async function uploadBlob(
  bucket: string,
  path: string,
  body: Blob | File,
  contentType?: string,
): Promise<string> {
  if (!isSupabaseConfigured()) {
    throw new Error('请先配置 .env 中的 Supabase 连接信息')
  }

  const { error } = await supabase.storage.from(bucket).upload(path, body, {
    upsert: true,
    cacheControl: '3600',
    contentType: contentType ?? (body instanceof File ? body.type : undefined),
  })

  if (error) throw error

  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}

export async function uploadMentorAvatar(file: File, mentorId: string): Promise<string> {
  const ext = file.name.split('.').pop() ?? 'jpg'
  return uploadBlob(AVATAR_BUCKET, `${mentorId}/avatar-${Date.now()}.${ext}`, file)
}

export async function uploadSchoolLogo(file: File, mentorId: string, index: number): Promise<string> {
  const ext = file.name.split('.').pop() ?? 'png'
  return uploadBlob(AVATAR_BUCKET, `${mentorId}/school-${index}-${Date.now()}.${ext}`, file)
}

export async function uploadPortfolioPdf(
  file: File,
  mentorId: string,
  slug = 'main',
): Promise<string> {
  const safeName = file.name.replace(/[^\w.-]+/g, '_') || 'portfolio.pdf'
  return uploadBlob(
    PORTFOLIO_BUCKET,
    `${mentorId}/${slug}/source-${Date.now()}-${safeName}`,
    file,
    'application/pdf',
  )
}

export async function uploadPortfolioPageBlobs(
  blobs: Blob[],
  mentorId: string,
  slug = 'main',
): Promise<string[]> {
  const ts = Date.now()
  const urls: string[] = []
  for (let i = 0; i < blobs.length; i++) {
    const path = `${mentorId}/${slug}/page-${String(i + 1).padStart(2, '0')}-${ts}.jpg`
    urls.push(await uploadBlob(PORTFOLIO_BUCKET, path, blobs[i], 'image/jpeg'))
  }
  return urls
}

export async function uploadPortfolioPages(
  files: File[],
  mentorId: string,
  slug = 'main',
): Promise<string[]> {
  const ts = Date.now()
  const urls: string[] = []
  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    const ext = file.name.split('.').pop() ?? 'jpg'
    const path = `${mentorId}/${slug}/page-${String(i + 1).padStart(2, '0')}-${ts}.${ext}`
    urls.push(await uploadBlob(PORTFOLIO_BUCKET, path, file))
  }
  return urls
}
