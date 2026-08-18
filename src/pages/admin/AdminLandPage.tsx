import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../../components/ui/Container'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { useAdminAuth } from '../../context/adminAuthContext'
import {
  deleteAdminProperty,
  fetchAdminProperties,
  setAdminPropertyFeatured,
  setAdminPropertyPublished,
} from '../../api/properties'
import { formatArea } from '../../utils/area'
import type { ApiProperty } from '../../types'
import './Admin.css'

const placeholderImage =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=240&q=60'

export function AdminLandPage() {
  const { admin, token, logout } = useAdminAuth()
  const [land, setLand] = useState<ApiProperty[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<ApiProperty | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    if (!token) {
      return
    }
    setLoading(true)
    try {
      setLand(
        await fetchAdminProperties(token, { propertyType: 'Land', limit: 100, sort: 'newest' }),
      )
      setError(null)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load land listings')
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

  const confirmDelete = async () => {
    if (!token || !pendingDelete) {
      return
    }
    setDeleting(true)
    await runAction(
      () => deleteAdminProperty(token, pendingDelete._id),
      `Deleted ${pendingDelete.title}`,
    )
    setDeleting(false)
    setPendingDelete(null)
  }

  return (
    <div className="admin">
      <Container>
        <div className="admin__bar">
          <div>
            <h1 className="admin__title">Land management</h1>
            <p className="admin__subtitle">
              Signed in as {admin?.name} · {land.length} land {land.length === 1 ? 'entry' : 'entries'}
            </p>
          </div>
          <div className="admin__actions">
            <Link className="button button--primary" to="/admin/land/new">
              Add land
            </Link>
            <Link className="admin__link-button" to="/admin/properties">
              All properties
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
            <p className="admin__hint">Loading land listings…</p>
          ) : land.length === 0 ? (
            <p className="admin__hint">No land listings yet. Add your first land parcel.</p>
          ) : (
            <div className="admin__table-wrap">
              <table className="admin__table">
                <thead>
                  <tr>
                    <th scope="col">Image</th>
                    <th scope="col">Land</th>
                    <th scope="col">Price</th>
                    <th scope="col">Address</th>
                    <th scope="col">Location</th>
                    <th scope="col">Area</th>
                    <th scope="col">Published</th>
                    <th scope="col">Featured</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {land.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <img
                          className="admin__thumb"
                          src={item.images[0]?.url ?? placeholderImage}
                          alt={item.images[0]?.alt ?? item.title}
                        />
                      </td>
                      <td>
                        <div className="admin__row-title">{item.title}</div>
                        <div className="admin__row-meta">{item.slug}</div>
                      </td>
                      <td>{item.priceLabel}</td>
                      <td className="admin__cell-wide">{item.address}</td>
                      <td>
                        {item.locality}
                        <div className="admin__row-meta">{item.city}</div>
                      </td>
                      <td>{formatArea(item.areaSqft)}</td>
                      <td>
                        <span
                          className={item.published ? 'admin__flag admin__flag--on' : 'admin__flag'}
                        >
                          {item.published ? 'Live' : 'Draft'}
                        </span>
                      </td>
                      <td>
                        <span
                          className={item.featured ? 'admin__flag admin__flag--on' : 'admin__flag'}
                        >
                          {item.featured ? 'Featured' : 'Standard'}
                        </span>
                      </td>
                      <td>
                        <div className="admin__row-actions">
                          <Link className="admin__link-button" to={`/admin/land/${item._id}`}>
                            Edit
                          </Link>
                          <button
                            className="admin__link-button"
                            type="button"
                            onClick={() =>
                              token &&
                              void runAction(
                                () => setAdminPropertyPublished(token, item._id, !item.published),
                                `${item.published ? 'Unpublished' : 'Published'} ${item.title}`,
                              )
                            }
                          >
                            {item.published ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            className="admin__link-button"
                            type="button"
                            onClick={() =>
                              token &&
                              void runAction(
                                () => setAdminPropertyFeatured(token, item._id, !item.featured),
                                `${item.featured ? 'Removed from' : 'Added to'} featured: ${item.title}`,
                              )
                            }
                          >
                            {item.featured ? 'Unfeature' : 'Feature'}
                          </button>
                          <button
                            className="admin__link-button admin__link-button--danger"
                            type="button"
                            onClick={() => setPendingDelete(item)}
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

      {pendingDelete ? (
        <ConfirmDialog
          title="Delete land listing"
          message={`“${pendingDelete.title}” and its uploaded images will be removed permanently. This cannot be undone.`}
          busy={deleting}
          onConfirm={() => void confirmDelete()}
          onCancel={() => setPendingDelete(null)}
        />
      ) : null}
    </div>
  )
}
