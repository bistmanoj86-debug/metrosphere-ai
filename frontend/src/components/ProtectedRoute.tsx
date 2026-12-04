import { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAuthStore } from '@/context/AuthContext'
import { LoadingScreen } from './LoadingScreen'

interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: ('admin' | 'user' | 'superadmin')[]
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {

  const {
    isAuthenticated,
    isLoading,
    user,
  } = useAuthStore()

  const location = useLocation()

  if (isLoading) {
    return <LoadingScreen />
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    )
  }

  if (
    requiredRole &&
    user &&
    !requiredRole.includes(user.role)
  ) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    )
  }

  return children
}