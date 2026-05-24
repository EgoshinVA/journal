import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '@/app/store/hooks'
import { JournalPage } from '@/pages/journal/JournalPage'
import { AuthPage } from '@/pages/auth/AuthPage'
import { ReferencesPage } from '@/pages/references/ReferencesPage'

function ProtectedRoute() {
  const token = useAppSelector((state) => state.auth.accessToken)
  return token ? <Outlet /> : <Navigate to="/login" replace />
}

function AdminRoute() {
  const user = useAppSelector((state) => state.auth.user)
  if (!user) return <Navigate to="/login" replace />
  return user.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />
}

function PublicRoute() {
  const token = useAppSelector((state) => state.auth.accessToken)
  return token ? <Navigate to="/" replace /> : <Outlet />
}

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/', element: <JournalPage /> },
    ],
  },
  {
    element: <AdminRoute />,
    children: [
      { path: '/references', element: <ReferencesPage /> },
    ],
  },
  {
    element: <PublicRoute />,
    children: [{ path: '/login', element: <AuthPage /> }],
  },
])
