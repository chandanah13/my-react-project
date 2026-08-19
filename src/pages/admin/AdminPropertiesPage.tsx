import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { useAdminAuth } from '../../context/adminAuthContext'
import {
  deleteAdminProperty,
  fetchAdminProperties,
  setAdminPropertyFeatured,
  setAdminPropertyPublished,
  type PropertyQueryParams,
} from '../../api/properties'
import { formatArea } from '../../utils/area'
import { managedTypes, typeLabels } from './propertyTypeConfig'
import type { ApiProperty, PropertyType } from '../../types'
import './Admin.css'

const placeholderImage =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=240&q=60'

type FlagFilter = 'all' | 'true' | 'false'

const isManagedType = (value: string | null): value is PropertyType =>
  managedTypes.some((type) => type === value)

const asFlag = (value: string | null): FlagFilter =>
  value === 'true' || value === 'false' ? value : 'all'

export function AdminPropertiesPage() {
  const { token } = useAdminAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [properties, setProperties] = useState<ApiProperty[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<ApiProperty | null>(null)
  const [deleting, setDeleting] = useState(false)

  const typeParam = searchParams.get('type')
  const type = isManagedType(typeParam) ? typeParam : 'all'
  const location = searchParams.get('location') ?? ''
  const search = searchParams.get('search') ?? ''
  const published = asFlag(searchParams.get('published'))
  const featured = asFlag(searchParams.get('featured'))

  const [searchInput, setSearchInput] = useState(search)

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === '' || value === 'all') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  useEffect(() => {
    if (searchInput === search) {
      return
    }
    const timer = window.setTimeout(() => setParam('search', searchInput), 350)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput])

  const query = useMemo<PropertyQueryParams>(
    () => ({
      limit: 100,
      sort: 'newest',
      ...(type === 'all' ? {} : { propertyType: type }),
      ...(location ? { locality: location } : {}),
      ...(search ? { search } : {}),
      ...(published === 'all' ? {} : { published: published === 'true' }),
      ...(featured === 'all' ? {} : { featured: featured === 'true' }),
    }),
    [type, location, search, published, featured],
  )

  const load = useCallback(async () => {
    if (!token) {
      return
    }
    setLoading(true)
    try {
      setProperties(await fetchAdminProperties(token, query))
      setError(null)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load properties')
    } finally {
      setLoading(false)
    }
  }, [token, query])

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

  const heading = type === 'all' ? 'All properties' : typeLabels[type]

  return (
    <>
      <div className="admin__bar">
        <div>
          <h1 className="admin__title">{heading}</h1>
          <p className="admin__subtitle">
            {loading
              ? 'Loading…'
              : `${properties.length} ${properties.length === 1 ? 'property' : 'properties'}`}
          </p>
        </div>
        <div className="admin__actions">
          <Link
            className="button button--primary"
            to={type === 'all' ? '/admin/properties/new' : `/admin/properties/new?type=${type}`}
          >
            Add property
          </Link>
        </div>
      </div>

      <div className="admin__types" role="tablist" aria-label="Property type">
        {(['all', ...managedTypes] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={type === value}
            className={type === value ? 'admin__type admin__type--active' : 'admin__type'}
            onClick={() => setParam('type', value)}
          >
            {value === 'all' ? 'All types' : typeLabels[value]}
          </button>
        ))}
      </div>

      <div className="admin__panel">
        <div className="admin__filters">
          <div className="admin__field">
            <label htmlFor="filter-search">Search name or location</label>
            <input
              id="filter-search"
              type="search"
              value={searchInput}
              placeholder="e.g. Devanahalli"
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
          <div className="admin__field">
            <label htmlFor="filter-location">Location</label>
            <input
              id="filter-location"
              value={location}
              placeholder="Locality"
              onChange={(event) => setParam('location', event.target.value)}
            />
          </div>
          <div className="admin__field">
            <label htmlFor="filter-published">Published</label>
            <select
              id="filter-published"
              value={published}
              onChange={(event) => setParam('published', event.target.value)}
            >
              <option value="all">All</option>
              <option value="true">Published</option>
              <option value="false">Unpublished</option>
            </select>
          </div>
          <div className="admin__field">
            <label htmlFor="filter-featured">Featured</label>
            <select
              id="filter-featured"
              value={featured}
              onChange={(event) => setParam('featured', event.target.value)}
            >
              <option value="all">All</option>
              <option value="true">Featured</option>
              <option value="false">Not featured</option>
            </select>
          </div>
        </div>

        {notice ? <p className="admin__notice">{notice}</p> : null}
        {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

        {loading ? (
          <p className="admin__hint">Loading properties…</p>
        ) : properties.length === 0 ? (
          <div className="admin__empty">
            <p className="admin__empty-title">No properties match these filters</p>
            <p className="admin__hint">
              Clear the filters or add a new {type === 'all' ? 'property' : typeLabels[type]}.
            </p>
          </div>
        ) : (
          <div className="admin__table-wrap">
            <table className="admin__table">
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Property</th>
                  <th scope="col">Type</th>
                  <th scope="col">Price</th>
                  <th scope="col">Address</th>
                  <th scope="col">Location</th>
                  <th scope="col">Published</th>
                  <th scope="col">Featured</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr key={property._id}>
                    <td>
                      <img
                        className="admin__thumb"
                        src={property.images[0]?.url ?? placeholderImage}
                        alt={property.images[0]?.alt ?? property.title}
                      />
                    </td>
                    <td>
                      <div className="admin__row-title">{property.title}</div>
                      <div className="admin__row-meta">{formatArea(property.areaSqft)}</div>
                    </td>
                    <td>{typeLabels[property.propertyType]}</td>
                    <td>{property.priceLabel}</td>
                    <td className="admin__cell-wide">{property.address}</td>
                    <td>
                      {property.locality}
                      <div className="admin__row-meta">{property.city}</div>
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
                        className={property.featured ? 'admin__flag admin__flag--on' : 'admin__flag'}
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
                                setAdminPropertyPublished(token, property._id, !property.published),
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
                          onClick={() => setPendingDelete(property)}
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

      {pendingDelete ? (
        <ConfirmDialog
          title="Delete property"
          message={`“${pendingDelete.title}” and its uploaded images will be removed permanently. This cannot be undone.`}
          busy={deleting}
          onConfirm={() => void confirmDelete()}
          onCancel={() => setPendingDelete(null)}
        />
      ) : null}
    </>
  )
}
