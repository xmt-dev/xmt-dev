import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminRoute } from './components/admin/AdminRoute'
import { VisitorLayout } from './components/layout/VisitorLayout'
import { ConsultationProvider } from './context/ConsultationContext'

const CVPage = lazy(() => import('./pages/CVPage'))
const MentorsListPage = lazy(() => import('./pages/visitor/MentorsListPage'))
const MentorDetailPage = lazy(() => import('./pages/visitor/MentorDetailPage'))
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'))
const AdminMentorsPage = lazy(() => import('./pages/admin/AdminMentorsPage'))
const AdminMentorFormPage = lazy(() => import('./pages/admin/AdminMentorFormPage'))
const AdminSetupPage = lazy(() => import('./pages/admin/AdminSetupPage'))

function PageFallback() {
  return <div className="page-state">页面加载中…</div>
}

export default function App() {
  return (
    <ConsultationProvider>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<VisitorLayout />}>
            <Route path="/mentors" element={<MentorsListPage />} />
            <Route path="/mentors/:id" element={<MentorDetailPage />} />
          </Route>

          <Route path="/cv" element={<CVPage />} />
          <Route path="/cv/:mentorId" element={<CVPage />} />
          <Route path="/" element={<Navigate to="/cv" replace />} />

          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/setup" element={<AdminSetupPage />} />
          <Route element={<AdminRoute />}>
            <Route path="/admin/mentors" element={<AdminMentorsPage />} />
            <Route path="/admin/mentors/new" element={<AdminMentorFormPage />} />
            <Route path="/admin/mentors/:id/edit" element={<AdminMentorFormPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/cv" replace />} />
        </Routes>
      </Suspense>
    </ConsultationProvider>
  )
}
