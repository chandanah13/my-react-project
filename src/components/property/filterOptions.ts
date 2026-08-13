import type { PropertyStatus, PropertyType } from '../../types'

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'area-desc'

export interface PropertyFilterValues {
  search: string
  type: PropertyType | 'All'
  status: PropertyStatus | 'All'
  bedrooms: number
  sort: SortOption
}

export const defaultFilters: PropertyFilterValues = {
  search: '',
  type: 'All',
  status: 'All',
  bedrooms: 0,
  sort: 'relevance',
}

export const typeOptions: (PropertyType | 'All')[] = [
  'All',
  'Apartment',
  'Villa',
  'Plot',
  'Commercial',
]

export const statusOptions: (PropertyStatus | 'All')[] = [
  'All',
  'For Sale',
  'For Rent',
  'New Launch',
  'Sold',
]

export const bedroomOptions = [0, 1, 2, 3, 4]

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'area-desc', label: 'Largest area' },
]
