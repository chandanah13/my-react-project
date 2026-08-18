import { Container } from '../ui/Container'
import { mapsHref, siteConfig, socialLinks } from '../../data/site'
import './TopBar.css'

export function TopBar() {
  return (
    <div className="topbar">
      <Container className="topbar__inner">
        <ul className="topbar__contacts">
          <li>
            <a
              className="topbar__link"
              href={mapsHref(siteConfig.address)}
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true">📍</span>
              {siteConfig.shortAddress}
            </a>
          </li>
          <li>
            <a className="topbar__link" href={`mailto:${siteConfig.email}`}>
              <span aria-hidden="true">✉️</span>
              {siteConfig.email}
            </a>
          </li>
          <li className="topbar__hours">
            <span aria-hidden="true">🕒</span>
            {siteConfig.hours}
          </li>
        </ul>

        <ul className="topbar__socials">
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a
                className="topbar__social"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <span aria-hidden="true">{social.icon}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
