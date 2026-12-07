import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CarCard from '../components/CarCard'
import { cars } from '../data/cars'

const categories = ['All', 'Sedan', 'SUV', 'Coupe', 'Electric', 'M Series']

const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'power', label: 'Most powerful' },
]

function matchesCategory(car, category) {
  if (category === 'All') return true
  if (category === 'M Series') return car.series === 'M Series'
  if (category === 'Electric') return car.fuelType === 'Electric'
  return car.bodyType === category
}

function powerOf(car) {
  return Number.parseInt(car.specs.power, 10)
}

export default function Models() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(160000)

  const filteredCars = useMemo(() => {
    const query = search.trim().toLowerCase()

    const result = cars.filter((car) => {
      const searchable = [car.name, car.series, car.bodyType, car.tagline, car.fuelType]
        .join(' ')
        .toLowerCase()

      return (
        matchesCategory(car, category) &&
        (!query || searchable.includes(query)) &&
        car.price <= maxPrice
      )
    })

    if (sort === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sort === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    } else if (sort === 'power') {
      result.sort((a, b) => powerOf(b) - powerOf(a))
    }

    return result
  }, [search, category, sort, maxPrice])

  const hasFilters =
    search !== '' || category !== 'All' || sort !== 'featured' || maxPrice !== 160000

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setSort('featured')
    setMaxPrice(160000)
  }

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
            <span className="text-white/70">Models</span>
          </nav>

          <p className="eyebrow mt-8 text-bmw-blue-light">The complete range</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
            The BMW lineup.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
            Search, filter and compare every sedan, SUV, coupe and electric model. Your next BMW
            starts here.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="shell">
          <div className="border border-neutral-200 p-5 sm:p-7">
            <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <label
                  htmlFor="model-search"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
                >
                  Search models
                </label>
                <div className="relative">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                  </svg>
                  <input
                    id="model-search"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by name, body type or fuel…"
                    className="field pl-11"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="model-sort"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
                >
                  Sort by
                </label>
                <select
                  id="model-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="field"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="model-price"
                    className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500"
                  >
                    Maximum price
                  </label>
                  <span className="text-xs font-semibold text-bmw-blue">
                    ${maxPrice.toLocaleString('en-US')}
                  </span>
                </div>
                <input
                  id="model-price"
                  type="range"
                  min="50000"
                  max="160000"
                  step="5000"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                  className="mt-3 h-1 w-full cursor-pointer accent-bmw-blue"
                />
                <div className="mt-1 flex justify-between text-[10px] text-neutral-400">
                  <span>$50k</span>
                  <span>$160k</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200 pt-5">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition ${
                    category === item
                      ? 'border-bmw-blue bg-bmw-blue text-white'
                      : 'border-neutral-300 text-neutral-500 hover:border-bmw-blue hover:text-bmw-blue'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-sm text-neutral-500">
              Showing <span className="font-semibold text-ink">{filteredCars.length}</span> of{' '}
              {cars.length} models
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bmw-blue transition-colors hover:text-bmw-blue-dark"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredCars.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="mt-6 border border-neutral-200 bg-mist px-6 py-20 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bmw-blue">
                No matches
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                No models match your filters.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-neutral-500">
                Try a different search term, increase the price range or reset the filters to see
                the full lineup.
              </p>
              <button type="button" onClick={resetFilters} className="btn-primary mt-8">
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
