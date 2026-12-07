import { Link } from 'react-router-dom'
import { formatPrice } from '../data/cars'

export default function CarCard({ car }) {
  if (!car) return null

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-bmw-blue hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)]">
      <Link
        to={`/models/${car.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-neutral-100"
        aria-label={`View ${car.name}`}
      >
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 bg-ink/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          {car.series}
        </span>
        <span className="absolute bottom-0 right-0 bg-bmw-blue px-4 py-2 text-xs font-semibold text-white opacity-0 transition duration-300 group-hover:opacity-100">
          Discover →
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-400">
          {car.bodyType} · {car.year}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          <Link to={`/models/${car.id}`} className="transition-colors hover:text-bmw-blue">
            {car.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-500">{car.tagline}</p>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-neutral-200 py-4">
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
              Power
            </dt>
            <dd className="mt-1 text-sm font-semibold">{car.specs.power}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
              0–100 km/h
            </dt>
            <dd className="mt-1 text-sm font-semibold">{car.specs.acceleration}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
              Starting at
            </p>
            <p className="mt-1 text-lg font-semibold tracking-tight">{formatPrice(car.price)}</p>
          </div>
          <Link
            to={`/models/${car.id}`}
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-bmw-blue transition-colors hover:text-bmw-blue-dark"
          >
            Details <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
