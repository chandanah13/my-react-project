export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'
).replace(/\/$/, '')

export interface ApiMeta {
  total?: number
  page?: number
  limit?: number
}

export class ApiRequestError extends Error {
  readonly status: number
  readonly details?: unknown

  constructor(status: number, message: string, details?: unknown) {
    super(message)
    this.status = status
    this.details = details
    this.name = 'ApiRequestError'
  }
}

interface RequestOptions {
  method?: string
  body?: unknown
  token?: string | null
  signal?: AbortSignal
}

interface ApiEnvelope<T> {
  success: boolean
  data: T
  meta?: ApiMeta
  error?: { message: string; details?: unknown }
}

export const request = async <T>(
  path: string,
  { method = 'GET', body, token, signal }: RequestOptions = {},
): Promise<{ data: T; meta?: ApiMeta }> => {
  const isFormData = body instanceof FormData

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    signal,
    headers: {
      ...(isFormData || body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: isFormData ? body : body === undefined ? undefined : JSON.stringify(body),
  })

  let payload: ApiEnvelope<T> | undefined
  try {
    payload = (await response.json()) as ApiEnvelope<T>
  } catch {
    payload = undefined
  }

  if (!response.ok || !payload?.success) {
    throw new ApiRequestError(
      response.status,
      payload?.error?.message ?? `Request failed with status ${response.status}`,
      payload?.error?.details,
    )
  }

  return { data: payload.data, meta: payload.meta }
}
