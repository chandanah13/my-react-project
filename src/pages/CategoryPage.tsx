import { useMemo } from 'react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { PropertyCard } from '../components/property/PropertyCard'
import { EnquiryForm } from '../components/forms/EnquiryForm'
import { sortOptions, type SortOption } from '../components/property/filterOptions'
import { useProperties } from '../hooks/useProperties'
import { categories, filterByCategory, getCategory } from '../data/categories'
import './CategoryPage.css'

export function CategoryPage() {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = getCategory(pathname.replace(/^\/+|\/+$/g, ''))

  const search = searchParams.get('q') ?? ''
  const sort = (searchParams.get('sort') as SortOption) ?? 'relevance'

  const query = useMemo(
    () => ({
      search: search.trim() || undefined,
      sort,
      limit: 100,
    }),
    [search, sort],
  )

  const { properties, loading, error } = useProperties(query)

  if (!category) {
    return <Navigate to="/properties" replace />
  }

  const visibleProperties = filterByCategory(properties, category.slug)

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    setSearchParams(params, { replace: true })
  }

  return (
    <div className="category-page">
      <section
        className="category-page__hero"
        style={{ backgroundImage: `linear-gradient(rgba(6,15,38,0.82), rgba(6,15,38,0.82)), url(${category.image})` }}
      >
        <Container>
          <p className="category-page__eyebrow">Categories</p>
          <h1 className="category-page__title">{category.label}</h1>
          <p className="category-page__lead">{category.description}</p>

          <ul className="category-page__switch">
            {categories.map((item) => (
              <li key={item.slug}>
                <Link
                  className={
                    item.slug === category.slug
                      ? 'category-page__chip category-page__chip--active'
                      : 'category-page__chip'
                  }
                  to={`/${item.slug}`}
                >
                  {item.shortLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link className="category-page__chip" to="/properties">
                All properties
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <Container className="category-page__body">
        <div className="category-page__toolbar">
          <label className="category-page__search">
            <span className="category-page__label">Search {category.shortLabel.toLowerCase()}</span>
            <input
              type="search"
              placeholder="Locality, title or landmark"
              value={search}
              onChange={(event) => updateParam('q', event.target.value)}
            />
          </label>

          <label className="category-page__sort">
            <span className="category-page__label">Sort by</span>
            <select value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <p className="category-page__count">
            {loading
              ? 'Loading…'
              : `${visibleProperties.length} ${visibleProperties.length === 1 ? 'listing' : 'listings'}`}
          </p>
        </div>

        {error ? (
          <p className="category-page__empty">{error}</p>
        ) : loading ? (
          <p className="category-page__empty">Loading listings…</p>
        ) : visibleProperties.length > 0 ? (
          <div className="category-page__grid">
            {visibleProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="category-page__empty">
            No {category.shortLabel.toLowerCase()} listings match right now — send us your
            requirement and we will source it.
          </p>
        )}
      </Container>

      <section className="category-page__enquiry">
        <Container className="category-page__enquiry-inner">
          <div>
            <h2 className="category-page__enquiry-title">
              Looking for something specific in {category.shortLabel.toLowerCase()}?
            </h2>
            <p className="category-page__enquiry-text">
              Many of our parcels are sold before they reach the website. Tell us your budget and
              preferred location and we will share matching options directly.
            </p>
          </div>
          <EnquiryForm title="Share your requirement" />
        </Container>
      </section>
    </div>
  )
}
