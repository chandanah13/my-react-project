import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Container } from '../../components/ui/Container'
import { Button } from '../../components/ui/Button'
import { useAdminAuth } from '../../context/adminAuthContext'
import {
  createAdminProperty,
  fetchAdminProperty,
  updateAdminProperty,
  uploadAdminPropertyImages,
} from '../../api/properties'
import type {
  ApiProperty,
  Furnishing,
  ListingType,
  PropertyImage,
  PropertyStatus,
  PropertyType,
} from '../../types'
import './Admin.css'

const propertyTypes: PropertyType[] = ['Land', 'Apartment', 'Villa', 'Plot', 'Commercial']
const listingTypes: ListingType[] = ['Sale', 'Rent']
const statuses: PropertyStatus[] = ['For Sale', 'For Rent', 'Sold', 'New Launch']
const furnishings: Furnishing[] = [
  'Unfurnished',
  'Semi furnished',
  'Fully furnished',
  'Not applicable',
]

interface FormState {
  title: string
  description: string
  price: string
  propertyType: PropertyType
  listingType: ListingType
  status: PropertyStatus
  areaSqft: string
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
  propertyType: 'Apartment',
  listingType: 'Sale',
  status: 'For Sale',
  areaSqft: '',
  bedrooms: '0',
  bathrooms: '0',
  furnishing: 'Unfurnished',
  possession: 'Ready to move',
  address: '',
  locality: '',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '',
  googleMapsUrl: '',
  contactName: '',
  contactNumber: '',
  whatsappNumber: '',
  highlights: '',
  amenities: '',
  featured: false,
  published: true,
}

const toFormState = (property: ApiProperty): FormState => ({
  title: property.title,
  description: property.description,
  price: String(property.price),
  propertyType: property.propertyType,
  listingType: property.listingType,
  status: property.status,
  areaSqft: String(property.areaSqft),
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

export function AdminPropertyFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const { token } = useAdminAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState<FormState>(emptyForm)
  const [images, setImages] = useState<PropertyImage[]>([])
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
    setImages((current) => [...current, { url, alt: form.title || 'Property image' }])
    setImageUrl('')
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!token) {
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
      areaSqft: Number(form.areaSqft),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      furnishing: form.furnishing,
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
      amenities: toLines(form.amenities),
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
      navigate('/admin/properties')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to save the property')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="admin">
      <Container>
        <div className="admin__bar">
          <div>
            <h1 className="admin__title">{isEdit ? 'Edit property' : 'Add property'}</h1>
            <p className="admin__subtitle">
              Fields marked required are validated by the API before saving.
            </p>
          </div>
          <Link className="admin__link-button" to="/admin/properties">
            Back to list
          </Link>
        </div>

        <div className="admin__panel">
          {error ? <p className="admin__notice admin__notice--error">{error}</p> : null}

          {loading ? (
            <p className="admin__hint">Loading property…</p>
          ) : (
            <form className="admin__form" onSubmit={handleSubmit}>
              <div className="admin__field">
                <label htmlFor="title">Property name / title</label>
                <input
                  id="title"
                  required
                  minLength={3}
                  value={form.title}
                  onChange={(event) => update('title', event.target.value)}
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
                  <label htmlFor="propertyType">Property type</label>
                  <select
                    id="propertyType"
                    value={form.propertyType}
                    onChange={(event) => update('propertyType', event.target.value as PropertyType)}
                  >
                    {propertyTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="admin__field">
                  <label htmlFor="listingType">Sale / Rent</label>
                  <select
                    id="listingType"
                    value={form.listingType}
                    onChange={(event) => update('listingType', event.target.value as ListingType)}
                  >
                    {listingTypes.map((type) => (
                      <option key={type}>{type}</option>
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
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div className="admin__field">
                  <label htmlFor="areaSqft">Area (sqft)</label>
                  <input
                    id="areaSqft"
                    type="number"
                    min={0}
                    required
                    value={form.areaSqft}
                    onChange={(event) => update('areaSqft', event.target.value)}
                  />
                </div>

                <div className="admin__field">
                  <label htmlFor="bedrooms">Bedrooms</label>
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
                    {furnishings.map((option) => (
                      <option key={option}>{option}</option>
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

              <div className="admin__grid">
                <div className="admin__field">
                  <label htmlFor="address">Address</label>
                  <input
                    id="address"
                    required
                    value={form.address}
                    onChange={(event) => update('address', event.target.value)}
                  />
                </div>

                <div className="admin__field">
                  <label htmlFor="locality">Locality</label>
                  <input
                    id="locality"
                    required
                    value={form.locality}
                    onChange={(event) => update('locality', event.target.value)}
                  />
                </div>

                <div className="admin__field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    required
                    value={form.city}
                    onChange={(event) => update('city', event.target.value)}
                  />
                </div>

                <div className="admin__field">
                  <label htmlFor="state">State</label>
                  <input
                    id="state"
                    required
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
                  <label htmlFor="contactName">Contact name</label>
                  <input
                    id="contactName"
                    required
                    value={form.contactName}
                    onChange={(event) => update('contactName', event.target.value)}
                  />
                </div>

                <div className="admin__field">
                  <label htmlFor="contactNumber">Contact number</label>
                  <input
                    id="contactNumber"
                    required
                    value={form.contactNumber}
                    onChange={(event) => update('contactNumber', event.target.value)}
                  />
                </div>

                <div className="admin__field">
                  <label htmlFor="whatsappNumber">WhatsApp number</label>
                  <input
                    id="whatsappNumber"
                    required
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

                <div className="admin__field">
                  <label htmlFor="amenities">Amenities (one per line)</label>
                  <textarea
                    id="amenities"
                    value={form.amenities}
                    onChange={(event) => update('amenities', event.target.value)}
                  />
                </div>
              </div>

              <div className="admin__field">
                <label htmlFor="images">Property images</label>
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
                    : 'Uploads go to Cloudinary; only the resulting URLs are stored.'}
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
                      <button
                        type="button"
                        onClick={() => setImages((current) => current.filter((_, i) => i !== index))}
                      >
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
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create property'}
                </Button>
                <Link className="admin__link-button" to="/admin/properties">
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
