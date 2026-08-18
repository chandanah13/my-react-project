import { useEffect, useState } from 'react'
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { Container } from '../ui/Container'
import { TopBar } from './TopBar'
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
      <TopBar />

      <div className="header__main">
        <Container className="header__inner">
          <Link className="header__brand" to="/">
            <span className="header__mark" aria-hidden="true">
              {siteConfig.shortName}
            </span>
            <span className="header__brand-text">
              <span className="header__name">{siteConfig.name}</span>
              <span className="header__tagline">{siteConfig.tagline}</span>
            </span>
          </Link>

          <div className="header__actions">
            <a className="header__phone" href={telHref(siteConfig.phone)}>
              <span className="header__phone-icon" aria-hidden="true">
                📞
              </span>
              <span className="header__phone-text">
                <span className="header__phone-label">Call us today</span>
                <span className="header__phone-number">{siteConfig.phone}</span>
              </span>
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
          </div>
        </Container>
      </div>

      <nav
        id="primary-navigation"
        className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}
        aria-label="Primary"
      >
        <Container>
          <ul className="header__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <RouterNavLink
                  className={({ isActive }) =>
                    isActive && !link.to.includes('#')
                      ? 'header__link header__link--active'
                      : 'header__link'
                  }
                  to={link.to}
                  end={link.to === '/'}
                >
                  {link.label}
                </RouterNavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}
