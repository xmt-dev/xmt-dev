import { Navigate, Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function AdminRoute() {
  const { user, loading, configured } = useAuth()

  if (!configured) {
    return (
      <div className="page-state">
        <p>后台需要先配置 Supabase。</p>
        <p>
          请复制 <code>.env.example</code> 为 <code>.env</code>，填写{' '}
          <code>VITE_SUPABASE_URL</code> 与 <code>VITE_SUPABASE_ANON_KEY</code> 后重启开发服务器。
        </p>
        <p>
          <Link to="/cv">先看 CV 示例页</Link>
        </p>
      </div>
    )
  }

  if (loading) return <div className="page-state">验证登录…</div>
  if (!user) return <Navigate to="/admin/login" replace />

  return <Outlet />
}
