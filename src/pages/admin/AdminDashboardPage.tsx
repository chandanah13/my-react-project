import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAdminAuth } from '../../context/adminAuthContext'
import { fetchAdminStats, type AdminStats } from '../../api/properties'
import './Admin.css'

interface StatCard {
  label: string
  value: number
  to: string
  tone?: 'accent'
}

const cardsFor = (stats: AdminStats): StatCard[] => [
  { label: 'Total properties', value: stats.total, to: '/admin/properties' },
  { label: 'Land', value: stats.land, to: '/admin/properties?type=Land' },
  { label: 'Plots / Lots', value: stats.plots, to: '/admin/properties?type=Plot' },
  {
    label: 'Commercial buildings',
    value: stats.commercial,
    to: '/admin/properties?type=Commercial',
  },
  { label: 'Published', value: stats.published, to: '/admin/properties?published=true' },
  { label: 'Unpublished', value: stats.unpublished, to: '/admin/properties?published=false' },
  {
    label: 'Featured',
    value: stats.featured,
    to: '/admin/properties?featured=true',
    tone: 'accent',
  },
]

export function AdminDashboardPage() {
  const { admin, token } = useAdminAuth()
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!token) {
      return
    }

    const controller = new AbortController()
    setLoading(true)
    fetchAdminStats(token, controller.signal)
      .then((data) => {
        setStats(data)
        setError(null)
        setLoading(false)
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        setError(cause instanceof Error ? cause.message : 'Unable to load dashboard stats')
        setLoading(false)
      })

    return () => controller.abort()
  }, [token])

  return (
    <>
      <div className="admin__bar">
        <div>
          <h1 className="admin__title">Dashboard</h1>
          <p className="admin__subtitle">Welcome back, {admin?.name}.</p>
        </div>
        <Link className="button button--primary" to="/admin/properties/new">
          Add property
        </Link>
      </div>

      {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

      {loading ? (
        <div className="admin__cards">
          {Array.from({ length: 7 }).map((_, index) => (
            <div className="admin__card admin__card--loading" key={index} aria-hidden="true" />
          ))}
        </div>
      ) : stats ? (
        <div className="admin__cards">
          {cardsFor(stats).map((card) => (
            <Link
              className={card.tone ? 'admin__card admin__card--accent' : 'admin__card'}
              key={card.label}
              to={card.to}
            >
              <span className="admin__card-value">{card.value}</span>
              <span className="admin__card-label">{card.label}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </>
  )
}
