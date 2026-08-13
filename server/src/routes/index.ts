import { Router } from 'express'
import { adminPropertyRoutes } from './adminPropertyRoutes.js'
import { authRoutes } from './authRoutes.js'
import { propertyRoutes } from './propertyRoutes.js'

export const apiRoutes = Router()

apiRoutes.get('/health', (_req, res) => {
  res.json({ success: true, data: { status: 'ok', uptime: process.uptime() } })
})

apiRoutes.use('/auth', authRoutes)
apiRoutes.use('/properties', propertyRoutes)
apiRoutes.use('/admin/properties', adminPropertyRoutes)
