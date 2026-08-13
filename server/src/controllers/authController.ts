import { Admin } from '../models/Admin.js'
import { signAdminToken } from '../services/tokenService.js'
import { ApiError } from '../utils/apiError.js'
import { sendSuccess } from '../utils/apiResponse.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import type { loginSchema } from '../utils/validation.js'
import type { z } from 'zod'

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body as z.infer<typeof loginSchema>
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+passwordHash')

  if (!admin || !(await admin.verifyPassword(password))) {
    throw ApiError.unauthorized('Invalid email or password')
  }

  const token = signAdminToken({ sub: admin.id, email: admin.email, name: admin.name })

  return sendSuccess(res, {
    token,
    admin: { id: admin.id, email: admin.email, name: admin.name },
  })
})

export const me = asyncHandler(async (req, res) => {
  if (!req.admin) {
    throw ApiError.unauthorized()
  }

  return sendSuccess(res, {
    admin: { id: req.admin.sub, email: req.admin.email, name: req.admin.name },
  })
})
