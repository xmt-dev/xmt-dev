import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** 占位 client，仅避免未配置 .env 时 createClient 抛错导致白屏 */
const PLACEHOLDER_URL = 'http://127.0.0.1:54321'
const PLACEHOLDER_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'

export function isSupabaseConfigured(): boolean {
  if (!url || !anonKey) return false
  if (url.includes('your-project')) return false
  if (anonKey === 'your-anon-key') return false
  return true
}

export const supabase: SupabaseClient = createClient(
  isSupabaseConfigured() ? url : PLACEHOLDER_URL,
  isSupabaseConfigured() ? anonKey : PLACEHOLDER_KEY,
)

export const AVATAR_BUCKET = 'mentor-avatars'
export const PORTFOLIO_BUCKET = 'mentor-portfolios'

if (!isSupabaseConfigured()) {
  console.warn(
    '未配置 Supabase：请复制 .env.example 为 .env 并填写 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY。当前使用本地示例数据。',
  )
}
