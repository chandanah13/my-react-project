import { useEffect, useState } from 'react'
import { Container } from '../ui/Container'
import { LinkButton } from '../ui/Button'
import { navLinks, siteConfig } from '../../data/site'
import './Header.css'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="header">
      <Container className="header__inner">
        <a className="header__brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="header__mark" aria-hidden="true">
            {siteConfig.shortName}
          </span>
          <span className="header__name">{siteConfig.name}</span>
        </a>

        <button
          className="header__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={menuOpen ? 'header__bars header__bars--open' : 'header__bars'} />
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}
        >
          <ul className="header__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="header__link" href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LinkButton
            className="header__cta"
            href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
            onClick={() => setMenuOpen(false)}
          >
            Call {siteConfig.phone}
          </LinkButton>
        </nav>
      </Container>
    </header>
  )
}
