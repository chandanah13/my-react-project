import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { EnquiryForm } from '../forms/EnquiryForm'
import { mapsHref, siteConfig, socialLinks, telHref, whatsappHref } from '../../data/site'
import './Contact.css'

export function Contact() {
  return (
    <section className="contact" id="contact">
      <Container className="contact__inner">
        <div className="contact__details">
          <SectionHeading
            eyebrow="Contact us"
            align="left"
            title="Talk to us about your next property"
            description="Share a few details and one of our advisors will call you back on the same working day."
          />

          <ul className="contact__list">
            <li>
              <span className="contact__label">Phone</span>
              <a className="contact__value" href={telHref(siteConfig.phone)}>
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <span className="contact__label">WhatsApp</span>
              <a
                className="contact__value"
                href={whatsappHref(
                  siteConfig.whatsapp,
                  `Hi ${siteConfig.name}, I would like to know more about your listings.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.whatsapp}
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
              <a
                className="contact__value"
                href={mapsHref(siteConfig.address)}
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.address}
              </a>
            </li>
            <li>
              <span className="contact__label">Hours</span>
              <span className="contact__value">{siteConfig.hours}</span>
            </li>
            <li>
              <span className="contact__label">Service area</span>
              <span className="contact__value">Bangalore South &amp; Bangalore West</span>
            </li>
          </ul>

          <ul className="contact__socials">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  className="contact__social"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <span aria-hidden="true">{social.icon}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <EnquiryForm
          className="contact__form"
          title="Request a call back"
          description="Name, number, preferred location and what you need — that is all we require to get started."
        />
      </Container>
    </section>
  )
}
