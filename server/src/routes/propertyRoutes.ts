import { Router } from 'express'
import {
  getPublishedProperties,
  getPublishedProperty,
} from '../controllers/propertyController.js'

export const propertyRoutes = Router()

propertyRoutes.get('/', getPublishedProperties)
propertyRoutes.get('/:id', getPublishedProperty)
