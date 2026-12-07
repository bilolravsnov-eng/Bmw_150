import { useState } from 'react'

export default function CarGallery({ car }) {
  const images = car?.gallery?.length ? car.gallery : car?.image ? [car.image] : []
  const [active, setActive] = useState(0)

  if (images.length === 0) return null

  const showPrevious = () => setActive((current) => (current - 1 + images.length) % images.length)
  const showNext = () => setActive((current) => (current + 1) % images.length)

  return (
    <div>
      <div className="group relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <img
          key={images[active]}
          src={images[active]}
          alt={`${car.name}, view ${active + 1}`}
          className="h-full w-full animate-fade-in object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

        <span className="absolute left-5 top-5 bg-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          {car.series}
        </span>

        <div className="absolute bottom-4 left-5 flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-white">
          <span className="h-px w-8 bg-bmw-blue-light" />
          {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>

        <button
          type="button"
          onClick={showPrevious}
          className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/30 text-xl text-white backdrop-blur-sm transition hover:border-white hover:bg-bmw-blue"
          aria-label="Previous image"
        >
          ←
        </button>
        <button
          type="button"
          onClick={showNext}
          className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/30 text-xl text-white backdrop-blur-sm transition hover:border-white hover:bg-bmw-blue"
          aria-label="Next image"
        >
          →
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            className={`relative aspect-[4/3] overflow-hidden transition duration-300 ${
              index === active
                ? 'ring-2 ring-bmw-blue ring-offset-2'
                : 'opacity-60 hover:opacity-100'
            }`}
            aria-label={`Show image ${index + 1}`}
            aria-current={index === active}
          >
            <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
