import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../../context/adminAuthContext'
import './Admin.css'

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', end: true },
  { to: '/admin/properties', label: 'All properties', end: true },
  { to: '/admin/properties?type=Land', label: 'Land', end: false },
  { to: '/admin/properties?type=Plot', label: 'Plots / Lots', end: false },
  { to: '/admin/properties?type=Commercial', label: 'Commercial buildings', end: false },
  { to: '/admin/properties/new', label: 'Add property', end: true },
]

export function AdminLayout() {
  const { admin, logout } = useAdminAuth()
  const { pathname, search } = useLocation()
  const [open, setOpen] = useState(false)

  const current = `${pathname}${search}`

  return (
    <div className="admin">
      <div className="admin__shell">
        <button
          className="admin__menu-toggle"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close menu' : 'Menu'}
        </button>

        <aside className={open ? 'admin__sidebar admin__sidebar--open' : 'admin__sidebar'}>
          <div className="admin__brand">
            <span className="admin__brand-mark">SKRE</span>
            <span className="admin__brand-text">Admin panel</span>
          </div>

          <nav className="admin__nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={() =>
                  current === item.to ? 'admin__nav-link admin__nav-link--active' : 'admin__nav-link'
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="admin__sidebar-footer">
            <p className="admin__sidebar-user">{admin?.name}</p>
            <p className="admin__sidebar-email">{admin?.email}</p>
            <button className="admin__link-button" type="button" onClick={logout}>
              Sign out
            </button>
          </div>
        </aside>

        <main className="admin__main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
