#!/usr/bin/env node
/**
 * 检查本地 .env 是否已正确配置 Supabase
 * 用法: npm run check:env
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const envPath = resolve(root, '.env')
const examplePath = resolve(root, '.env.example')

console.log('=== 导师信息门户 · 环境检查 ===\n')

if (!existsSync(envPath)) {
  console.log('❌ 未找到 .env 文件')
  console.log('   请执行: copy .env.example .env  （Windows）')
  console.log('   然后填写 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY\n')
  process.exit(1)
}

const envText = readFileSync(envPath, 'utf8')
const vars = Object.fromEntries(
  envText
    .split('\n')
    .filter((line) => line.trim() && !line.startsWith('#'))
    .map((line) => {
      const i = line.indexOf('=')
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()]
    }),
)

const url = vars.VITE_SUPABASE_URL
const key = vars.VITE_SUPABASE_ANON_KEY

let ok = true

if (!url || url.includes('your-project')) {
  console.log('❌ VITE_SUPABASE_URL 未填写或为占位符')
  ok = false
} else {
  console.log('✅ VITE_SUPABASE_URL:', url)
}

if (!key || key === 'your-anon-key') {
  console.log('❌ VITE_SUPABASE_ANON_KEY 未填写或为占位符')
  ok = false
} else {
  console.log('✅ VITE_SUPABASE_ANON_KEY: 已设置（长度', key.length, '）')
}

console.log('')
if (ok) {
  console.log('环境变量 OK。下一步:')
  console.log('  1. Supabase SQL Editor 执行 supabase/setup-all.sql')
  console.log('  2. 创建管理员并 insert into admin_users')
  console.log('  3. mentors 表开启 Realtime')
  console.log('  4. npm run dev → http://localhost:5173/admin/login')
} else {
  console.log('请参考 docs/SUPABASE_SETUP.md 完成配置')
  if (existsSync(examplePath)) {
    console.log('模板文件:', examplePath)
  }
  process.exit(1)
}
