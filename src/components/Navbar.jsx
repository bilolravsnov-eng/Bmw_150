import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/models', label: 'Models' },
  { to: '/configurator', label: 'Configurator' },
  { to: '/contact', label: 'Contact' },
]

function Roundel() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#050505" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="16" fill="#ffffff" />
      <path d="M24 8 A16 16 0 0 0 8 24 H24 Z" fill="#0066b1" />
      <path d="M24 40 A16 16 0 0 0 40 24 H24 Z" fill="#0066b1" />
      <circle cx="24" cy="24" r="16" fill="none" stroke="#050505" strokeWidth="1.5" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-white/10 bg-ink/95 py-3 backdrop-blur-xl'
            : 'bg-gradient-to-b from-black/75 via-black/20 to-transparent py-5'
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 text-white"
            aria-label="BMW home"
          >
            <Roundel />
            <span className="text-xl font-bold tracking-[0.28em]">BMW</span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                    isActive ? 'text-white' : 'text-white/65 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 h-px w-full bg-bmw-blue" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden border border-white/40 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition duration-300 hover:border-bmw-blue hover:bg-bmw-blue md:inline-flex"
            >
              Book a test drive
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-white/30 text-white lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-px w-5 bg-white transition duration-300 ${
                  menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-px w-5 bg-white transition duration-300 ${
                  menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 animate-fade-in bg-ink pt-28 lg:hidden">
          <nav className="shell flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-baseline gap-4 border-b border-white/10 py-5 text-3xl font-semibold tracking-tight transition-colors ${
                    isActive ? 'text-white' : 'text-white/55 hover:text-white'
                  }`
                }
              >
                <span className="text-xs font-medium tracking-[0.2em] text-bmw-blue">
                  0{index + 1}
                </span>
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setMenuOpen(false)} className="btn-primary mt-8">
              Book a test drive
              <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-10 text-xs uppercase tracking-[0.2em] text-white/35">
              {location.pathname === '/' ? 'Welcome to BMW' : 'The Ultimate Driving Machine'}
            </p>
          </nav>
        </div>
      )}
    </>
  )
}
