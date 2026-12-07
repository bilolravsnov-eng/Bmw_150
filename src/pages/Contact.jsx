import { Link } from 'react-router-dom'
import ContactSection from '../components/Contact/ContactSection'

const locations = [
  { city: 'Manhattan', address: '200 Park Avenue, New York', phone: '+1 212 555 0199' },
  { city: 'Brooklyn', address: '85 Atlantic Avenue, Brooklyn', phone: '+1 718 555 0142' },
  { city: 'Long Island', address: '1400 Northern Boulevard, Roslyn', phone: '+1 516 555 0178' },
]

export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-36 text-white lg:pb-20 lg:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,102,177,0.3),transparent_55%)]" />
        <div className="shell relative">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/40">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">Contact</span>
          </nav>

          <p className="eyebrow mt-8 text-bmw-blue-light">Get in touch</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Let’s talk BMW.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
            Book a test drive, ask about financing or simply tell us which model caught your eye.
            Our specialists are ready to help.
          </p>
        </div>
      </section>

      <ContactSection />

      <section className="border-t border-neutral-200 bg-mist py-14 lg:py-16">
        <div className="shell">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Our centres</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Find a BMW centre near you.
              </h2>
            </div>
            <Link
              to="/models"
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bmw-blue transition-colors hover:text-bmw-blue-dark"
            >
              Explore models →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {locations.map((location) => (
              <div key={location.city} className="border border-neutral-200 bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bmw-blue">
                  {location.city}
                </p>
                <p className="mt-3 text-sm font-medium text-ink">{location.address}</p>
                <p className="mt-2 text-sm text-neutral-500">{location.phone}</p>
                <p className="mt-5 text-xs text-neutral-400">Mon – Sat · 9:00 – 19:00</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
