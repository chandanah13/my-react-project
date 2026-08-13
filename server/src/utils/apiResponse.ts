import type { Response } from 'express'

export interface ApiMeta {
  total?: number
  page?: number
  limit?: number
  [key: string]: unknown
}

export const sendSuccess = <T>(res: Response, data: T, meta?: ApiMeta, statusCode = 200) =>
  res.status(statusCode).json({ success: true, data, ...(meta ? { meta } : {}) })

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  details?: unknown,
) => res.status(statusCode).json({ success: false, error: { message, ...(details ? { details } : {}) } })
