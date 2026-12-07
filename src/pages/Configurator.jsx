import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { cars, formatPrice, getCarById } from '../data/cars'
import {
  exteriorColors,
  interiorOptions,
  packageOptions,
  trimOptions,
  wheelOptions,
} from '../data/options'

function priceLabel(value) {
  return value === 0 ? 'Included' : `+ ${formatPrice(value)}`
}

export default function Configurator() {
  const [searchParams] = useSearchParams()
  const requestedModel = searchParams.get('model')
  const startingCar = getCarById(requestedModel) ?? getCarById('m4') ?? cars[0]

  const [modelId, setModelId] = useState(startingCar.id)
  const [trimId, setTrimId] = useState(trimOptions[0].id)
  const [colorName, setColorName] = useState(exteriorColors[0].name)
  const [wheelId, setWheelId] = useState(wheelOptions[0].id)
  const [interiorId, setInteriorId] = useState(interiorOptions[0].id)
  const [selectedPackages, setSelectedPackages] = useState([])
  const [reserved, setReserved] = useState(false)
  const [reference, setReference] = useState('')

  const car = getCarById(modelId) ?? cars[0]
  const trim = trimOptions.find((option) => option.id === trimId) ?? trimOptions[0]
  const color = exteriorColors.find((option) => option.name === colorName) ?? exteriorColors[0]
  const wheel = wheelOptions.find((option) => option.id === wheelId) ?? wheelOptions[0]
  const interior = interiorOptions.find((option) => option.id === interiorId) ?? interiorOptions[0]
  const chosenPackages = packageOptions.filter((option) => selectedPackages.includes(option.id))

  const packagesTotal = chosenPackages.reduce((sum, option) => sum + option.price, 0)
  const total = car.price + trim.price + color.price + wheel.price + interior.price + packagesTotal

  const togglePackage = (packageId) => {
    setSelectedPackages((previous) =>
      previous.includes(packageId)
        ? previous.filter((item) => item !== packageId)
        : [...previous, packageId],
    )
  }

  const handleReserve = () => {
    setReference(`BMW-${car.id.toUpperCase()}-${total}`)
    setReserved(true)
    window.scrollTo(0, 0)
  }

  const handleStartOver = () => {
    setTrimId(trimOptions[0].id)
    setColorName(exteriorColors[0].name)
    setWheelId(wheelOptions[0].id)
    setInteriorId(interiorOptions[0].id)
    setSelectedPackages([])
    setReserved(false)
    setReference('')
    window.scrollTo(0, 0)
  }

  if (reserved) {
    return (
      <>
        <section className="relative overflow-hidden bg-ink pb-12 pt-36 text-white lg:pt-44">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,102,177,0.3),transparent_55%)]" />
          <div className="shell relative">
            <p className="eyebrow text-bmw-blue-light">Configuration saved</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Your BMW is configured.
            </h1>
            <p className="mt-4 max-w-xl text-white/60">
              Review your build below. A BMW specialist can help you arrange a test drive and
              finalise the details.
            </p>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="shell">
            <div className="mx-auto max-w-4xl border border-neutral-200">
              <div className="relative aspect-[16/8] overflow-hidden bg-neutral-100">
                <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-5 left-6 text-white">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                    Reference {reference}
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">{car.name}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex items-start gap-4 border border-bmw-blue/30 bg-bmw-blue/5 p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bmw-blue text-sm text-white">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Your configuration has been saved.</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                      No payment has been taken. Visit your local BMW centre or send an inquiry to
                      continue.
                    </p>
                  </div>
                </div>

                <dl className="mt-8 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Model</dt>
                    <dd className="text-right font-medium">{car.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Trim</dt>
                    <dd className="text-right font-medium">{trim.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Exterior colour</dt>
                    <dd className="text-right font-medium">{color.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Wheels</dt>
                    <dd className="text-right font-medium">{wheel.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Interior</dt>
                    <dd className="text-right font-medium">{interior.name}</dd>
                  </div>
                  {chosenPackages.map((option) => (
                    <div key={option.id} className="flex justify-between gap-4">
                      <dt className="text-neutral-500">{option.name}</dt>
                      <dd className="text-right font-medium">{formatPrice(option.price)}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex items-end justify-between border-t border-neutral-300 pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Estimated total
                  </span>
                  <span className="text-3xl font-semibold tracking-tight">{formatPrice(total)}</span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contact" className="btn-primary flex-1">
                    Book a test drive
                    <span aria-hidden="true">→</span>
                  </Link>
                  <button type="button" onClick={handleStartOver} className="btn-dark flex-1">
                    Start over
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-12 pt-36 text-white lg:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,102,177,0.32),transparent_55%)]" />
        <div className="shell relative">
          <Link
            to="/models"
            className="text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
          >
            ← Back to models
          </Link>
          <p className="eyebrow mt-6 text-bmw-blue-light">Configurator</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Build your BMW.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60">
            Choose a model, refine every detail and watch your estimated price update in real time.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
          <div className="space-y-6">
            <div className="border border-neutral-200 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight">01 · Model</h2>
                <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  {car.series}
                </span>
              </div>

              <label htmlFor="config-model" className="sr-only">
                Select a model
              </label>
              <select
                id="config-model"
                value={modelId}
                onChange={(event) => setModelId(event.target.value)}
                className="field mt-5"
              >
                {cars.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {formatPrice(item.price)}
                  </option>
                ))}
              </select>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden bg-neutral-100">
                <img src={car.image} alt={car.name} className="h-full w-full object-cover" />
                <span
                  className="absolute left-4 top-4 h-9 w-9 rounded-full border-2 border-white shadow-lg"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold">{car.name}</span>
                <span className="text-neutral-500">{formatPrice(car.price)} base MSRP</span>
              </div>
            </div>

            <div className="border border-neutral-200 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">02 · Trim</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {trimOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTrimId(option.id)}
                    className={`border p-4 text-left transition ${
                      trimId === option.id
                        ? 'border-bmw-blue bg-bmw-blue/5'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{option.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-neutral-500">
                      {option.description}
                    </span>
                    <span className="mt-3 block text-xs font-semibold text-bmw-blue">
                      {priceLabel(option.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-neutral-200 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">03 · Exterior colour</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {exteriorColors.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    onClick={() => setColorName(option.name)}
                    className={`flex items-center gap-3 border p-4 text-left transition ${
                      colorName === option.name
                        ? 'border-bmw-blue bg-bmw-blue/5'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                    aria-pressed={colorName === option.name}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-full border border-neutral-300"
                      style={{ backgroundColor: option.hex }}
                    />
                    <span className="flex-1 text-sm font-medium">{option.name}</span>
                    <span className="text-xs text-neutral-500">{priceLabel(option.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-neutral-200 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">04 · Wheels</h2>
              <div className="mt-5 space-y-3">
                {wheelOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setWheelId(option.id)}
                    className={`flex w-full items-center justify-between gap-4 border p-4 text-left transition ${
                      wheelId === option.id
                        ? 'border-bmw-blue bg-bmw-blue/5'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                    aria-pressed={wheelId === option.id}
                  >
                    <span className="text-sm font-medium">{option.name}</span>
                    <span className="text-xs text-neutral-500">{priceLabel(option.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-neutral-200 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">05 · Interior</h2>
              <div className="mt-5 space-y-3">
                {interiorOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setInteriorId(option.id)}
                    className={`flex w-full items-center justify-between gap-4 border p-4 text-left transition ${
                      interiorId === option.id
                        ? 'border-bmw-blue bg-bmw-blue/5'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                    aria-pressed={interiorId === option.id}
                  >
                    <span className="text-sm font-medium">{option.name}</span>
                    <span className="text-xs text-neutral-500">{priceLabel(option.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-neutral-200 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">06 · Packages</h2>
              <p className="mt-2 text-sm text-neutral-500">Optional extras, add or remove freely.</p>
              <div className="mt-5 space-y-3">
                {packageOptions.map((option) => {
                  const checked = selectedPackages.includes(option.id)
                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-4 border p-4 transition ${
                        checked
                          ? 'border-bmw-blue bg-bmw-blue/5'
                          : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => togglePackage(option.id)}
                        className="h-4 w-4 accent-bmw-blue"
                      />
                      <span className="flex-1 text-sm font-medium">{option.name}</span>
                      <span className="text-xs text-neutral-500">
                        + {formatPrice(option.price)}
                      </span>
                    </label>
                  )
                })}
              </div>
            </div>
          </div>

          <aside className="border border-neutral-200 bg-mist lg:sticky lg:top-28">
            <div className="bg-ink px-6 py-5 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Your configuration
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight">{car.name}</p>
            </div>

            <div className="p-6">
              <img
                src={car.image}
                alt={car.name}
                className="aspect-[16/10] w-full object-cover"
              />

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Base MSRP</dt>
                  <dd className="font-medium">{formatPrice(car.price)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Trim · {trim.name}</dt>
                  <dd className="font-medium">{priceLabel(trim.price)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Colour · {color.name}</dt>
                  <dd className="font-medium">{priceLabel(color.price)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Wheels</dt>
                  <dd className="font-medium">{priceLabel(wheel.price)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Interior</dt>
                  <dd className="font-medium">{priceLabel(interior.price)}</dd>
                </div>
                {chosenPackages.map((option) => (
                  <div key={option.id} className="flex justify-between gap-4">
                    <dt className="max-w-[65%] text-neutral-500">{option.name}</dt>
                    <dd className="font-medium">{formatPrice(option.price)}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-end justify-between border-t border-neutral-300 pt-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                  Estimated total
                </span>
                <span className="text-2xl font-semibold tracking-tight">{formatPrice(total)}</span>
              </div>

              <button type="button" onClick={handleReserve} className="btn-primary mt-5 w-full">
                Reserve configuration
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">
                This is a concept builder for demonstration purposes. No payment will be taken.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
