import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { services } from '../../data/site'
import './Services.css'

export function Services() {
  return (
    <section className="services" id="services">
      <Container>
        <SectionHeading
          eyebrow="Our services"
          title="Everything you need to buy or sell property"
          description="From identifying the right parcel to registering it in your name — one team handles the whole journey."
        />

        <ul className="services__grid">
          {services.map((service) => (
            <li className="services__card" key={service.title}>
              <span className="services__icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3 className="services__title">{service.title}</h3>
              <p className="services__text">{service.description}</p>
              <Link className="services__link" to={service.to}>
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
