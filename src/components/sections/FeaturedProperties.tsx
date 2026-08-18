import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { PropertyCard } from '../property/PropertyCard'
import { useProperties } from '../../hooks/useProperties'
import { categories, categoryOf, type CategorySlug } from '../../data/categories'
import './FeaturedProperties.css'

type Filter = 'all' | CategorySlug

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...categories.map((category) => ({ value: category.slug as Filter, label: category.shortLabel })),
]

export function FeaturedProperties() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const { properties: featuredProperties, loading, error } = useProperties({
    featured: true,
    limit: 9,
  })

  const visibleProperties = useMemo(
    () =>
      activeFilter === 'all'
        ? featuredProperties
        : featuredProperties.filter((property) => categoryOf(property) === activeFilter),
    [activeFilter, featuredProperties],
  )

  const activeLabel =
    filters.find((filter) => filter.value === activeFilter)?.label.toLowerCase() ?? 'matching'

  return (
    <section className="featured" id="properties">
      <Container>
        <SectionHeading
          eyebrow="Featured listings"
          title="Handpicked land, sites and buildings"
          description="A curated set of properties our team has personally visited and document-verified this month."
        />

        <div className="featured__filters" role="group" aria-label="Filter properties by category">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={
                filter.value === activeFilter
                  ? 'featured__filter featured__filter--active'
                  : 'featured__filter'
              }
              aria-pressed={filter.value === activeFilter}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="featured__empty">Loading featured listings…</p>
        ) : error ? (
          <p className="featured__empty">{error}</p>
        ) : visibleProperties.length > 0 ? (
          <div className="featured__grid">
            {visibleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="featured__empty">
            No featured {activeLabel} listings right now — tell us what you need and we will source
            it.
          </p>
        )}

        <p className="featured__more">
          <Link className="button button--outline" to="/properties">
            See all properties
          </Link>
        </p>
      </Container>
    </section>
  )
}
