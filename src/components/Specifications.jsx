export default function Specifications({ car }) {
  if (!car) return null

  const specs = car.specs
  const rows = [
    ['Engine', specs.engine],
    ['Power', specs.power],
    ['Torque', specs.torque],
    ['0–100 km/h', specs.acceleration],
    ['Top speed', specs.topSpeed],
    ['Transmission', specs.transmission],
    ['Drivetrain', specs.drivetrain],
    ['Seats', specs.seats],
    ['Fuel economy', specs.fuelEconomy],
    ...(specs.range ? [['Electric range', specs.range]] : []),
  ]

  return (
    <section aria-labelledby="specifications-heading">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Engineering</p>
          <h2
            id="specifications-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Technical specifications.
          </h2>
        </div>
        <p className="hidden max-w-xs text-right text-xs leading-relaxed text-neutral-400 sm:block">
          Manufacturer estimates for the {car.year} {car.shortName}.
        </p>
      </div>

      <dl className="mt-8 grid gap-x-12 border-t border-neutral-200 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-6 border-b border-neutral-200 py-4"
          >
            <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
              {label}
            </dt>
            <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
