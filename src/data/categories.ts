import type { Property, PropertyType } from '../types'

export type CategorySlug = 'land' | 'empty-sites' | 'buildings'

export interface CategoryConfig {
  slug: CategorySlug
  label: string
  shortLabel: string
  blurb: string
  description: string
  image: string
  /** Backend property types that belong to this category. */
  propertyTypes: PropertyType[]
  /** Buildings show bedroom/bathroom facts; land and sites do not. */
  showRoomFacts: boolean
}

/**
 * Land parcels are stored with propertyType `Land`. Older listings were created before that type
 * existed and arrive as `Plot`, so land wording in the listing is used as a fallback to keep them
 * in the right category.
 */
const landKeywords = ['land', 'farm', 'agricultur', 'acre', 'estate', 'orchard']

const isLandListing = (property: Property): boolean => {
  const haystack = [property.title, property.description, ...property.highlights]
    .join(' ')
    .toLowerCase()
  return landKeywords.some((keyword) => haystack.includes(keyword))
}

export const categories: CategoryConfig[] = [
  {
    slug: 'land',
    label: 'Land',
    shortLabel: 'Land',
    blurb: 'Agricultural, converted and farmhouse parcels with clean revenue records.',
    description:
      'Acreage in and around Bangalore South and Bangalore West — agricultural, converted and farmhouse land with verified survey numbers, clear titles and road access.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=70',
    propertyTypes: ['Land'],
    showRoomFacts: false,
  },
  {
    slug: 'empty-sites',
    label: 'Empty Sites / Plots',
    shortLabel: 'Empty Sites',
    blurb: 'Approved-layout residential and commercial sites ready for construction.',
    description:
      'BBMP, BDA and approved-layout sites ready to build on — residential dimensions, corner sites and highway-facing commercial plots.',
    image:
      'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=900&q=70',
    propertyTypes: ['Plot'],
    showRoomFacts: false,
  },
  {
    slug: 'buildings',
    label: 'Buildings',
    shortLabel: 'Buildings',
    blurb: 'Apartments, villas and commercial buildings, ready to move in.',
    description:
      'Apartments, villas, independent houses and commercial buildings across Bangalore South and Bangalore West — ready to move in or already generating rental income.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=70',
    propertyTypes: ['Apartment', 'Villa', 'Commercial'],
    showRoomFacts: true,
  },
]

export const getCategory = (slug: string): CategoryConfig | undefined =>
  categories.find((category) => category.slug === slug)

export const categoryOf = (property: Property): CategorySlug => {
  if (property.type === 'Land') {
    return 'land'
  }
  if (property.type !== 'Plot') {
    return 'buildings'
  }
  return isLandListing(property) ? 'land' : 'empty-sites'
}

export const filterByCategory = (properties: Property[], slug: CategorySlug): Property[] =>
  properties.filter((property) => categoryOf(property) === slug)

export const categoryLabelOf = (property: Property): string => {
  const slug = categoryOf(property)
  return categories.find((category) => category.slug === slug)?.shortLabel ?? property.type
}
