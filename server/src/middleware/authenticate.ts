import type { NextFunction, Request, Response } from 'express'
import { ApiError } from '../utils/apiError.js'
import { verifyAdminToken, type AdminTokenPayload } from '../services/tokenService.js'

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      admin?: AdminTokenPayload
    }
  }
}

export const authenticateAdmin = (req: Request, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization

  if (!header?.startsWith('Bearer ')) {
    next(ApiError.unauthorized('Missing bearer token'))
    return
  }

  try {
    req.admin = verifyAdminToken(header.slice('Bearer '.length).trim())
    next()
  } catch {
    next(ApiError.unauthorized('Invalid or expired token'))
  }
}
