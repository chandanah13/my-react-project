import { createContext, useContext } from 'react'
import type { AdminUser } from '../api/auth'

export interface AdminAuthValue {
  admin: AdminUser | null
  token: string | null
  initialising: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const AdminAuthContext = createContext<AdminAuthValue | undefined>(undefined)

export const useAdminAuth = (): AdminAuthValue => {
  const value = useContext(AdminAuthContext)
  if (!value) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  }
  return value
}

export const ADMIN_TOKEN_STORAGE_KEY = 'skre.admin.token'
