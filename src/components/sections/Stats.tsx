import { Container } from '../ui/Container'
import { businessStats } from '../../data/site'
import './Stats.css'

export function Stats() {
  return (
    <section className="stats" aria-label="Business statistics">
      <Container>
        <dl className="stats__grid">
          {businessStats.map((stat) => (
            <div className="stats__item" key={stat.label}>
              <dt className="stats__label">{stat.label}</dt>
              <dd className="stats__value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
