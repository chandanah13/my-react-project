import type { FilterQuery, SortOrder } from 'mongoose'
import { Property, type PropertyAttrs, type PropertyDocument } from '../models/Property.js'
import { deletePropertyImage } from './cloudinaryService.js'
import { ApiError } from '../utils/apiError.js'
import { buildPriceLabel } from '../utils/price.js'
import { slugify } from '../utils/slug.js'
import type {
  CreatePropertyInput,
  PropertyQuery,
  UpdatePropertyInput,
} from '../utils/validation.js'

const statusFor = (input: Pick<CreatePropertyInput, 'listingType'>) =>
  input.listingType === 'Rent' ? ('For Rent' as const) : ('For Sale' as const)

const ensureUniqueSlug = async (base: string, excludeId?: string): Promise<string> => {
  const root = slugify(base) || 'property'
  let candidate = root
  let suffix = 2

  while (
    await Property.exists({ slug: candidate, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })
  ) {
    candidate = `${root}-${suffix}`
    suffix += 1
  }

  return candidate
}

const sortFor = (sort: PropertyQuery['sort']): Record<string, SortOrder> => {
  switch (sort) {
    case 'price-asc':
      return { price: 1 }
    case 'price-desc':
      return { price: -1 }
    case 'area-desc':
      return { areaSqft: -1 }
    case 'newest':
      return { createdAt: -1 }
    default:
      return { featured: -1, createdAt: -1 }
  }
}

export const buildPropertyFilter = (query: PropertyQuery): FilterQuery<PropertyAttrs> => {
  const filter: FilterQuery<PropertyAttrs> = {}

  if (query.published !== undefined) {
    filter.published = query.published
  }
  if (query.featured !== undefined) {
    filter.featured = query.featured
  }
  if (query.propertyType) {
    filter.propertyType = query.propertyType
  }
  if (query.listingType) {
    filter.listingType = query.listingType
  }
  if (query.status) {
    filter.status = query.status
  }
  if (query.city) {
    filter.city = new RegExp(query.city, 'i')
  }
  if (query.locality) {
    filter.locality = new RegExp(query.locality, 'i')
  }
  if (query.bedrooms) {
    filter.bedrooms = { $gte: query.bedrooms }
  }
  if (query.minPrice !== undefined || query.maxPrice !== undefined) {
    filter.price = {
      ...(query.minPrice !== undefined ? { $gte: query.minPrice } : {}),
      ...(query.maxPrice !== undefined ? { $lte: query.maxPrice } : {}),
    }
  }
  if (query.search) {
    const term = new RegExp(query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
    filter.$or = [
      { title: term },
      { locality: term },
      { city: term },
      { address: term },
      { description: term },
    ]
  }

  return filter
}

export const listProperties = async (query: PropertyQuery) => {
  const filter = buildPropertyFilter(query)
  const page = query.page ?? 1
  const limit = query.limit ?? 50

  const [items, total] = await Promise.all([
    Property.find(filter)
      .sort(sortFor(query.sort))
      .skip((page - 1) * limit)
      .limit(limit),
    Property.countDocuments(filter),
  ])

  return { items, total, page, limit }
}

export const getPropertyByIdOrSlug = async (
  identifier: string,
  onlyPublished: boolean,
): Promise<PropertyDocument> => {
  const isObjectId = /^[a-f\d]{24}$/i.test(identifier)
  const property = await Property.findOne({
    ...(isObjectId ? { _id: identifier } : { slug: identifier }),
    ...(onlyPublished ? { published: true } : {}),
  })

  if (!property) {
    throw ApiError.notFound('Property not found')
  }

  return property
}

export const createProperty = async (input: CreatePropertyInput): Promise<PropertyDocument> => {
  const slug = await ensureUniqueSlug(input.slug ?? input.title)

  return Property.create({
    ...input,
    slug,
    status: input.status ?? statusFor(input),
    priceLabel: input.priceLabel ?? buildPriceLabel(input.price, input.listingType),
  })
}

export const updateProperty = async (
  id: string,
  input: UpdatePropertyInput,
): Promise<PropertyDocument> => {
  const property = await getPropertyByIdOrSlug(id, false)

  if (input.slug && input.slug !== property.slug) {
    property.slug = await ensureUniqueSlug(input.slug, property.id)
  }

  Object.assign(property, { ...input, slug: property.slug })

  if (input.price !== undefined || input.listingType !== undefined) {
    property.priceLabel =
      input.priceLabel ?? buildPriceLabel(property.price, property.listingType)
  }

  await property.save()
  return property
}

export const deleteProperty = async (id: string): Promise<void> => {
  const property = await getPropertyByIdOrSlug(id, false)
  const publicIds = property.images
    .map((image) => image.publicId)
    .filter((publicId): publicId is string => Boolean(publicId))

  await property.deleteOne()
  await Promise.all(publicIds.map((publicId) => deletePropertyImage(publicId)))
}

export const setPropertyFlag = async (
  id: string,
  flag: 'published' | 'featured',
  value: boolean,
): Promise<PropertyDocument> => {
  const property = await getPropertyByIdOrSlug(id, false)
  property[flag] = value
  await property.save()
  return property
}

export interface PropertyStats {
  total: number
  land: number
  plots: number
  commercial: number
  published: number
  unpublished: number
  featured: number
}

export const getPropertyStats = async (): Promise<PropertyStats> => {
  const [total, land, plots, commercial, published, featured] = await Promise.all([
    Property.countDocuments({}),
    Property.countDocuments({ propertyType: 'Land' }),
    Property.countDocuments({ propertyType: 'Plot' }),
    Property.countDocuments({ propertyType: 'Commercial' }),
    Property.countDocuments({ published: true }),
    Property.countDocuments({ featured: true }),
  ])

  return { total, land, plots, commercial, published, unpublished: total - published, featured }
}
