import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { whyUsPoints } from '../../data/site'
import './WhyUs.css'

export function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <Container className="why-us__inner">
        <div className="why-us__content">
          <SectionHeading
            align="left"
            eyebrow="Why choose us"
            title="Why choose Sri Krishna Real Estate"
            description="We are a family-run agency, not a listings portal. The person who shows you the property is the person who hands you the documents."
          />

          <ul className="why-us__list">
            {whyUsPoints.map((point, index) => (
              <li className="why-us__item" key={point.title}>
                <span className="why-us__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="why-us__title">{point.title}</h3>
                  <p className="why-us__text">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="why-us__media">
          <img
            className="why-us__image"
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1000&q=70"
            alt="Family standing in front of their newly purchased home"
            loading="lazy"
          />
        </div>
      </Container>
    </section>
  )
}
