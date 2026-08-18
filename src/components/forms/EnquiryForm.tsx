import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Button } from '../ui/Button'
import { siteConfig, whatsappHref } from '../../data/site'
import './EnquiryForm.css'

export interface EnquiryValues {
  name: string
  phone: string
  location: string
  requirement: string
}

const requirements = [
  'Land',
  'Empty site / plot',
  'Commercial site',
  'Building / house',
  'Selling my property',
  'Legal assistance',
]

const emptyValues: EnquiryValues = {
  name: '',
  phone: '',
  location: '',
  requirement: requirements[0],
}

interface EnquiryFormProps {
  title?: string
  description?: string
  className?: string
  variant?: 'card' | 'plain'
}

export function EnquiryForm({
  title = 'Send an enquiry',
  description = 'Tell us what you are looking for and an advisor will call you back the same working day.',
  className,
  variant = 'card',
}: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryValues>(emptyValues)
  const [submitted, setSubmitted] = useState<EnquiryValues | null>(null)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setSubmitted(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(values)
    setValues(emptyValues)
  }

  const classes = ['enquiry', `enquiry--${variant}`, className].filter(Boolean).join(' ')

  return (
    <form className={classes} onSubmit={handleSubmit}>
      <div className="enquiry__header">
        <h3 className="enquiry__title">{title}</h3>
        <p className="enquiry__description">{description}</p>
      </div>

      <div className="enquiry__field">
        <label htmlFor="enquiry-name">Name</label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
          value={values.name}
          onChange={handleChange}
        />
      </div>

      <div className="enquiry__field">
        <label htmlFor="enquiry-phone">Phone number</label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="10-digit mobile number"
          pattern="[0-9+\s-]{10,15}"
          required
          value={values.phone}
          onChange={handleChange}
        />
      </div>

      <div className="enquiry__field">
        <label htmlFor="enquiry-location">Preferred location</label>
        <input
          id="enquiry-location"
          name="location"
          type="text"
          placeholder="e.g. Kanakapura Road, Devanahalli"
          required
          value={values.location}
          onChange={handleChange}
        />
      </div>

      <div className="enquiry__field">
        <label htmlFor="enquiry-requirement">Requirement</label>
        <select
          id="enquiry-requirement"
          name="requirement"
          required
          value={values.requirement}
          onChange={handleChange}
        >
          {requirements.map((requirement) => (
            <option key={requirement} value={requirement}>
              {requirement}
            </option>
          ))}
        </select>
      </div>

      <Button className="enquiry__submit" type="submit" variant="accent">
        Submit enquiry
      </Button>

      {submitted ? (
        <p className="enquiry__note" role="status">
          Thanks {submitted.name.split(' ')[0]} — we have your requirement. For an instant reply,{' '}
          <a
            href={whatsappHref(
              siteConfig.phone,
              `Hi ${siteConfig.name}, I am ${submitted.name}. I am looking for ${submitted.requirement} in ${submitted.location}. My number is ${submitted.phone}.`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      ) : (
        <p className="enquiry__note">
          We never share your number. Prefer to talk?{' '}
          <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}>{siteConfig.phone}</a>
        </p>
      )}
    </form>
  )
}
