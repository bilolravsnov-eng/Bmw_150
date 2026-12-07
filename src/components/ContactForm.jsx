import { useState } from 'react'
import { cars } from '../data/cars'

const subjects = [
  'General inquiry',
  'Book a test drive',
  'Financing and leasing',
  'Service appointment',
]

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  subject: subjects[0],
  model: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please tell us a little more (at least 10 characters).'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setForm(emptyForm)
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="border border-bmw-blue/30 bg-bmw-blue/5 p-8 sm:p-10" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bmw-blue text-xl text-white">
          ✓
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight">
          Thank you, {form.name.split(' ')[0]}.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
          Your message about <span className="font-medium text-ink">{form.subject.toLowerCase()}</span>
          {form.model ? ` and the ${form.model}` : ''} has been received. A BMW specialist will
          contact you at {form.email} within one business day.
        </p>
        <button type="button" onClick={handleReset} className="btn-primary mt-8">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
          >
            Full name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Alex Morgan"
            className={`field ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
          >
            Email address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="alex@example.com"
            className={`field ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
          >
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 212 555 0199"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
          >
            How can we help?
          </label>
          <select
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            className="field"
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="model"
          className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
        >
          Model of interest
        </label>
        <select id="model" name="model" value={form.model} onChange={handleChange} className="field">
          <option value="">Select a model (optional)</option>
          {cars.map((car) => (
            <option key={car.id} value={car.shortName}>
              {car.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
        >
          Your message *
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us what you are looking for, or when you would like to visit."
          className={`field resize-none ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
      </div>

      <div className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-neutral-400">
          By submitting, you agree to be contacted about your inquiry.
        </p>
        <button type="submit" className="btn-primary shrink-0">
          Send message
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  )
}
