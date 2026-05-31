import { FormEvent, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { SITE_COPY } from '../../config/site'
import { useAuth } from '../../hooks/useAuth'
import { supabase } from '../../lib/supabase'

export default function AdminLoginPage() {
  const { user, loading, configured } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user) return <Navigate to="/admin/mentors" replace />

  if (!configured) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <h1>{SITE_COPY.admin.loginTitle}</h1>
          <p className="form-hint">
            请先配置 Supabase：复制 <code>.env.example</code> 为 <code>.env</code>，填写 URL 和
            Anon Key 后重启 <code>npm run dev</code>。
          </p>
          <p className="form-hint">
            <a href="/cv">→ 查看 CV 示例页（无需数据库）</a>
            {' · '}
            <Link to="/admin/setup">→ Supabase 配置向导</Link>
          </p>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    if (authError) setError(authError.message)
    setSubmitting(false)
  }

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <h1>{SITE_COPY.admin.loginTitle}</h1>
        <label>
          邮箱
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
          />
        </label>
        <label>
          密码
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? '登录中…' : '登录'}
        </button>
      </form>
    </div>
  )
}
