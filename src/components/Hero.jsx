import { Link } from 'react-router-dom'

export default function Hero({
  eyebrow = 'The Ultimate Driving Machine',
  title = 'Sheer driving\npleasure.',
  subtitle = 'Discover a new generation of performance, precision and electric innovation. Built for every road that matters.',
  image = '/images/m4.jpg',
  primaryLabel = 'Explore models',
  primaryTo = '/models',
  secondaryLabel = 'Build your BMW',
  secondaryTo = '/configurator',
  stats = [
    { value: '503 hp', label: 'M4 Competition' },
    { value: '3.4 s', label: '0–100 km/h' },
    { value: '100%', label: 'Driving pleasure' },
  ],
}) {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
      <img
        src={image}
        alt="BMW car on the road"
        className="absolute inset-0 h-full w-full animate-zoom-slow object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      <div className="absolute left-0 top-1/3 h-px w-24 bg-bmw-blue" />

      <div className="shell relative z-10 pb-12 pt-32 lg:pb-20">
        <div className="max-w-4xl">
          <p className="eyebrow flex animate-fade-up items-center gap-3 text-white/80 [animation-delay:50ms]">
            <span className="h-px w-10 bg-bmw-blue-light" />
            {eyebrow}
          </p>

          <h1 className="mt-6 animate-fade-up text-5xl font-semibold leading-[0.97] tracking-[-0.04em] [animation-delay:140ms] sm:text-6xl lg:text-8xl">
            {title.split('\n').map((line, index) => (
              <span key={index} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-white/70 [animation-delay:240ms] sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:340ms]">
            <Link to={primaryTo} className="btn-primary">
              {primaryLabel}
              <span aria-hidden="true">→</span>
            </Link>
            <Link to={secondaryTo} className="btn-ghost">
              {secondaryLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {stats.length > 0 && (
          <dl className="mt-14 grid max-w-4xl animate-fade-up grid-cols-2 gap-y-6 border-t border-white/20 pt-7 [animation-delay:440ms] sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="pr-4">
                <dt className="text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/50">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
