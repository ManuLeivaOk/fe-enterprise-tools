// components/auth/RoleGuard.tsx
'use client'

import { useAuth } from '@/src/context/AuthContext'

interface RoleGuardProps {
  children: React.ReactNode
  onlyAdmin?: boolean
}

export function RoleGuard({ children, onlyAdmin = false }: RoleGuardProps) {
  const { isAdmin } = useAuth()

  if (onlyAdmin && !isAdmin) return null

  return <>{children}</>
}
