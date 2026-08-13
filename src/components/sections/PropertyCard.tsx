import type { Property } from '../../types'
import { Badge } from '../ui/Badge'
import './PropertyCard.css'

interface PropertyCardProps {
  property: Property
}

const formatArea = (areaSqft: number) => `${areaSqft.toLocaleString('en-IN')} sqft`

export function PropertyCard({ property }: PropertyCardProps) {
  const showRooms = property.bedrooms > 0

  return (
    <article className="property-card">
      <div className="property-card__media">
        <img
          className="property-card__image"
          src={property.imageUrl}
          alt={property.imageAlt}
          loading="lazy"
        />
        <div className="property-card__badges">
          <Badge tone={property.status === 'Sold' ? 'muted' : 'accent'}>{property.status}</Badge>
          <Badge tone="brand">{property.type}</Badge>
        </div>
      </div>

      <div className="property-card__body">
        <p className="property-card__price">{property.priceLabel}</p>
        <h3 className="property-card__title">{property.title}</h3>
        <p className="property-card__location">
          {property.location}, {property.city}
        </p>

        <ul className="property-card__facts">
          {showRooms ? <li>{property.bedrooms} Beds</li> : null}
          {property.bathrooms > 0 ? <li>{property.bathrooms} Baths</li> : null}
          <li>{formatArea(property.areaSqft)}</li>
        </ul>

        <ul className="property-card__highlights">
          {property.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <a className="property-card__link" href="#contact">
          Enquire about this property
        </a>
      </div>
    </article>
  )
}
