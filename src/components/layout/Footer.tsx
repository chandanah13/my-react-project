import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { navLinks, siteConfig, telHref } from '../../data/site'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <Container className="footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{siteConfig.name}</p>
          <p className="footer__text">{siteConfig.description}</p>
        </div>

        <nav className="footer__group" aria-label="Footer">
          <h3 className="footer__title">Explore</h3>
          <ul className="footer__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link className="footer__link" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__group">
          <h3 className="footer__title">Reach us</h3>
          <ul className="footer__list">
            <li>
              <a className="footer__link" href={telHref(siteConfig.phone)}>
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a className="footer__link" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </li>
            <li className="footer__text">{siteConfig.address}</li>
            <li className="footer__text">{siteConfig.hours}</li>
          </ul>
        </div>
      </Container>

      <Container className="footer__bar">
        <p className="footer__text">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p className="footer__text">RERA registration pending · Bengaluru, Karnataka</p>
      </Container>
    </footer>
  )
}
