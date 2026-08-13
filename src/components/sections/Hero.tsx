import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { siteConfig } from '../../data/site'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="home">
      <Container className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">{siteConfig.tagline}</p>
          <h1 className="hero__title">
            Find a home in Bengaluru you can move into with confidence
          </h1>
          <p className="hero__lead">{siteConfig.description}</p>

          <div className="hero__actions">
            <Link className="button button--secondary" to="/properties">
              Browse properties
            </Link>
            <a className="button button--ghost" href="#contact">
              Book a site visit
            </a>
          </div>

          <dl className="hero__stats">
            {siteConfig.stats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <dt className="hero__stat-label">{stat.label}</dt>
                <dd className="hero__stat-value">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__media">
          <img
            className="hero__image"
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=70"
            alt="Sunlit modern home exterior with a paved driveway"
            loading="eager"
          />
          <Link className="hero__card" to="/properties/krishna-elite-3bhk-whitefield">
            <p className="hero__card-label">Now selling</p>
            <p className="hero__card-title">Krishna Elite, Whitefield</p>
            <p className="hero__card-meta">3 BHK · 1,680 sqft · ₹1.35 Cr onwards</p>
          </Link>
        </div>
      </Container>
    </section>
  )
}
