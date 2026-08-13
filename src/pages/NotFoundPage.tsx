import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <Container className="not-found">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">We could not find that page</h1>
      <p className="not-found__text">
        The link may be outdated, or the listing has been taken down. Browse the current inventory
        instead.
      </p>
      <Link className="not-found__link" to="/properties">
        View all properties
      </Link>
    </Container>
  )
}
