import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { categories } from '../../data/categories'
import {
  mapsHref,
  navLinks,
  services,
  siteConfig,
  socialLinks,
  telHref,
  whatsappHref,
} from '../../data/site'
import './Footer.css'

const extraCategoryLinks = services.filter((service) =>
  ['Commercial Sites', 'Legal Assistance'].includes(service.title),
)

export function Footer() {
  return (
    <footer className="footer">
      <Container className="footer__inner">
        <div className="footer__brand">
          <p className="footer__name">
            <span className="footer__mark" aria-hidden="true">
              {siteConfig.shortName}
            </span>
            {siteConfig.name}
          </p>
          <p className="footer__text">{siteConfig.description}</p>
          <ul className="footer__socials">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  className="footer__social"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <span aria-hidden="true">{social.icon}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer__group" aria-label="Footer navigation">
          <h3 className="footer__title">Quick links</h3>
          <ul className="footer__list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link className="footer__link" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__group">
          <h3 className="footer__title">Categories</h3>
          <ul className="footer__list">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link className="footer__link" to={`/${category.slug}`}>
                  {category.label}
                </Link>
              </li>
            ))}
            {extraCategoryLinks.map((service) => (
              <li key={service.title}>
                <Link className="footer__link" to={service.to}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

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
            <li>
              <a
                className="footer__link"
                href={mapsHref(siteConfig.address)}
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.address}
              </a>
            </li>
            <li>
              <a
                className="footer__link"
                href={whatsappHref(
                  siteConfig.whatsapp,
                  `Hi ${siteConfig.name}, I would like to know more about your listings.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {siteConfig.whatsapp}
              </a>
            </li>
            <li className="footer__text">{siteConfig.hours}</li>
            <li className="footer__text">{siteConfig.serviceArea}</li>
          </ul>
        </div>
      </Container>

      <div className="footer__bottom">
        <Container className="footer__bar">
          <p className="footer__text">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="footer__text">RERA registration pending · Kengeri, Bangalore</p>
        </Container>
      </div>
    </footer>
  )
}
