import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { PropertyCard } from '../components/property/PropertyCard'
import { PropertyFilters } from '../components/property/PropertyFilters'
import {
  defaultFilters,
  type PropertyFilterValues,
  type SortOption,
} from '../components/property/filterOptions'
import { properties } from '../data/properties'
import type { Property, PropertyStatus, PropertyType } from '../types'
import './PropertiesPage.css'

const matchesSearch = (property: Property, search: string) => {
  const term = search.trim().toLowerCase()
  if (!term) {
    return true
  }

  return [
    property.title,
    property.location,
    property.city,
    property.address,
    property.type,
    property.status,
    ...property.highlights,
  ]
    .join(' ')
    .toLowerCase()
    .includes(term)
}

const sortProperties = (list: Property[], sort: SortOption) => {
  const sorted = [...list]

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'area-desc':
      return sorted.sort((a, b) => b.areaSqft - a.areaSqft)
    default:
      return sorted.sort((a, b) => Number(b.featured) - Number(a.featured))
  }
}

export function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: PropertyFilterValues = useMemo(
    () => ({
      search: searchParams.get('q') ?? defaultFilters.search,
      type: (searchParams.get('type') as PropertyType | 'All') ?? defaultFilters.type,
      status: (searchParams.get('status') as PropertyStatus | 'All') ?? defaultFilters.status,
      bedrooms: Number(searchParams.get('beds') ?? defaultFilters.bedrooms),
      sort: (searchParams.get('sort') as SortOption) ?? defaultFilters.sort,
    }),
    [searchParams],
  )

  const visibleProperties = useMemo(() => {
    const filtered = properties.filter(
      (property) =>
        matchesSearch(property, filters.search) &&
        (filters.type === 'All' || property.type === filters.type) &&
        (filters.status === 'All' || property.status === filters.status) &&
        (filters.bedrooms === 0 || property.bedrooms >= filters.bedrooms),
    )

    return sortProperties(filtered, filters.sort)
  }, [filters])

  const handleChange = (next: PropertyFilterValues) => {
    const params = new URLSearchParams()
    if (next.search.trim()) {
      params.set('q', next.search)
    }
    if (next.type !== 'All') {
      params.set('type', next.type)
    }
    if (next.status !== 'All') {
      params.set('status', next.status)
    }
    if (next.bedrooms > 0) {
      params.set('beds', String(next.bedrooms))
    }
    if (next.sort !== 'relevance') {
      params.set('sort', next.sort)
    }

    setSearchParams(params, { replace: true })
  }

  return (
    <div className="properties-page">
      <section className="properties-page__intro">
        <Container>
          <p className="properties-page__eyebrow">Properties</p>
          <h1 className="properties-page__title">Every listing we are handling right now</h1>
          <p className="properties-page__lead">
            Apartments, villas, plots and commercial spaces across Bengaluru — each one title-checked
            and visited by our team before it goes live.
          </p>
        </Container>
      </section>

      <Container className="properties-page__body">
        <PropertyFilters
          values={filters}
          resultCount={visibleProperties.length}
          onChange={handleChange}
          onReset={() => setSearchParams(new URLSearchParams(), { replace: true })}
        />

        {visibleProperties.length > 0 ? (
          <div className="properties-page__grid">
            {visibleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="properties-page__empty">
            No properties match these filters yet. Widen the search or tell us what you need and we
            will source it.
          </p>
        )}
      </Container>
    </div>
  )
}
