import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { PropertyCard } from '../property/PropertyCard'
import { featuredProperties } from '../../data/properties'
import type { PropertyType } from '../../types'
import './FeaturedProperties.css'

type Filter = 'All' | PropertyType

const filters: Filter[] = ['All', 'Apartment', 'Villa', 'Plot', 'Commercial']

export function FeaturedProperties() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')

  const visibleProperties = useMemo(
    () =>
      activeFilter === 'All'
        ? featuredProperties
        : featuredProperties.filter((property) => property.type === activeFilter),
    [activeFilter],
  )

  return (
    <section className="featured" id="properties">
      <Container>
        <SectionHeading
          eyebrow="Featured listings"
          title="Handpicked properties across Bengaluru"
          description="A small, curated set of homes, plots and commercial spaces our team has personally verified this month."
        />

        <div className="featured__filters" role="group" aria-label="Filter properties by type">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={
                filter === activeFilter
                  ? 'featured__filter featured__filter--active'
                  : 'featured__filter'
              }
              aria-pressed={filter === activeFilter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {visibleProperties.length > 0 ? (
          <div className="featured__grid">
            {visibleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="featured__empty">
            No {activeFilter.toLowerCase()} listings right now — tell us what you need and we will
            source it.
          </p>
        )}

        <p className="featured__more">
          <Link className="featured__more-link" to="/properties">
            See all properties
          </Link>
        </p>
      </Container>
    </section>
  )
}
