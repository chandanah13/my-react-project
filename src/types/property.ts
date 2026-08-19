export type PropertyStatus = 'For Sale' | 'For Rent' | 'Sold' | 'New Launch'

export type PropertyType = 'Land' | 'Apartment' | 'Villa' | 'Plot' | 'Commercial'

export type ListingType = 'Sale' | 'Rent'

export type Furnishing = 'Unfurnished' | 'Semi furnished' | 'Fully furnished' | 'Not applicable'

export interface PropertyImage {
  url: string
  alt: string
  publicId?: string
}

/** Property document as returned by the API. */
export interface ApiProperty {
  _id: string
  title: string
  slug: string
  description: string
  price: number
  priceLabel: string
  propertyType: PropertyType
  listingType: ListingType
  status: PropertyStatus
  areaSqft: number
  dimensions: string
  floors: number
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
  createdAt: string
  updatedAt: string
}

/** Shape consumed by the public site components. */
export interface Property {
  id: string
  slug: string
  title: string
  type: PropertyType
  status: PropertyStatus
  price: number
  priceLabel: string
  location: string
  city: string
  address: string
  mapsUrl: string
  contactName: string
  contactPhone: string
  whatsappPhone: string
  bedrooms: number
  bathrooms: number
  areaSqft: number
  dimensions: string
  floors: number
  furnishing: Furnishing
  possession: string
  description: string
  images: PropertyImage[]
  featured: boolean
  highlights: string[]
  amenities: string[]
}
