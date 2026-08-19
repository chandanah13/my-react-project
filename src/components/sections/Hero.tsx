import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { EnquiryForm } from '../forms/EnquiryForm'
import { siteConfig } from '../../data/site'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__backdrop" aria-hidden="true" />
      <Container className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">{siteConfig.tagline}</p>
          <h1 className="hero__title">
            Find the right <span className="hero__title-accent">land, site or building</span> in
            Bangalore South &amp; West
          </h1>
          <p className="hero__lead">{siteConfig.description}</p>

          <div className="hero__actions">
            <Link className="button button--accent" to="/properties">
              Explore properties
            </Link>
            <a className="button button--ghost" href="#contact">
              Contact us
            </a>
          </div>

          <ul className="hero__points">
            <li>Clear titles &amp; verified documents</li>
            <li>Serving Bangalore South &amp; Bangalore West since 2012</li>
            <li>Registration &amp; loan support</li>
          </ul>
        </div>

        <div className="hero__form">
          <EnquiryForm />
        </div>
      </Container>
    </section>
  )
}
