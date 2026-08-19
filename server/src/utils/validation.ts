import { z } from 'zod'
import {
  furnishings,
  listingTypes,
  propertyStatuses,
  propertyTypes,
} from '../models/Property.js'

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

const imageSchema = z.object({
  url: z.string().url(),
  alt: z.string().min(1),
  publicId: z.string().optional(),
})

export const createPropertySchema = z.object({
  title: z.string().min(3),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers and hyphens')
    .optional(),
  description: z.string().min(20),
  price: z.number().nonnegative(),
  priceLabel: z.string().min(1).optional(),
  propertyType: z.enum(propertyTypes),
  listingType: z.enum(listingTypes),
  status: z.enum(propertyStatuses).optional(),
  areaSqft: z.number().nonnegative(),
  dimensions: z.string().optional(),
  floors: z.number().int().nonnegative().optional(),
  bedrooms: z.number().int().nonnegative().optional(),
  bathrooms: z.number().int().nonnegative().optional(),
  furnishing: z.enum(furnishings).optional(),
  possession: z.string().optional(),
  address: z.string().min(5),
  locality: z.string().min(2),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
  googleMapsUrl: z.string().url(),
  contactName: z.string().min(2),
  contactNumber: z.string().min(8),
  whatsappNumber: z.string().min(8),
  images: z.array(imageSchema).default([]),
  highlights: z.array(z.string()).default([]),
  amenities: z.array(z.string()).default([]),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
})

export const updatePropertySchema = createPropertySchema.partial()

export const propertyQuerySchema = z.object({
  search: z.string().optional(),
  city: z.string().optional(),
  locality: z.string().optional(),
  propertyType: z.enum(propertyTypes).optional(),
  listingType: z.enum(listingTypes).optional(),
  status: z.enum(propertyStatuses).optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  bedrooms: z.coerce.number().int().nonnegative().optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
  published: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
  sort: z.enum(['relevance', 'price-asc', 'price-desc', 'area-desc', 'newest']).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
})

export type CreatePropertyInput = z.infer<typeof createPropertySchema>
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>
export type PropertyQuery = z.infer<typeof propertyQuerySchema>
