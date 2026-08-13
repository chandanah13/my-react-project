import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { Badge } from '../components/ui/Badge'
import { LinkButton } from '../components/ui/Button'
import { ImageGallery } from '../components/property/ImageGallery'
import { PropertyCard } from '../components/property/PropertyCard'
import { telHref, whatsappHref } from '../data/site'
import { useProperty } from '../hooks/useProperty'
import { useProperties } from '../hooks/useProperties'
import { NotFoundPage } from './NotFoundPage'
import './PropertyDetailsPage.css'

export function PropertyDetailsPage() {
  const { slug } = useParams()
  const { property, loading, notFound, error } = useProperty(slug)
  const { properties: sameType } = useProperties({ propertyType: property?.type, limit: 4 })

  if (loading) {
    return (
      <div className="details">
        <Container>
          <p className="details__text">Loading property…</p>
        </Container>
      </div>
    )
  }

  if (notFound || !property) {
    return <NotFoundPage />
  }

  if (error) {
    return (
      <div className="details">
        <Container>
          <p className="details__text">{error}</p>
        </Container>
      </div>
    )
  }

  const similar = sameType.filter((item) => item.id !== property.id).slice(0, 3)
  const facts = [
    { label: 'Type', value: property.type },
    { label: 'Status', value: property.status },
    property.bedrooms > 0 ? { label: 'Bedrooms', value: `${property.bedrooms}` } : null,
    property.bathrooms > 0 ? { label: 'Bathrooms', value: `${property.bathrooms}` } : null,
    { label: 'Built-up area', value: `${property.areaSqft.toLocaleString('en-IN')} sqft` },
    { label: 'Furnishing', value: property.furnishing },
    { label: 'Possession', value: property.possession },
  ].filter((fact) => fact !== null)

  return (
    <div className="details">
      <Container>
        <nav className="details__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/properties">Properties</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{property.title}</span>
        </nav>

        <div className="details__layout">
          <div className="details__main">
            <ImageGallery images={property.images} title={property.title} />

            <header className="details__header">
              <div className="details__badges">
                <Badge tone={property.status === 'Sold' ? 'muted' : 'accent'}>
                  {property.status}
                </Badge>
                <Badge tone="brand">{property.type}</Badge>
              </div>
              <h1 className="details__title">{property.title}</h1>
              <p className="details__address">{property.address}</p>
              <p className="details__price">{property.priceLabel}</p>
            </header>

            <section className="details__section" aria-label="Key facts">
              <dl className="details__facts">
                {facts.map((fact) => (
                  <div className="details__fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="details__section">
              <h2 className="details__heading">About this property</h2>
              <p className="details__text">{property.description}</p>
            </section>

            <section className="details__section">
              <h2 className="details__heading">Amenities</h2>
              <ul className="details__amenities">
                {property.amenities.map((amenity) => (
                  <li key={amenity}>{amenity}</li>
                ))}
              </ul>
            </section>

            <section className="details__section">
              <h2 className="details__heading">Location</h2>
              <p className="details__text">{property.address}</p>
              <a
                className="details__map-link"
                href={property.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                View on Google Maps
              </a>
            </section>
          </div>

          <aside className="details__aside">
            <div className="details__card">
              <p className="details__card-price">{property.priceLabel}</p>
              <p className="details__card-meta">
                {property.location}, {property.city}
              </p>

              <div className="details__contact">
                <p className="details__contact-label">Your advisor</p>
                <p className="details__contact-name">{property.contactName}</p>
                <a className="details__contact-phone" href={telHref(property.contactPhone)}>
                  {property.contactPhone}
                </a>
              </div>

              <div className="details__actions">
                <LinkButton href={telHref(property.contactPhone)}>Call advisor</LinkButton>
                <LinkButton
                  variant="secondary"
                  href={whatsappHref(
                    property.whatsappPhone,
                    `Hi, I am interested in ${property.title} (${property.id}).`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp enquiry
                </LinkButton>
                <Link className="details__enquiry-link" to="/#contact">
                  Request a callback instead
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {similar.length > 0 ? (
          <section className="details__similar">
            <h2 className="details__heading">Similar {property.type.toLowerCase()} listings</h2>
            <div className="details__similar-grid">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  )
}
