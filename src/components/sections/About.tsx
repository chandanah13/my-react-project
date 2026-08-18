import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { businessStats, siteConfig } from '../../data/site'
import './About.css'

export function About() {
  return (
    <section className="about" id="about">
      <Container className="about__inner">
        <div className="about__media">
          <img
            className="about__image"
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=70"
            alt="Sri Krishna Real Estate advisor discussing property documents with a client"
            loading="lazy"
          />
          <div className="about__badge">
            <span className="about__badge-value">{businessStats[1].value}</span>
            <span className="about__badge-label">years of trusted service</span>
          </div>
        </div>

        <div className="about__content">
          <SectionHeading
            align="left"
            eyebrow="About us"
            title="Bengaluru’s neighbourhood property advisors since 1998"
            description={siteConfig.description}
          />

          <p className="about__text">
            What began as a single desk in Jayanagar is today a full-service agency handling land
            parcels on the city’s outskirts, approved residential and commercial sites, and ready
            buildings across Bengaluru. Every listing on this site is visited by our team and
            checked for title, khata and encumbrance before it is published.
          </p>

          <div className="about__actions">
            <Link className="button button--primary" to="/properties">
              Explore properties
            </Link>
            <a className="button button--outline" href="#contact">
              Talk to an advisor
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
