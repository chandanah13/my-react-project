import { Schema, model, type HydratedDocument } from 'mongoose'

export const propertyTypes = ['Land', 'Apartment', 'Villa', 'Plot', 'Commercial'] as const
export const listingTypes = ['Sale', 'Rent'] as const
export const propertyStatuses = ['For Sale', 'For Rent', 'Sold', 'New Launch'] as const
export const furnishings = [
  'Unfurnished',
  'Semi furnished',
  'Fully furnished',
  'Not applicable',
] as const

export type PropertyType = (typeof propertyTypes)[number]
export type ListingType = (typeof listingTypes)[number]
export type PropertyStatus = (typeof propertyStatuses)[number]
export type Furnishing = (typeof furnishings)[number]

export interface PropertyImage {
  url: string
  alt: string
  publicId?: string
}

export interface PropertyAttrs {
  title: string
  slug: string
  description: string
  price: number
  priceLabel: string
  propertyType: PropertyType
  listingType: ListingType
  status: PropertyStatus
  areaSqft: number
  /** Plot/lot frontage x depth, e.g. "30 x 40 ft". */
  dimensions?: string
  /** Number of floors in a building. */
  floors?: number
  bedrooms: number
  bathrooms: number
  furnishing: Furnishing
  possession: string
  address: string
  locality: string
  city: string
  state: string
  pincode: string
  googleMapsUrl: string
  contactName: string
  contactNumber: string
  whatsappNumber: string
  images: PropertyImage[]
  highlights: string[]
  amenities: string[]
  featured: boolean
  published: boolean
}

export type PropertyDocument = HydratedDocument<PropertyAttrs>

const imageSchema = new Schema<PropertyImage>(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true },
  },
  { _id: false },
)

const propertySchema = new Schema<PropertyAttrs>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    priceLabel: { type: String, required: true, trim: true },
    propertyType: { type: String, required: true, enum: propertyTypes },
    listingType: { type: String, required: true, enum: listingTypes },
    status: { type: String, required: true, enum: propertyStatuses },
    areaSqft: { type: Number, required: true, min: 0 },
    dimensions: { type: String, default: '', trim: true },
    floors: { type: Number, default: 0, min: 0 },
    bedrooms: { type: Number, default: 0, min: 0 },
    bathrooms: { type: Number, default: 0, min: 0 },
    furnishing: { type: String, enum: furnishings, default: 'Unfurnished' },
    possession: { type: String, default: 'Ready to move', trim: true },
    address: { type: String, required: true, trim: true },
    locality: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    googleMapsUrl: { type: String, required: true, trim: true },
    contactName: { type: String, required: true, trim: true },
    contactNumber: { type: String, required: true, trim: true },
    whatsappNumber: { type: String, required: true, trim: true },
    images: { type: [imageSchema], default: [] },
    highlights: { type: [String], default: [] },
    amenities: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
  },
  { timestamps: true },
)

propertySchema.index({ title: 'text', locality: 'text', city: 'text', address: 'text' })

export const Property = model<PropertyAttrs>('Property', propertySchema)
