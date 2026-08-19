import {
  createProperty as createPropertyRecord,
  deleteProperty as deletePropertyRecord,
  getPropertyByIdOrSlug,
  getPropertyStats,
  listProperties,
  setPropertyFlag,
  updateProperty as updatePropertyRecord,
} from '../services/propertyService.js'
import { deletePropertyImage, uploadPropertyImages } from '../services/cloudinaryService.js'
import { ApiError } from '../utils/apiError.js'
import { sendSuccess } from '../utils/apiResponse.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { propertyQuerySchema, type CreatePropertyInput, type UpdatePropertyInput } from '../utils/validation.js'

const idParam = (params: Record<string, string | string[]>): string => {
  const value = params.id
  return Array.isArray(value) ? value[0] : value
}

const parseQuery = (query: unknown) => {
  const result = propertyQuerySchema.safeParse(query)
  if (!result.success) {
    throw ApiError.badRequest(
      'Invalid query parameters',
      result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    )
  }
  return result.data
}

export const getPublishedProperties = asyncHandler(async (req, res) => {
  const query = parseQuery(req.query)
  const { items, total, page, limit } = await listProperties({ ...query, published: true })
  return sendSuccess(res, items, { total, page, limit })
})

export const getPublishedProperty = asyncHandler(async (req, res) => {
  const property = await getPropertyByIdOrSlug(idParam(req.params), true)
  return sendSuccess(res, property)
})

export const getAdminProperties = asyncHandler(async (req, res) => {
  const query = parseQuery(req.query)
  const { items, total, page, limit } = await listProperties(query)
  return sendSuccess(res, items, { total, page, limit })
})

export const getAdminStats = asyncHandler(async (_req, res) => {
  const stats = await getPropertyStats()
  return sendSuccess(res, stats)
})

export const getAdminProperty = asyncHandler(async (req, res) => {
  const property = await getPropertyByIdOrSlug(idParam(req.params), false)
  return sendSuccess(res, property)
})

export const createProperty = asyncHandler(async (req, res) => {
  const property = await createPropertyRecord(req.body as CreatePropertyInput)
  return sendSuccess(res, property, undefined, 201)
})

export const updateProperty = asyncHandler(async (req, res) => {
  const property = await updatePropertyRecord(idParam(req.params), req.body as UpdatePropertyInput)
  return sendSuccess(res, property)
})

export const deleteProperty = asyncHandler(async (req, res) => {
  const id = idParam(req.params)
  await deletePropertyRecord(id)
  return sendSuccess(res, { id, deleted: true })
})

export const setPublished = (published: boolean) =>
  asyncHandler(async (req, res) => {
    const property = await setPropertyFlag(idParam(req.params), 'published', published)
    return sendSuccess(res, property)
  })

export const setFeatured = (featured: boolean) =>
  asyncHandler(async (req, res) => {
    const property = await setPropertyFlag(idParam(req.params), 'featured', featured)
    return sendSuccess(res, property)
  })

export const deleteImage = asyncHandler(async (req, res) => {
  const { publicId } = (req.body ?? {}) as { publicId?: string }

  if (!publicId) {
    throw ApiError.badRequest('publicId is required')
  }

  await deletePropertyImage(publicId)
  return sendSuccess(res, { publicId, deleted: true })
})

export const uploadImages = asyncHandler(async (req, res) => {
  const files = (req.files as Express.Multer.File[] | undefined) ?? []

  if (files.length === 0) {
    throw ApiError.badRequest('Attach at least one image in the "images" field')
  }

  const images = await uploadPropertyImages(files)
  return sendSuccess(res, images, undefined, 201)
})
