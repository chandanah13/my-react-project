import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { useProperties } from '../../hooks/useProperties'
import './Gallery.css'

interface GalleryItem {
  url: string
  alt: string
  slug: string
  title: string
}

export function Gallery() {
  const { properties, loading, error } = useProperties({ limit: 12 })

  const items: GalleryItem[] = properties
    .flatMap((property) =>
      property.images.slice(0, 2).map((image) => ({
        url: image.url,
        alt: image.alt,
        slug: property.slug,
        title: property.title,
      })),
    )
    .slice(0, 8)

  return (
    <section className="gallery" id="gallery">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="A look at our recent listings"
          description="Photographs from land parcels, approved sites and buildings currently listed with us."
        />

        {loading ? (
          <p className="gallery__note">Loading gallery…</p>
        ) : error ? (
          <p className="gallery__note">{error}</p>
        ) : items.length === 0 ? (
          <p className="gallery__note">Photographs will appear here as listings are published.</p>
        ) : (
          <ul className="gallery__grid">
            {items.map((item, index) => (
              <li className="gallery__item" key={`${item.slug}-${index}`}>
                <Link className="gallery__link" to={`/properties/${item.slug}`}>
                  <img className="gallery__image" src={item.url} alt={item.alt} loading="lazy" />
                  <span className="gallery__caption">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}
