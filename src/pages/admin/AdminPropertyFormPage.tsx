import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { useAdminAuth } from '../../context/adminAuthContext'
import {
  createAdminProperty,
  deleteAdminPropertyImage,
  fetchAdminProperty,
  updateAdminProperty,
  uploadAdminPropertyImages,
} from '../../api/properties'
import { acresToSqft, formatArea } from '../../utils/area'
import { fieldsFor, legacyTypes, managedTypes, typeLabels } from './propertyTypeConfig'
import type {
  ApiProperty,
  Furnishing,
  ListingType,
  PropertyImage,
  PropertyStatus,
  PropertyType,
} from '../../types'
import './Admin.css'

const listingTypes: ListingType[] = ['Sale', 'Rent']
const statuses: PropertyStatus[] = ['For Sale', 'For Rent', 'Sold', 'New Launch']
const furnishings: Furnishing[] = [
  'Unfurnished',
  'Semi furnished',
  'Fully furnished',
  'Not applicable',
]

type AreaUnit = 'sqft' | 'acres'

interface FormState {
  title: string
  description: string
  price: string
  propertyType: PropertyType
  listingType: ListingType
  status: PropertyStatus
  area: string
  areaUnit: AreaUnit
  dimensions: string
  floors: string
  bedrooms: string
  bathrooms: string
  furnishing: Furnishing
  possession: string
  address: string
  locality: string
  city: string
  state: string
  pincode: string
  googleMapsUrl: string
  contactName: string
  contactNumber: string
  whatsappNumber: string
  highlights: string
  amenities: string
  featured: boolean
  published: boolean
}

const emptyForm: FormState = {
  title: '',
  description: '',
  price: '',
  propertyType: 'Land',
  listingType: 'Sale',
  status: 'For Sale',
  area: '',
  areaUnit: 'sqft',
  dimensions: '',
  floors: '',
  bedrooms: '0',
  bathrooms: '0',
  furnishing: 'Not applicable',
  possession: 'Immediate',
  address: '',
  locality: '',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '',
  googleMapsUrl: '',
  contactName: 'Sri Krishna Real Estate',
  contactNumber: '+91 98450 12345',
  whatsappNumber: '+91 98450 12345',
  highlights: '',
  amenities: '',
  featured: false,
  published: false,
}

const toFormState = (property: ApiProperty): FormState => ({
  title: property.title,
  description: property.description,
  price: String(property.price),
  propertyType: property.propertyType,
  listingType: property.listingType,
  status: property.status,
  area: String(property.areaSqft),
  areaUnit: 'sqft',
  dimensions: property.dimensions ?? '',
  floors: String(property.floors ?? 0),
  bedrooms: String(property.bedrooms),
  bathrooms: String(property.bathrooms),
  furnishing: property.furnishing,
  possession: property.possession,
  address: property.address,
  locality: property.locality,
  city: property.city,
  state: property.state,
  pincode: property.pincode,
  googleMapsUrl: property.googleMapsUrl,
  contactName: property.contactName,
  contactNumber: property.contactNumber,
  whatsappNumber: property.whatsappNumber,
  highlights: property.highlights.join('\n'),
  amenities: property.amenities.join('\n'),
  featured: property.featured,
  published: property.published,
})

const toLines = (value: string) =>
  value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

const toSqft = (area: string, unit: AreaUnit): number => {
  const value = Number(area)
  if (!Number.isFinite(value) || value <= 0) {
    return 0
  }
  return unit === 'acres' ? acresToSqft(value) : Math.round(value)
}

const isPropertyType = (value: string | null): value is PropertyType =>
  [...managedTypes, ...legacyTypes].some((type) => type === value)

