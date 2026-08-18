import { Link } from 'react-router-dom'
import type { Property } from '../../types'
import { Badge } from '../ui/Badge'
import { categoryLabelOf, categoryOf } from '../../data/categories'
import './PropertyCard.css'

interface PropertyCardProps {
  property: Property
}

const formatArea = (areaSqft: number) => `${areaSqft.toLocaleString('en-IN')} sqft`

export function PropertyCard({ property }: PropertyCardProps) {
  const cover = property.images[0] ?? { url: '', alt: property.title }
  const showRoomFacts = categoryOf(property) === 'buildings'

  return (
    <article className="property-card">
      <Link className="property-card__media" to={`/properties/${property.slug}`}>
        <img className="property-card__image" src={cover.url} alt={cover.alt} loading="lazy" />
        <div className="property-card__badges">
          <Badge tone={property.status === 'Sold' ? 'muted' : 'accent'}>{property.status}</Badge>
          <Badge tone="brand">{categoryLabelOf(property)}</Badge>
        </div>
      </Link>

      <div className="property-card__body">
        <p className="property-card__price">{property.priceLabel}</p>
        <h3 className="property-card__title">
          <Link className="property-card__title-link" to={`/properties/${property.slug}`}>
            {property.title}
          </Link>
        </h3>
        <p className="property-card__location">
          {property.location}, {property.city}
        </p>

        <ul className="property-card__facts">
          {showRoomFacts && property.bedrooms > 0 ? <li>{property.bedrooms} Beds</li> : null}
          {showRoomFacts && property.bathrooms > 0 ? <li>{property.bathrooms} Baths</li> : null}
          <li>{formatArea(property.areaSqft)}</li>
          <li>{property.type}</li>
        </ul>

        <ul className="property-card__highlights">
          {property.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <Link className="property-card__link" to={`/properties/${property.slug}`}>
          View details
        </Link>
      </div>
    </article>
  )
}
