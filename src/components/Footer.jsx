import { useState } from 'react'
import { Link } from 'react-router-dom'

const exploreLinks = [
  { to: '/', label: 'Home' },
  { to: '/models', label: 'All models' },
  { to: '/configurator', label: 'Configurator' },
  { to: '/contact', label: 'Contact' },
]

const modelLinks = [
  { to: '/models/m4', label: 'BMW M4 Competition' },
  { to: '/models/i7', label: 'BMW i7' },
  { to: '/models/x7', label: 'BMW X7' },
  { to: '/models/m5', label: 'BMW M5' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event) => {
    event.preventDefault()
    if (!email.includes('@')) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-ink text-white">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-sm font-bold tracking-[0.1em]">
                B
              </span>
              <span className="text-xl font-bold tracking-[0.28em]">BMW</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              A concept experience inspired by the design, performance and innovation of BMW.
              Explore the lineup and build a car that is unmistakably yours.
            </p>
            <div className="mt-6 flex gap-2">
              {['Instagram', 'X', 'YouTube'].map((network) => (
                <button
                  key={network}
                  type="button"
                  aria-label={network}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60 transition hover:border-bmw-blue hover:bg-bmw-blue hover:text-white"
                >
                  {network === 'Instagram' ? 'IG' : network === 'YouTube' ? 'YT' : 'X'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 transition-colors hover:text-bmw-blue-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Models
            </h3>
            <ul className="mt-5 space-y-3">
              {modelLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/70 transition-colors hover:text-bmw-blue-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              Stay in the know
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              New models, electric news and exclusive events, delivered occasionally.
            </p>

            {subscribed ? (
              <p className="mt-5 border border-bmw-blue/50 bg-bmw-blue/10 px-4 py-3 text-sm text-bmw-blue-light" aria-live="polite">
                You are on the list. Watch your inbox.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-bmw-blue"
                />
                <button
                  type="submit"
                  className="flex w-12 items-center justify-center bg-bmw-blue text-white transition hover:bg-bmw-blue-dark"
                  aria-label="Subscribe"
                >
                  →
                </button>
              </form>
            )}

            <p className="mt-6 text-sm text-white/55">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/35">
                Visitor centre
              </span>
              200 Park Avenue, New York, NY
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 BMW Inspired. Concept experience.</p>
          <p>Privacy · Terms · Cookies</p>
        </div>
      </div>
    </footer>
  )
}