export function AdminPropertyFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { token } = useAdminAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const initialType = searchParams.get('type')
  const [form, setForm] = useState<FormState>(() =>
    isPropertyType(initialType) ? { ...emptyForm, propertyType: initialType } : emptyForm,
  )
  const [images, setImages] = useState<PropertyImage[]>([])
  const [removedPublicIds, setRemovedPublicIds] = useState<string[]>([])
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!isEdit || !token || !id) {
      return
    }

    let active = true
    fetchAdminProperty(token, id)
      .then((property) => {
        if (!active) {
          return
        }
        setForm(toFormState(property))
        setImages(property.images)
        setLoading(false)
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : 'Unable to load the property')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [id, isEdit, token])

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  const fields = fieldsFor(form.propertyType)

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (!token || files.length === 0) {
      return
    }

    setUploading(true)
    setError(null)
    try {
      const uploaded = await uploadAdminPropertyImages(token, files)
      setImages((current) => [...current, ...uploaded])
      setNotice(`Uploaded ${uploaded.length} ${uploaded.length === 1 ? 'image' : 'images'}`)
    } catch (cause) {
      setError(
        cause instanceof Error
          ? `${cause.message} — you can still paste image URLs below.`
          : 'Upload failed',
      )
    } finally {
      setUploading(false)
    }
  }

  const addImageUrl = () => {
    const url = imageUrl.trim()
    if (!url) {
      return
    }
    setImages((current) => [...current, { url, alt: form.title || 'Property image' }])
    setImageUrl('')
  }

  const removeImage = (index: number) => {
    const image = images[index]
    if (image?.publicId) {
      setRemovedPublicIds((current) => [...current, image.publicId as string])
    }
    setImages((current) => current.filter((_, position) => position !== index))
  }

  const moveImage = (index: number, offset: number) => {
    const target = index + offset
    setImages((current) => {
      if (target < 0 || target >= current.length) {
        return current
      }
      const next = [...current]
      const [image] = next.splice(index, 1)
      next.splice(target, 0, image)
      return next
    })
  }

  const validate = (areaSqft: number): string | null => {
    if (areaSqft <= 0) {
      return `${fields.areaLabel} is required`
    }
    if (fields.requiresDimensions && !form.dimensions.trim()) {
      return 'Plot dimensions are required (for example 30 x 40 ft)'
    }
    if (fields.requiresFloors && Number(form.floors) < 1) {
      return 'Number of floors is required for a building'
    }
    return null
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!token) {
      return
    }

    const areaSqft = toSqft(form.area, form.areaUnit)
    const validationError = validate(areaSqft)
    if (validationError) {
      setError(validationError)
      return
    }

    setSaving(true)
    setError(null)

    const payload = {
      title: form.title,
      description: form.description,
      price: Number(form.price),
      propertyType: form.propertyType,
      listingType: form.listingType,
      status: form.status,
      areaSqft,
      dimensions: fields.requiresDimensions ? form.dimensions : '',
      floors: fields.requiresFloors ? Number(form.floors) : 0,
      bedrooms: fields.showBuildingFields ? Number(form.bedrooms) : 0,
      bathrooms: fields.showBuildingFields ? Number(form.bathrooms) : 0,
      furnishing: fields.showBuildingFields ? form.furnishing : ('Not applicable' as Furnishing),
      possession: form.possession,
      address: form.address,
      locality: form.locality,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
      googleMapsUrl: form.googleMapsUrl,
      contactName: form.contactName,
      contactNumber: form.contactNumber,
      whatsappNumber: form.whatsappNumber,
      highlights: toLines(form.highlights),
      amenities: fields.showBuildingFields ? toLines(form.amenities) : [],
      images,
      featured: form.featured,
      published: form.published,
    }

    try {
      if (isEdit && id) {
        await updateAdminProperty(token, id, payload)
      } else {
        await createAdminProperty(token, payload)
      }

      await Promise.all(
        removedPublicIds.map((publicId) =>
          deleteAdminPropertyImage(token, publicId).catch(() => undefined),
        ),
      )
      navigate(`/admin/properties?type=${form.propertyType}`)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to save the property')
    } finally {
      setSaving(false)
    }
  }

  const areaPreview = toSqft(form.area, form.areaUnit)

  return (
    <>
      <div className="admin__bar">
        <div>
          <h1 className="admin__title">
            {isEdit ? 'Edit property' : `Add ${typeLabels[form.propertyType].toLowerCase()}`}
          </h1>
          <p className="admin__subtitle">
            Only the fields that apply to the selected property type are shown.
          </p>
        </div>
        <Link className="admin__link-button" to="/admin/properties">
          Back to list
        </Link>
      </div>

      <div className="admin__panel">
        {notice ? <p className="admin__notice">{notice}</p> : null}
        {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

        {loading ? (
          <p className="admin__hint">Loading property…</p>
        ) : (
          <form className="admin__form" onSubmit={handleSubmit}>
            <div className="admin__field">
              <span className="admin__field-label">Property type</span>
              <div className="admin__types">
                {[...managedTypes, ...(legacyTypes.includes(form.propertyType) ? legacyTypes : [])].map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      className={
                        form.propertyType === type ? 'admin__type admin__type--active' : 'admin__type'
                      }
                      onClick={() => update('propertyType', type)}
                    >
                      {typeLabels[type]}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className="admin__field">
              <label htmlFor="title">{typeLabels[form.propertyType]} name / title</label>
              <input
                id="title"
                required
                minLength={3}
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
              />
            </div>

            <div className="admin__grid">
              <div className="admin__field">
                <label htmlFor="price">Price (₹)</label>
                <input
                  id="price"
                  type="number"
                  min={0}
                  required
                  value={form.price}
                  onChange={(event) => update('price', event.target.value)}
                />
              </div>

              <div className="admin__field">
                <label htmlFor="area">{fields.areaLabel}</label>
                <div className="admin__inline">
                  <input
                    id="area"
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={form.area}
                    onChange={(event) => update('area', event.target.value)}
                  />
                  {fields.allowAcres ? (
                    <select
                      aria-label="Area unit"
                      value={form.areaUnit}
                      onChange={(event) => update('areaUnit', event.target.value as AreaUnit)}
                    >
                      <option value="sqft">sqft</option>
                      <option value="acres">acres</option>
                    </select>
                  ) : null}
                </div>
                {areaPreview > 0 ? (
                  <p className="admin__hint">Stored as {formatArea(areaPreview)}</p>
                ) : null}
              </div>

              {fields.requiresDimensions ? (
                <div className="admin__field">
                  <label htmlFor="dimensions">Plot dimensions</label>
                  <input
                    id="dimensions"
                    required
                    placeholder="30 x 40 ft"
                    value={form.dimensions}
                    onChange={(event) => update('dimensions', event.target.value)}
                  />
                </div>
              ) : null}

              {fields.requiresFloors ? (
                <div className="admin__field">
                  <label htmlFor="floors">Number of floors</label>
                  <input
                    id="floors"
                    type="number"
                    min={1}
                    required
                    value={form.floors}
                    onChange={(event) => update('floors', event.target.value)}
                  />
                </div>
              ) : null}

              <div className="admin__field">
                <label htmlFor="listingType">Listing</label>
                <select
                  id="listingType"
                  value={form.listingType}
                  onChange={(event) => update('listingType', event.target.value as ListingType)}
                >
                  {listingTypes.map((value) => (
                    <option key={value} value={value}>
                      For {value}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin__field">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  value={form.status}
                  onChange={(event) => update('status', event.target.value as PropertyStatus)}
                >
                  {statuses.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {fields.showBuildingFields ? (
              <div className="admin__grid">
                <div className="admin__field">
                  <label htmlFor="bedrooms">Bedrooms / cabins</label>
                  <input
                    id="bedrooms"
                    type="number"
                    min={0}
                    value={form.bedrooms}
                    onChange={(event) => update('bedrooms', event.target.value)}
                  />
                </div>
                <div className="admin__field">
                  <label htmlFor="bathrooms">Bathrooms</label>
                  <input
                    id="bathrooms"
                    type="number"
                    min={0}
                    value={form.bathrooms}
                    onChange={(event) => update('bathrooms', event.target.value)}
                  />
                </div>
                <div className="admin__field">
                  <label htmlFor="furnishing">Furnishing</label>
                  <select
                    id="furnishing"
                    value={form.furnishing}
                    onChange={(event) => update('furnishing', event.target.value as Furnishing)}
                  >
                    {furnishings.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin__field">
                  <label htmlFor="possession">Possession</label>
                  <input
                    id="possession"
                    value={form.possession}
                    onChange={(event) => update('possession', event.target.value)}
                  />
                </div>
              </div>
            ) : null}

            <div className="admin__field">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                required
                minLength={5}
                value={form.address}
                onChange={(event) => update('address', event.target.value)}
              />
            </div>

            <div className="admin__grid">
              <div className="admin__field">
                <label htmlFor="locality">Location</label>
                <input
                  id="locality"
                  required
                  minLength={2}
                  value={form.locality}
                  onChange={(event) => update('locality', event.target.value)}
                />
              </div>
              <div className="admin__field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  required
                  minLength={2}
                  value={form.city}
                  onChange={(event) => update('city', event.target.value)}
                />
              </div>
              <div className="admin__field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  required
                  minLength={2}
                  value={form.state}
                  onChange={(event) => update('state', event.target.value)}
                />
              </div>
              <div className="admin__field">
                <label htmlFor="pincode">Pincode</label>
                <input
                  id="pincode"
                  required
                  pattern="\d{6}"
                  value={form.pincode}
                  onChange={(event) => update('pincode', event.target.value)}
                />
              </div>
            </div>

            <div className="admin__field">
              <label htmlFor="googleMapsUrl">Google Maps URL</label>
              <input
                id="googleMapsUrl"
                type="url"
                required
                value={form.googleMapsUrl}
                onChange={(event) => update('googleMapsUrl', event.target.value)}
              />
            </div>

            <div className="admin__field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                required
                minLength={20}
                value={form.description}
                onChange={(event) => update('description', event.target.value)}
              />
            </div>

            <div className="admin__grid">
              <div className="admin__field">
                <label htmlFor="contactName">Contact name</label>
                <input
                  id="contactName"
                  required
                  minLength={2}
                  value={form.contactName}
                  onChange={(event) => update('contactName', event.target.value)}
                />
              </div>
              <div className="admin__field">
                <label htmlFor="contactNumber">Contact number</label>
                <input
                  id="contactNumber"
                  required
                  minLength={8}
                  value={form.contactNumber}
                  onChange={(event) => update('contactNumber', event.target.value)}
                />
              </div>
              <div className="admin__field">
                <label htmlFor="whatsappNumber">WhatsApp number</label>
                <input
                  id="whatsappNumber"
                  required
                  minLength={8}
                  value={form.whatsappNumber}
                  onChange={(event) => update('whatsappNumber', event.target.value)}
                />
              </div>
            </div>

            <div className="admin__grid">
              <div className="admin__field">
                <label htmlFor="highlights">Highlights (one per line)</label>
                <textarea
                  id="highlights"
                  value={form.highlights}
                  onChange={(event) => update('highlights', event.target.value)}
                />
              </div>

              {fields.showBuildingFields ? (
                <div className="admin__field">
                  <label htmlFor="amenities">Amenities (one per line)</label>
                  <textarea
                    id="amenities"
                    value={form.amenities}
                    onChange={(event) => update('amenities', event.target.value)}
                  />
                </div>
              ) : null}
            </div>

            <div className="admin__uploader">
              <div className="admin__field">
                <label htmlFor="images">Images</label>
                <input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(event) => void handleUpload(event)}
                />
                <p className="admin__hint">
                  {uploading
                    ? 'Uploading to Cloudinary…'
                    : 'Select multiple files; uploads go to Cloudinary and only the URLs are stored.'}
                </p>
              </div>

              <div className="admin__field">
                <label htmlFor="imageUrl">Or add an image URL</label>
                <div className="admin__inline">
                  <input
                    id="imageUrl"
                    type="url"
                    value={imageUrl}
                    onChange={(event) => setImageUrl(event.target.value)}
                  />
                  <Button type="button" variant="secondary" onClick={addImageUrl}>
                    Add
                  </Button>
                </div>
              </div>
            </div>

            {images.length > 0 ? (
              <div className="admin__images">
                {images.map((image, index) => (
                  <figure className="admin__image" key={`${image.url}-${index}`}>
                    <img src={image.url} alt={image.alt} />
                    {index === 0 ? <figcaption className="admin__image-tag">Main</figcaption> : null}
                    <div className="admin__image-actions">
                      <button
                        type="button"
                        aria-label="Move image earlier"
                        disabled={index === 0}
                        onClick={() => moveImage(index, -1)}
                      >
                        ←
                      </button>
                      <button type="button" onClick={() => removeImage(index)}>
                        Remove
                      </button>
                      <button
                        type="button"
                        aria-label="Move image later"
                        disabled={index === images.length - 1}
                        onClick={() => moveImage(index, 1)}
                      >
                        →
                      </button>
                    </div>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="admin__hint">No images yet — upload files or paste an image URL.</p>
            )}

            <div className="admin__checkboxes">
              <label className="admin__checkbox">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(event) => update('published', event.target.checked)}
                />
                Published
              </label>
              <label className="admin__checkbox">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => update('featured', event.target.checked)}
                />
                Featured
              </label>
            </div>

            <div className="admin__actions">
              <Button type="submit" disabled={saving || uploading}>
                {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create property'}
              </Button>
              <Link className="admin__link-button" to="/admin/properties">
                Cancel
              </Link>
            </div>
          </form>
        )}
      </div>
    </>
  )
}
