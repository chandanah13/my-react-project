import { useEffect, useState } from 'react'
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { Container } from '../ui/Container'
import { LinkButton } from '../ui/Button'
import { navLinks, siteConfig, telHref } from '../../data/site'
import './Header.css'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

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
        <Link className="header__brand" to="/">
          <span className="header__mark" aria-hidden="true">
            {siteConfig.shortName}
          </span>
          <span className="header__name">{siteConfig.name}</span>
        </Link>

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
              <li key={link.to}>
                <RouterNavLink
                  className={({ isActive }) =>
                    isActive && !link.to.includes('#') ? 'header__link header__link--active' : 'header__link'
                  }
                  to={link.to}
                  end={link.to === '/'}
                >
                  {link.label}
                </RouterNavLink>
              </li>
            ))}
          </ul>
          <LinkButton className="header__cta" href={telHref(siteConfig.phone)}>
            Call {siteConfig.phone}
          </LinkButton>
        </nav>
      </Container>
    </header>
  )
}
