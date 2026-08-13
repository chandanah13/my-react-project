import { request } from './client'

export interface AdminUser {
  id: string
  email: string
  name: string
}

export const loginAdmin = async (
  email: string,
  password: string,
): Promise<{ token: string; admin: AdminUser }> => {
  const { data } = await request<{ token: string; admin: AdminUser }>('/auth/login', {
    method: 'POST',
    body: { email, password },
  })
  return data
}

export const fetchCurrentAdmin = async (token: string): Promise<AdminUser> => {
  const { data } = await request<{ admin: AdminUser }>('/auth/me', { token })
  return data.admin
}
