import { Container } from '../ui/Container'
import { trustItems } from '../../data/site'
import './TrustBar.css'

export function TrustBar() {
  return (
    <section className="trust" aria-label="Why clients trust us">
      <Container>
        <ul className="trust__grid">
          {trustItems.map((item) => (
            <li className="trust__card" key={item.title}>
              <span className="trust__icon" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="trust__title">{item.title}</h3>
              <p className="trust__text">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
