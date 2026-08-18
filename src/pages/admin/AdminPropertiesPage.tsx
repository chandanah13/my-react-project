import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../../components/ui/Container'
import { Button } from '../../components/ui/Button'
import { useAdminAuth } from '../../context/adminAuthContext'
import {
  deleteAdminProperty,
  fetchAdminProperties,
  setAdminPropertyFeatured,
  setAdminPropertyPublished,
} from '../../api/properties'
import type { ApiProperty } from '../../types'
import './Admin.css'

export function AdminPropertiesPage() {
  const { admin, token, logout } = useAdminAuth()
  const [properties, setProperties] = useState<ApiProperty[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!token) {
      return
    }
    setLoading(true)
    try {
      setProperties(await fetchAdminProperties(token, { limit: 100, sort: 'newest' }))
      setError(null)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load properties')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    void load()
  }, [load])

  const runAction = async (action: () => Promise<unknown>, message: string) => {
    setError(null)
    try {
      await action()
      setNotice(message)
      await load()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Action failed')
    }
  }

  const handleDelete = (property: ApiProperty) => {
    if (!token || !window.confirm(`Delete “${property.title}”? This cannot be undone.`)) {
      return
    }
    void runAction(() => deleteAdminProperty(token, property._id), `Deleted ${property.title}`)
  }

  return (
    <div className="admin">
      <Container>
        <div className="admin__bar">
          <div>
            <h1 className="admin__title">Property management</h1>
            <p className="admin__subtitle">
              Signed in as {admin?.name} · {properties.length} listings
            </p>
          </div>
          <div className="admin__actions">
            <Link className="button button--primary" to="/admin/properties/new">
              Add property
            </Link>
            <Link className="admin__link-button" to="/admin/land">
              Land management
            </Link>
            <Button variant="ghost" type="button" onClick={logout}>
              Sign out
            </Button>
          </div>
        </div>

        <div className="admin__panel">
          {notice ? <p className="admin__notice">{notice}</p> : null}
          {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

          {loading ? (
            <p className="admin__hint">Loading properties…</p>
          ) : properties.length === 0 ? (
            <p className="admin__hint">No properties yet. Add your first listing.</p>
          ) : (
            <div className="admin__table-wrap">
              <table className="admin__table">
                <thead>
                  <tr>
                    <th scope="col">Property</th>
                    <th scope="col">Price</th>
                    <th scope="col">Type</th>
                    <th scope="col">Published</th>
                    <th scope="col">Featured</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((property) => (
                    <tr key={property._id}>
                      <td>
                        <div className="admin__row-title">{property.title}</div>
                        <div className="admin__row-meta">
                          {property.locality}, {property.city} · {property.slug}
                        </div>
                      </td>
                      <td>{property.priceLabel}</td>
                      <td>
                        {property.propertyType}
                        <div className="admin__row-meta">For {property.listingType}</div>
                      </td>
                      <td>
                        <span
                          className={
                            property.published ? 'admin__flag admin__flag--on' : 'admin__flag'
                          }
                        >
                          {property.published ? 'Live' : 'Draft'}
                        </span>
                      </td>
                      <td>
                        <span
                          className={
                            property.featured ? 'admin__flag admin__flag--on' : 'admin__flag'
                          }
                        >
                          {property.featured ? 'Featured' : 'Standard'}
                        </span>
                      </td>
                      <td>
                        <div className="admin__row-actions">
                          <Link
                            className="admin__link-button"
                            to={`/admin/properties/${property._id}`}
                          >
                            Edit
                          </Link>
                          <button
                            className="admin__link-button"
                            type="button"
                            onClick={() =>
                              token &&
                              void runAction(
                                () =>
                                  setAdminPropertyPublished(
                                    token,
                                    property._id,
                                    !property.published,
                                  ),
                                `${property.published ? 'Unpublished' : 'Published'} ${property.title}`,
                              )
                            }
                          >
                            {property.published ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            className="admin__link-button"
                            type="button"
                            onClick={() =>
                              token &&
                              void runAction(
                                () =>
                                  setAdminPropertyFeatured(token, property._id, !property.featured),
                                `${property.featured ? 'Removed from' : 'Added to'} featured: ${property.title}`,
                              )
                            }
                          >
                            {property.featured ? 'Unfeature' : 'Feature'}
                          </button>
                          <button
                            className="admin__link-button admin__link-button--danger"
                            type="button"
                            onClick={() => handleDelete(property)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}
