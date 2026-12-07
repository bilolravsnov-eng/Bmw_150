import ContactInfo from './ContactInfo'
import ContactForm from './ContactForm'
import './Contact.css'

const details = [
  {
    icon: 'address',
    label: 'Address',
    value: '200 Park Avenue, New York, NY 10166',
    note: 'BMW Experience Centre · Manhattan',
  },
  {
    icon: 'phone',
    label: 'Phone',
    value: '+1 212 555 0199',
    note: 'Sales, service and parts',
  },
  {
    icon: 'email',
    label: 'Email',
    value: 'hello@bmw-experience.com',
    note: 'We reply within one business day',
  },
]

const hours = [
  { days: 'Monday – Friday', time: '09:00 – 19:00' },
  { days: 'Saturday', time: '10:00 – 17:00' },
  { days: 'Sunday', time: 'Closed' },
]

export default function ContactSection({ sendInquiry }) {
  return (
    <section className="contact-section">
      <div className="contact-shell">
        <div className="contact-layout">
          <ContactInfo details={details} hours={hours} />

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <p className="contact-eyebrow">Car inquiry</p>
              <h2 className="contact-form-title">Send us a message.</h2>
              <p className="contact-form-subtitle">
                Complete the form and our team will get back to you shortly.
              </p>
            </div>

            <ContactForm sendInquiry={sendInquiry} />
          </div>
        </div>
      </div>
    </section>
  )
}
