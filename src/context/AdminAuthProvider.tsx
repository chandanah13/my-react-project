import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { fetchCurrentAdmin, loginAdmin, type AdminUser } from '../api/auth'
import { ADMIN_TOKEN_STORAGE_KEY, AdminAuthContext } from './adminAuthContext'

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY),
  )
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [initialising, setInitialising] = useState(Boolean(token))

  useEffect(() => {
    if (!token) {
      setAdmin(null)
      setInitialising(false)
      return
    }

    let active = true
    setInitialising(true)

    fetchCurrentAdmin(token)
      .then((user) => {
        if (active) {
          setAdmin(user)
        }
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY)
          setToken(null)
          setAdmin(null)
        }
      })
      .finally(() => {
        if (active) {
          setInitialising(false)
        }
      })

    return () => {
      active = false
    }
  }, [token])

  const login = useCallback(async (email: string, password: string) => {
    const result = await loginAdmin(email, password)
    localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, result.token)
    setToken(result.token)
    setAdmin(result.admin)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY)
    setToken(null)
    setAdmin(null)
  }, [])

  const value = useMemo(
    () => ({ admin, token, initialising, login, logout }),
    [admin, token, initialising, login, logout],
  )

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}
