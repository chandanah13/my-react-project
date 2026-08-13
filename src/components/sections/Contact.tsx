import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { siteConfig } from '../../data/site'
import './Contact.css'

interface EnquiryForm {
  name: string
  phone: string
  email: string
  interest: string
  message: string
}

const emptyForm: EnquiryForm = {
  name: '',
  phone: '',
  email: '',
  interest: 'Buying a home',
  message: '',
}

const interests = ['Buying a home', 'Renting a home', 'Selling my property', 'Commercial space']

export function Contact() {
  const [form, setForm] = useState<EnquiryForm>(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSubmitted(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // No backend yet — the enquiry is acknowledged locally until the API lands.
    setSubmitted(true)
    setForm(emptyForm)
  }

  return (
    <section className="contact" id="contact">
      <Container className="contact__inner">
        <div className="contact__details">
          <SectionHeading
            eyebrow="Contact"
            align="left"
            title="Talk to us about your next property"
            description="Share a few details and one of our advisors will call you back on the same working day."
          />

          <ul className="contact__list">
            <li>
              <span className="contact__label">Phone</span>
              <a className="contact__value" href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <span className="contact__label">Email</span>
              <a className="contact__value" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </li>
            <li>
              <span className="contact__label">Office</span>
              <span className="contact__value">{siteConfig.address}</span>
            </li>
            <li>
              <span className="contact__label">Hours</span>
              <span className="contact__value">{siteConfig.hours}</span>
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="contact__row">
            <div className="contact__field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="contact__field">
            <label htmlFor="interest">I am interested in</label>
            <select id="interest" name="interest" value={form.interest} onChange={handleChange}>
              {interests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </div>

          <div className="contact__field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Budget, preferred locality, timeline…"
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <Button type="submit">Request a callback</Button>

          <p className="contact__status" role="status">
            {submitted
              ? 'Thanks! Your enquiry is noted — we will call you back shortly.'
              : 'We never share your details with third parties.'}
          </p>
        </form>
      </Container>
    </section>
  )
}
