import React from 'react'
import { Navigate, useLocation } from 'react-router'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated, selectIsNewUser } from '../store/slices/authSlice'

export const ProtectedRoute = ({ element }) => {
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isNewUser = useSelector(selectIsNewUser)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  // If user is new and trying to access dashboard, redirect to step1
  if (isNewUser && location.pathname === '/dashboard') {
    return <Navigate to="/step1" replace />
  }

  return element
}

export default ProtectedRoute


