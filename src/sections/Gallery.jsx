import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { gallery } from '../data/gallery'
import { site } from '../data/site'
import ResponsiveImage from '../components/ResponsiveImage'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'

const aspect = {
  wide: 'aspect-[4/3]',
  tall: 'aspect-[3/4]',
  square: 'aspect-square',
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section id="galeri" className="section-pad relative overflow-hidden bg-[#EDE1CF]">
      <div className="shell">
        <SectionHeading
          eyebrow="Galeri"
          title={
            <>
              Sekilas dari dapur & <em className="text-clay">meja</em>.
            </>
          }
          description="Diambil di antara dua layanan, tanpa stylist dan tanpa setting. Apa yang kami lihat, itulah yang Anda lihat."
          aside={
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.11em] text-ink/70 transition-colors hover:text-ink"
            >
              <span className="link-underline">Lebih banyak di Instagram</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
          }
        />

        <div className="mt-12 columns-1 gap-3.5 sm:mt-14 sm:columns-2 sm:gap-4 lg:mt-16 lg:columns-3 lg:gap-5">
          {gallery.map((item, index) => (
            <div
              key={item.id}
              className="mb-3.5 break-inside-avoid sm:mb-4 lg:mb-5"
              data-reveal
              data-reveal-delay={String((index % 3) * 0.05)}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block w-full overflow-hidden rounded-[3px] bg-cacao text-left"
                aria-label={`Buka foto: ${item.title}`}
              >
                <div className={`${aspect[item.layout] ?? 'aspect-square'} w-full`}>
                  <ResponsiveImage
                    name={item.image}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.05]"
                  />
                </div>

                <span
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent opacity-90 transition-opacity duration-500 sm:opacity-75 sm:group-hover:opacity-95"
                  aria-hidden="true"
                />

                <span className="absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full border border-cream/35 bg-ink/25 text-cream backdrop-blur-sm transition-all duration-500 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </span>

                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block font-display text-[22px] leading-none tracking-[-0.015em] text-cream sm:text-[24px]">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-[36ch] text-[12px] leading-[1.6] text-cream/80 transition-all duration-500 sm:translate-y-1.5 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    {item.caption}
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.11em] text-muted">
            Dapur & ruang makan Rasa Nusantara · Kemang
          </p>
          <p className="text-[10.5px] font-medium uppercase tracking-[0.11em] text-muted/90">
            Ketuk foto untuk memperbesar
          </p>
        </div>
      </div>

      {activeIndex !== null ? (
        <Lightbox
          items={gallery}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      ) : null}
    </section>
  )
}
