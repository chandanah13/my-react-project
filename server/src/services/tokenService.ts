import jwt, { type SignOptions } from 'jsonwebtoken'
import { env } from '../config/env.js'

export interface AdminTokenPayload {
  sub: string
  email: string
  name: string
}

export const signAdminToken = (payload: AdminTokenPayload): string =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn } as SignOptions)

export const verifyAdminToken = (token: string): AdminTokenPayload =>
  jwt.verify(token, env.jwtSecret) as AdminTokenPayload
