import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CarGallery from '../components/CarGallery'
import CarCard from '../components/CarCard'
import Specifications from '../components/Specifications'
import { cars, formatPrice, getCarById } from '../data/cars'

export default function Details() {
  const { id } = useParams()
  const car = getCarById(id)
  const [colorIndex, setColorIndex] = useState(0)

  if (!car) {
    return (
      <section className="bg-white pb-20 pt-40">
        <div className="shell text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Model not found.</h1>
          <p className="mx-auto mt-4 max-w-md text-neutral-500">
            The BMW you are looking for is not in our current lineup.
          </p>
          <Link to="/models" className="btn-primary mt-8">
            Browse all models
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    )
  }

  const selectedColor = car.colors[colorIndex]
  const relatedCars = cars
    .filter(
      (item) => item.id !== car.id && (item.bodyType === car.bodyType || item.series === car.series),
    )
    .slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-12 pt-32 text-white lg:pb-16 lg:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,102,177,0.28),transparent_55%)]" />
        <div className="shell relative">
          <nav className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/40">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link to="/models" className="transition-colors hover:text-white">
              Models
            </Link>
            <span>/</span>
            <span className="text-white/70">{car.shortName}</span>
          </nav>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-bmw-blue-light">
                {car.series} · {car.bodyType}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                {car.name}
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/60">{car.tagline}</p>
            </div>

            <dl className="flex gap-8 border-t border-white/15 pt-5 lg:border-0 lg:pt-0">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/40">Power</dt>
                <dd className="mt-1 text-lg font-semibold">{car.specs.power}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/40">0–100 km/h</dt>
                <dd className="mt-1 text-lg font-semibold">{car.specs.acceleration}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/40">From</dt>
                <dd className="mt-1 text-lg font-semibold">{formatPrice(car.price)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <CarGallery car={car} />
            <div className="mt-8 max-w-2xl">
              <p className="eyebrow">Overview</p>
              <p className="mt-3 text-base leading-relaxed text-neutral-600">{car.description}</p>
            </div>
          </div>

          <aside className="border border-neutral-200 p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Starting MSRP
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight">{formatPrice(car.price)}</p>
            <p className="mt-2 text-xs text-neutral-400">
              Excludes destination, taxes and registration fees.
            </p>

            <div className="mt-6 border-t border-neutral-200 pt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                Exterior colour
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {car.colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setColorIndex(index)}
                    className={`h-9 w-9 rounded-full border border-neutral-300 transition ${
                      index === colorIndex
                        ? 'ring-2 ring-bmw-blue ring-offset-2'
                        : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                    aria-pressed={index === colorIndex}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm font-medium">{selectedColor.name}</p>
              <p className="text-xs text-neutral-400">
                {selectedColor.price === 0
                  ? 'Included'
                  : `+ ${formatPrice(selectedColor.price)}`}
              </p>
            </div>

            <dl className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">Engine</dt>
                <dd className="text-right font-medium">{car.specs.engine}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">Drivetrain</dt>
                <dd className="text-right font-medium">{car.specs.drivetrain}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">Seats</dt>
                <dd className="text-right font-medium">{car.specs.seats}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">Model year</dt>
                <dd className="text-right font-medium">{car.year}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3">
              <Link to={`/configurator?model=${car.id}`} className="btn-primary w-full">
                Build & price
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="btn-dark w-full">
                Book a test drive
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-mist py-16 lg:py-20">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <Specifications car={car} />

          <div>
            <p className="eyebrow">Highlights</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Standard features.
            </h2>
            <ul className="mt-8 border-t border-neutral-200">
              {car.features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-center gap-4 border-b border-neutral-200 py-4 text-sm"
                >
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-bmw-blue">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedCars.length > 0 && (
        <section className="bg-white py-16 lg:py-20">
          <div className="shell">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Explore similar models.
                </h2>
              </div>
              <Link
                to="/models"
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bmw-blue transition-colors hover:text-bmw-blue-dark"
              >
                All models →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((related) => (
                <CarCard key={related.id} car={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
