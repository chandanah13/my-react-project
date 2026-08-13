export type PropertyStatus = 'For Sale' | 'For Rent' | 'Sold' | 'New Launch'

export type PropertyType = 'Apartment' | 'Villa' | 'Plot' | 'Commercial'

export interface Property {
  id: string
  title: string
  type: PropertyType
  status: PropertyStatus
  priceLabel: string
  location: string
  city: string
  bedrooms: number
  bathrooms: number
  areaSqft: number
  imageUrl: string
  imageAlt: string
  featured: boolean
  highlights: string[]
}
