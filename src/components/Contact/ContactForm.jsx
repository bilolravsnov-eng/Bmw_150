import { useState } from 'react'
import ContactInput from './ContactInput'
import ContactSelect from './ContactSelect'
import ContactTextarea from './ContactTextarea'
import ContactButton from './ContactButton'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const recipientEmail = import.meta.env.VITE_CONTACT_EMAIL

const helpOptions = [
  'General inquiry',
  'Book a test drive',
  'Purchase a BMW',
  'Request a price',
  'Service',
]

const modelOptions = ['BMW M3', 'BMW M4', 'BMW M5', 'BMW X5', 'BMW X6', 'BMW i7', 'BMW X7']

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  help: '',
  model: '',
  message: '',
}

async function defaultSendInquiry(params) {
  const { default: emailjs } = await import('@emailjs/browser')
  return emailjs.send(serviceId, templateId, params, { publicKey })
}

function validate(form) {
  const errors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const phone = form.phone.trim()
  const message = form.message.trim()
  const phoneDigits = phone.replace(/\D/g, '')

  if (name.length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!email) {
    errors.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!phone) {
    errors.phone = 'Phone number is required.'
  } else if (!/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (!form.help) {
    errors.help = 'Please choose how we can help.'
  }

  if (!form.model) {
    errors.model = 'Please select a model of interest.'
  }

  if (!message) {
    errors.message = 'Please enter your message.'
  } else if (message.length < 10) {
    errors.message = 'Please tell us a little more (at least 10 characters).'
  }

  return errors
}

export default function ContactForm({ sendInquiry }) {
  const send = sendInquiry ?? defaultSendInquiry
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  const isSending = status === 'sending'

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => {
      if (!previous[name]) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })

    if (status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isSending) return

    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    if (!sendInquiry && (!serviceId || !templateId || !publicKey)) {
      setStatus('error')
      setErrorMessage(
        'Email delivery is not configured. Add your EmailJS keys to .env and restart the dev server.',
      )
      return
    }

    setStatus('sending')
    setErrorMessage('')

    const templateParams = {
      from_name: form.name.trim(),
      reply_to: form.email.trim(),
      phone: form.phone.trim(),
      help_type: form.help,
      model: form.model,
      message: form.message.trim(),
    }

    if (recipientEmail) {
      templateParams.to_email = recipientEmail
    }

    try {
      const response = await send(templateParams)

      if (response && typeof response.status === 'number' && response.status !== 200) {
        throw new Error(response.text || 'The email service rejected the request.')
      }

      setSubmittedName(form.name.trim().split(' ')[0])
      setForm(emptyForm)
      setErrors({})
      setStatus('success')
    } catch (error) {
      const detail = error?.text || error?.message
      setErrorMessage(
        detail
          ? `Your message was not sent: ${detail}`
          : 'Your message was not sent. Please try again or call us directly.',
      )
      setStatus('error')
    }
  }

  const handleStartAgain = () => {
    setForm(emptyForm)
    setErrors({})
    setErrorMessage('')
    setSubmittedName('')
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div className="contact-status contact-status--success" role="status" aria-live="polite">
        <span className="contact-status-icon" aria-hidden="true">
          ✓
        </span>
        <h3 className="contact-status-title">Message sent.</h3>
        <p className="contact-status-text">
          Thank you{submittedName ? `, ${submittedName}` : ''}. Your inquiry has been delivered to
          our BMW team. We will reply by email within one business day.
        </p>
        <ContactButton type="button" onClick={handleStartAgain}>
          Send another inquiry
        </ContactButton>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {status === 'error' && (
        <div className="contact-status contact-status--error" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="contact-form-grid">
        <ContactInput
          id="contact-name"
          name="name"
          label="Full Name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Alex Morgan"
          autoComplete="name"
          required
          disabled={isSending}
        />

        <ContactInput
          id="contact-email"
          name="email"
          label="Email Address"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="alex@example.com"
          autoComplete="email"
          required
          disabled={isSending}
        />

        <ContactInput
          id="contact-phone"
          name="phone"
          label="Phone Number"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="+1 212 555 0199"
          autoComplete="tel"
          required
          disabled={isSending}
        />

        <ContactSelect
          id="contact-help"
          name="help"
          label="How can we help?"
          value={form.help}
          onChange={handleChange}
          options={helpOptions}
          error={errors.help}
          placeholder="Select an option"
          required
          disabled={isSending}
        />

        <ContactSelect
          id="contact-model"
          name="model"
          label="Model of Interest"
          value={form.model}
          onChange={handleChange}
          options={modelOptions}
          error={errors.model}
          placeholder="Select a model"
          required
          full
          disabled={isSending}
        />

        <ContactTextarea
          id="contact-message"
          name="message"
          label="Your Message"
          value={form.message}
          onChange={handleChange}
          error={errors.message}
          placeholder="Tell us what you are looking for, or when you would like to visit."
          required
          disabled={isSending}
        />
      </div>

      <div className="contact-form-actions">
        <p className="contact-form-note">
          <span className="contact-required" aria-hidden="true">
            *
          </span>{' '}
          Required fields
        </p>
        <ContactButton isLoading={isSending}>Send inquiry</ContactButton>
      </div>
    </form>
  )
}
