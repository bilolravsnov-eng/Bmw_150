import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import CarCard from '../components/CarCard'
import { cars, featuredCarIds } from '../data/cars'

const featuredCars = cars.filter((car) => featuredCarIds.includes(car.id))

const pillars = [
  {
    number: '01',
    title: 'Precision engineering',
    description:
      'Every chassis, engine and surface is developed with obsessive attention to balance and feedback.',
  },
  {
    number: '02',
    title: 'Electric innovation',
    description:
      'From the i4 to the i7, BMW i combines instant torque with genuine long-distance comfort.',
  },
  {
    number: '03',
    title: 'M performance',
    description:
      'Motorsport-derived powertrains, carbon-fibre construction and uncompromising chassis tuning.',
  },
  {
    number: '04',
    title: 'Everyday luxury',
    description:
      'Premium materials, intuitive technology and a cabin designed around the person behind the wheel.',
  },
]

const electricStats = [
  { value: '536 hp', label: 'Dual motor' },
  { value: '308 mi', label: 'Range' },
  { value: '4.5 s', label: '0–100 km/h' },
]

export default function Home() {
  return (
    <>
      <Hero
        eyebrow="The Ultimate Driving Machine"
        title={'Sheer driving\npleasure.'}
        subtitle="Discover a new generation of performance, precision and electric innovation. Built for every road that matters."
        image="/images/m4.jpg"
        primaryLabel="Explore models"
        primaryTo="/models"
        secondaryLabel="Build your BMW"
        secondaryTo="/configurator"
        stats={[
          { value: '503 hp', label: 'M4 Competition' },
          { value: '3.0 s', label: 'Fastest 0–100' },
          { value: '11', label: 'Models to explore' },
        ]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The lineup</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Find the BMW that moves you.
              </h2>
            </div>
            <Link
              to="/models"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bmw-blue"
            >
              View all models
              <span className="transition duration-300 group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite py-20 text-white lg:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow text-bmw-blue-light">Why BMW</p>
            <h2 className="mt-4 max-w-lg text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Engineered around the driver.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60">
              More than a hundred years of engineering have shaped a simple idea: a car should feel
              like an extension of the person driving it. That idea still guides every decision we
              make.
            </p>
            <Link to="/models" className="btn-primary mt-8">
              Discover the range
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div key={pillar.number} className="bg-graphite p-7 transition duration-300 hover:bg-steel sm:p-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-bmw-blue-light">
                  {pillar.number}
                </p>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="grid lg:grid-cols-2">
          <div className="group relative min-h-[340px] overflow-hidden lg:min-h-[560px]">
            <img
              src="/images/i7.jpg"
              alt="BMW i7 electric luxury sedan"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center bg-mist px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
            <div className="max-w-lg">
              <p className="eyebrow">BMW i</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                The future is electric.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-neutral-600">
                Instant torque, zero tailpipe emissions and the same driving pleasure you expect
                from BMW. The i7 turns every journey into a quiet, effortless experience.
              </p>

              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-neutral-200 pt-6">
                {electricStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <Link to="/models/i7" className="btn-dark mt-9">
                Explore the BMW i7
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
        <img
          src="/images/m2.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
        <div className="shell relative">
          <p className="eyebrow text-bmw-blue-light">BMW M</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Power you can feel. Precision you can trust.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65">
            Born on the track and refined for the road. BMW M models deliver uncompromising
            performance without sacrificing everyday usability.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/models" className="btn-primary">
              Explore M models
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/configurator?model=m4" className="btn-ghost">
              Build an M4
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-8 border border-neutral-200 bg-mist p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">Your next chapter</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Your BMW is waiting.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">
                Book a test drive at your nearest BMW centre or start building the car you have
                always wanted.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                Book a test drive
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/configurator" className="btn-dark">
                Start configuring
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
