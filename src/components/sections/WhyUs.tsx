import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { siteConfig } from '../../data/site'
import './WhyUs.css'

export function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <Container>
        <SectionHeading
          eyebrow="Why Sri Krishna"
          title="A local team that stays with you past the sale"
          description="We are a family-run agency, not a listings portal. The person who shows you the property is the person who hands you the keys."
        />

        <ul className="why-us__grid">
          {siteConfig.services.map((service) => (
            <li className="why-us__card" key={service.title}>
              <h3 className="why-us__title">{service.title}</h3>
              <p className="why-us__text">{service.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
