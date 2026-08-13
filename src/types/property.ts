export type PropertyStatus = 'For Sale' | 'For Rent' | 'Sold' | 'New Launch'

export type PropertyType = 'Apartment' | 'Villa' | 'Plot' | 'Commercial'

export type Furnishing = 'Unfurnished' | 'Semi furnished' | 'Fully furnished' | 'Not applicable'

export interface PropertyImage {
  url: string
  alt: string
}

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
  mapQuery: string
  contactName: string
  contactPhone: string
  bedrooms: number
  bathrooms: number
  areaSqft: number
  furnishing: Furnishing
  possession: string
  description: string
  images: PropertyImage[]
  featured: boolean
  highlights: string[]
  amenities: string[]
}
