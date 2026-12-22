import SpiceMark from './SpiceMark'

const items = [
  'Rendang 12 jam',
  'Rempah Nusantara',
  'Dimasak perlahan',
  'Api arang',
  'Sejak 2016',
  'Kemang, Jakarta',
]

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <div key={item} className="flex items-center">
          <span
            className={`px-6 font-display text-[clamp(1.4rem,2.5vw,2.15rem)] leading-none tracking-[-0.015em] sm:px-9 ${
              index % 2 === 1 ? 'italic text-ember' : 'text-cream'
            }`}
          >
            {item}
          </span>
          <SpiceMark className="h-3.5 w-3.5 shrink-0 text-cream/35" strokeWidth={2.2} />
        </div>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-cream/10 bg-ink">
      <p className="sr-only">
        Rendang dimasak 12 jam dengan rempah Nusantara, disajikan di Kemang, Jakarta sejak 2016.
      </p>
      <div className="marquee-track flex w-max items-center py-5 sm:py-6" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink to-transparent sm:w-24"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink to-transparent sm:w-24"
        aria-hidden="true"
      />
    </div>
  )
}
