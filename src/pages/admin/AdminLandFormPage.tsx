import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Container } from '../../components/ui/Container'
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
import type { ApiProperty, PropertyImage } from '../../types'
import './Admin.css'

type AreaUnit = 'sqft' | 'acres'

interface LandFormState {
  title: string
  price: string
  address: string
  locality: string
  city: string
  state: string
  pincode: string
  area: string
  areaUnit: AreaUnit
  googleMapsUrl: string
  description: string
  contactName: string
  contactNumber: string
  whatsappNumber: string
  highlights: string
  featured: boolean
  published: boolean
}

const emptyForm: LandFormState = {
  title: '',
  price: '',
  address: '',
  locality: '',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '',
  area: '',
  areaUnit: 'sqft',
  googleMapsUrl: '',
  description: '',
  contactName: 'Sri Krishna Real Estate',
  contactNumber: '+91 98450 12345',
  whatsappNumber: '+91 98450 12345',
  highlights: '',
  featured: false,
  published: false,
}

const toFormState = (property: ApiProperty): LandFormState => ({
  title: property.title,
  price: String(property.price),
  address: property.address,
  locality: property.locality,
  city: property.city,
  state: property.state,
  pincode: property.pincode,
  area: String(property.areaSqft),
  areaUnit: 'sqft',
  googleMapsUrl: property.googleMapsUrl,
  description: property.description,
  contactName: property.contactName,
  contactNumber: property.contactNumber,
  whatsappNumber: property.whatsappNumber,
  highlights: property.highlights.join('\n'),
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

export function AdminLandFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { token } = useAdminAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState<LandFormState>(emptyForm)
  const [images, setImages] = useState<PropertyImage[]>([])
  const [removedPublicIds, setRemovedPublicIds] = useState<string[]>([])
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
          setError(cause instanceof Error ? cause.message : 'Unable to load the land listing')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [id, isEdit, token])

  const update = <K extends keyof LandFormState>(key: K, value: LandFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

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
    setImages((current) => [...current, { url, alt: form.title || 'Land image' }])
    setImageUrl('')
  }

  const removeImage = (index: number) => {
    const image = images[index]
    if (image?.publicId) {
      setRemovedPublicIds((current) => [...current, image.publicId as string])
    }
    setImages((current) => current.filter((_, position) => position !== index))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!token) {
      return
    }

    const areaSqft = toSqft(form.area, form.areaUnit)
    if (areaSqft <= 0) {
      setError('Enter the total land area')
      return
    }

    setSaving(true)
    setError(null)

    const payload = {
      title: form.title,
      description: form.description,
      price: Number(form.price),
      propertyType: 'Land',
      listingType: 'Sale',
      status: 'For Sale',
      areaSqft,
      bedrooms: 0,
      bathrooms: 0,
      furnishing: 'Not applicable',
      possession: 'Immediate',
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
      amenities: [],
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
      navigate('/admin/land')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to save the land listing')
    } finally {
      setSaving(false)
    }
  }

  const areaPreview = toSqft(form.area, form.areaUnit)

  return (
    <div className="admin">
      <Container>
        <div className="admin__bar">
          <div>
            <h1 className="admin__title">{isEdit ? 'Edit land' : 'Add land'}</h1>
            <p className="admin__subtitle">
              Saved as a Land listing; it appears on the public Land category once published.
            </p>
          </div>
          <Link className="admin__link-button" to="/admin/land">
            Back to list
          </Link>
        </div>

        <div className="admin__panel">
          {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

          {loading ? (
            <p className="admin__hint">Loading land listing…</p>
          ) : (
            <form className="admin__form" onSubmit={handleSubmit}>
              <div className="admin__field">
                <label htmlFor="title">Land name / title</label>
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
                  <label htmlFor="area">Total land area</label>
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
                    <select
                      aria-label="Area unit"
                      value={form.areaUnit}
                      onChange={(event) => update('areaUnit', event.target.value as AreaUnit)}
                    >
                      <option value="sqft">sqft</option>
                      <option value="acres">acres</option>
                    </select>
                  </div>
                  <p className="admin__hint">
                    {areaPreview > 0
                      ? `Stored as ${formatArea(areaPreview)}`
                      : 'Enter the total extent of the parcel.'}
                  </p>
                </div>
              </div>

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

              <div className="admin__field">
                <label htmlFor="highlights">Highlights (one per line)</label>
                <textarea
                  id="highlights"
                  value={form.highlights}
                  onChange={(event) => update('highlights', event.target.value)}
                />
              </div>

              <div className="admin__field">
                <label htmlFor="images">Land images</label>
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
                <input
                  id="imageUrl"
                  type="url"
                  value={imageUrl}
                  onChange={(event) => setImageUrl(event.target.value)}
                />
                <Button type="button" variant="secondary" onClick={addImageUrl}>
                  Add image URL
                </Button>
              </div>

              {images.length > 0 ? (
                <div className="admin__images">
                  {images.map((image, index) => (
                    <figure className="admin__image" key={`${image.url}-${index}`}>
                      <img src={image.url} alt={image.alt} />
                      <button type="button" onClick={() => removeImage(index)}>
                        Remove
                      </button>
                    </figure>
                  ))}
                </div>
              ) : null}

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
                  {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create land'}
                </Button>
                <Link className="admin__link-button" to="/admin/land">
                  Cancel
                </Link>
              </div>
            </form>
          )}
        </div>
      </Container>
    </div>
  )
}
