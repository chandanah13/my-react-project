import { Router } from 'express'
import { login, me } from '../controllers/authController.js'
import { authenticateAdmin } from '../middleware/authenticate.js'
import { validate } from '../middleware/validate.js'
import { loginSchema } from '../utils/validation.js'

export const authRoutes = Router()

authRoutes.post('/login', validate(loginSchema), login)
authRoutes.get('/me', authenticateAdmin, me)
