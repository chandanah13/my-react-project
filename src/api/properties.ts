import { request } from './client'
import { toProperty } from './mappers'
import type { ApiProperty, Property, PropertyImage } from '../types'

export interface PropertyQueryParams {
  search?: string
  city?: string
  locality?: string
  propertyType?: string
  listingType?: string
  status?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  featured?: boolean
  published?: boolean
  sort?: string
  page?: number
  limit?: number
}

const toQueryString = (params: PropertyQueryParams): string => {
  const search = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === '' || value === null) {
      return
    }
    search.set(key, String(value))
  })

  const query = search.toString()
  return query ? `?${query}` : ''
}

export const fetchPublishedProperties = async (
  params: PropertyQueryParams = {},
  signal?: AbortSignal,
): Promise<Property[]> => {
  const { data } = await request<ApiProperty[]>(`/properties${toQueryString(params)}`, { signal })
  return data.map(toProperty)
}

export const fetchPublishedProperty = async (
  slugOrId: string,
  signal?: AbortSignal,
): Promise<Property> => {
  const { data } = await request<ApiProperty>(`/properties/${slugOrId}`, { signal })
  return toProperty(data)
}

export const fetchAdminProperties = async (
  token: string,
  params: PropertyQueryParams = {},
  signal?: AbortSignal,
): Promise<ApiProperty[]> => {
  const { data } = await request<ApiProperty[]>(`/admin/properties${toQueryString(params)}`, {
    token,
    signal,
  })
  return data
}

export interface AdminStats {
  total: number
  land: number
  plots: number
  commercial: number
  published: number
  unpublished: number
  featured: number
}

export const fetchAdminStats = async (token: string, signal?: AbortSignal): Promise<AdminStats> => {
  const { data } = await request<AdminStats>('/admin/properties/stats', { token, signal })
  return data
}

export const fetchAdminProperty = async (
  token: string,
  id: string,
  signal?: AbortSignal,
): Promise<ApiProperty> => {
  const { data } = await request<ApiProperty>(`/admin/properties/${id}`, { token, signal })
  return data
}

export const createAdminProperty = async (
  token: string,
  input: Record<string, unknown>,
): Promise<ApiProperty> => {
  const { data } = await request<ApiProperty>('/admin/properties', {
    method: 'POST',
    token,
    body: input,
  })
  return data
}

export const updateAdminProperty = async (
  token: string,
  id: string,
  input: Record<string, unknown>,
): Promise<ApiProperty> => {
  const { data } = await request<ApiProperty>(`/admin/properties/${id}`, {
    method: 'PUT',
    token,
    body: input,
  })
  return data
}

export const deleteAdminProperty = async (token: string, id: string): Promise<void> => {
  await request(`/admin/properties/${id}`, { method: 'DELETE', token })
}

export const setAdminPropertyPublished = async (
  token: string,
  id: string,
  published: boolean,
): Promise<ApiProperty> => {
  const { data } = await request<ApiProperty>(
    `/admin/properties/${id}/${published ? 'publish' : 'unpublish'}`,
    { method: 'PATCH', token },
  )
  return data
}

export const setAdminPropertyFeatured = async (
  token: string,
  id: string,
  featured: boolean,
): Promise<ApiProperty> => {
  const { data } = await request<ApiProperty>(
    `/admin/properties/${id}/${featured ? 'feature' : 'unfeature'}`,
    { method: 'PATCH', token },
  )
  return data
}

export const deleteAdminPropertyImage = async (token: string, publicId: string): Promise<void> => {
  await request('/admin/properties/images', {
    method: 'DELETE',
    token,
    body: { publicId },
  })
}

export const uploadAdminPropertyImages = async (
  token: string,
  files: File[],
): Promise<PropertyImage[]> => {
  const form = new FormData()
  files.forEach((file) => form.append('images', file))

  const { data } = await request<PropertyImage[]>('/admin/properties/images', {
    method: 'POST',
    token,
    body: form,
  })
  return data
}
