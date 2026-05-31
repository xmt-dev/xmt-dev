import { Link } from 'react-router-dom'
import { isSupabaseConfigured } from '../../lib/supabase'

const STEPS = [
  {
    title: '1. 配置 .env',
    done: isSupabaseConfigured(),
    detail: '复制 .env.example 为 .env，填写 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY',
    cmd: 'npm run check:env',
  },
  {
    title: '2. 执行 SQL',
    done: false,
    detail: 'Supabase SQL Editor 运行 supabase/setup-all.sql',
    link: 'https://supabase.com/dashboard',
  },
  {
    title: '3. 创建管理员',
    done: false,
    detail: 'Authentication 创建用户 → insert into admin_users (user_id)',
  },
  {
    title: '4. 开启 Realtime',
    done: false,
    detail: 'Database → Replication → mentors 表启用',
  },
  {
    title: '5. 登录后台维护导师',
    done: false,
    detail: '上传头像、填写 CV、上传 PDF（自动拆页）、勾选已发布',
    href: '/admin/mentors',
  },
]

export default function AdminSetupPage() {
  return (
    <div className="admin-page admin-setup">
      <header className="admin-header">
        <h1>Supabase 配置向导</h1>
        <Link to="/admin/login" className="btn btn-ghost">
          返回登录
        </Link>
      </header>

      <p className="form-hint">
        完整说明见项目内 <code>docs/SUPABASE_SETUP.md</code>。配置完成后，后台保存的导师信息会与{' '}
        <Link to="/cv">CV 页面</Link> 实时同步。
      </p>

      <ol className="setup-steps">
        {STEPS.map((step) => (
          <li key={step.title} className={`setup-step${step.done ? ' setup-step--done' : ''}`}>
            <h2>{step.title}</h2>
            <p>{step.detail}</p>
            {step.cmd && (
              <pre className="setup-cmd">{step.cmd}</pre>
            )}
            {step.href && isSupabaseConfigured() && (
              <Link to={step.href} className="btn btn-primary btn-sm">
                进入导师管理
              </Link>
            )}
          </li>
        ))}
      </ol>

      <section className="form-section">
        <h2>数据流示意</h2>
        <pre className="setup-diagram">{`后台编辑 / 上传 PDF+图片
        ↓
Supabase（mentors 表 + Storage）
        ↓ Realtime
前端 /cv/:mentorId 自动刷新`}</pre>
      </section>
    </div>
  )
}
