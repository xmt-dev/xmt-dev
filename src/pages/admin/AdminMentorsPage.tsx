import { Link } from 'react-router-dom'
import { SITE_COPY } from '../../config/site'
import { useAuth } from '../../hooks/useAuth'
import { useAllMentors } from '../../hooks/useMentors'
import { deleteMentor } from '../../lib/mentors'
import { supabase } from '../../lib/supabase'

export default function AdminMentorsPage() {
  const { mentors, loading, error, reload } = useAllMentors()
  const { user } = useAuth()

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`确定删除导师「${name}」？`)) return
    await deleteMentor(id)
    void reload()
  }

  if (loading) return <div className="page-state">加载中…</div>
  if (error) return <div className="page-state page-state--error">{error}</div>

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>{SITE_COPY.admin.title}</h1>
          <p className="admin-user">{user?.email}</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/admin/setup" className="btn btn-ghost">
            配置向导
          </Link>
          <Link to="/admin/mentors/new" className="btn btn-primary">
            新增导师
          </Link>
          <button type="button" className="btn btn-ghost" onClick={() => void handleLogout()}>
            退出
          </button>
        </div>
      </header>

      <table className="admin-table">
        <thead>
          <tr>
            <th>姓名</th>
            <th>学校</th>
            <th>专业</th>
            <th>排序</th>
            <th>发布</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {mentors.map((m) => (
            <tr key={m.id}>
              <td>
                <div className="admin-name-cell">
                  {m.avatar_url && <img src={m.avatar_url} alt="" />}
                  {m.name}
                </div>
              </td>
              <td>{m.school ?? '—'}</td>
              <td>{m.major ?? '—'}</td>
              <td>{m.sort_order}</td>
              <td>{m.is_published ? '是' : '否'}</td>
              <td>
                <Link to={`/admin/mentors/${m.id}/edit`}>编辑</Link>
                <Link to={`/cv/${m.id}`} target="_blank" rel="noreferrer">
                  CV
                </Link>
                <button
                  type="button"
                  className="link-danger"
                  onClick={() => void handleDelete(m.id, m.name)}
                >
                  删除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
