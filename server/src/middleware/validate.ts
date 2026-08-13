import type { NextFunction, Request, Response } from 'express'
import type { ZodType } from 'zod'
import { ApiError } from '../utils/apiError.js'

type Source = 'body' | 'query' | 'params'

export const validate =
  (schema: ZodType, source: Source = 'body') =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source])

    if (!result.success) {
      next(
        ApiError.badRequest(
          'Validation failed',
          result.error.issues.map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        ),
      )
      return
    }

    if (source === 'body') {
      req.body = result.data
    } else {
      Object.defineProperty(req, `validated${source[0].toUpperCase()}${source.slice(1)}`, {
        value: result.data,
        configurable: true,
      })
    }

    next()
  }
