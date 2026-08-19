import { Router } from 'express'
import {
  createProperty,
  deleteImage,
  deleteProperty,
  getAdminProperties,
  getAdminProperty,
  getAdminStats,
  setFeatured,
  setPublished,
  updateProperty,
  uploadImages as uploadImagesController,
} from '../controllers/propertyController.js'
import { authenticateAdmin } from '../middleware/authenticate.js'
import { uploadImages } from '../middleware/upload.js'
import { validate } from '../middleware/validate.js'
import { createPropertySchema, updatePropertySchema } from '../utils/validation.js'

export const adminPropertyRoutes = Router()

adminPropertyRoutes.use(authenticateAdmin)

adminPropertyRoutes.get('/', getAdminProperties)
adminPropertyRoutes.post('/', validate(createPropertySchema), createProperty)
adminPropertyRoutes.post('/images', uploadImages, uploadImagesController)
adminPropertyRoutes.delete('/images', deleteImage)
adminPropertyRoutes.get('/stats', getAdminStats)
adminPropertyRoutes.get('/:id', getAdminProperty)
adminPropertyRoutes.put('/:id', validate(updatePropertySchema), updateProperty)
adminPropertyRoutes.delete('/:id', deleteProperty)
adminPropertyRoutes.patch('/:id/publish', setPublished(true))
adminPropertyRoutes.patch('/:id/unpublish', setPublished(false))
adminPropertyRoutes.patch('/:id/feature', setFeatured(true))
adminPropertyRoutes.patch('/:id/unfeature', setFeatured(false))
