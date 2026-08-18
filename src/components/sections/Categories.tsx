import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { useProperties } from '../../hooks/useProperties'
import { categories, filterByCategory } from '../../data/categories'
import './Categories.css'

export function Categories() {
  const { properties, loading } = useProperties({ limit: 100 })

  return (
    <section className="categories" id="categories">
      <Container>
        <SectionHeading
          eyebrow="Browse by category"
          title="Land, empty sites and buildings"
          description="Three clear categories so you can go straight to the kind of property you are looking for."
        />

        <div className="categories__grid">
          {categories.map((category) => {
            const matches = filterByCategory(properties, category.slug)
            const cover = matches.find((property) => property.images.length > 0)?.images[0]

            return (
              <Link className="categories__card" key={category.slug} to={`/${category.slug}`}>
                <span className="categories__media">
                  <img
                    className="categories__image"
                    src={cover?.url ?? category.image}
                    alt={cover?.alt ?? category.label}
                    loading="lazy"
                  />
                </span>
                <span className="categories__body">
                  <span className="categories__count">
                    {loading
                      ? 'Loading…'
                      : `${matches.length} ${matches.length === 1 ? 'listing' : 'listings'}`}
                  </span>
                  <span className="categories__title">{category.label}</span>
                  <span className="categories__text">{category.blurb}</span>
                  <span className="categories__cta">
                    View {category.shortLabel.toLowerCase()} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
