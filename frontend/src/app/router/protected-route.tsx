import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useSessionStore } from '@/entities/user'

import { paths } from './paths'

/** Guarda de rota: manda para o login e volta para onde o usuário estava. */
export function ProtectedRoute() {
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={paths.login} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
