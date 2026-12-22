import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { formatRupiah, menu } from '../data/menu'
import { waLink } from '../data/site'
import SectionHeading from '../components/SectionHeading'
import ResponsiveImage from '../components/ResponsiveImage'
import DishModal from '../components/DishModal'

export default function FeaturedMenu() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="menu" className="section-pad relative overflow-hidden bg-paper">
      <div className="shell">
        <SectionHeading
          eyebrow="Menu Unggulan"
          title={
            <>
              Empat hidangan, satu cerita yang <em className="text-clay">panjang</em>.
            </>
          }
          description="Kami tidak punya menu yang tak berujung. Hanya hidangan yang benar-benar kami kenal, dimasak dengan waktu yang pantas."
        />

        <div className="mt-14 grid gap-x-5 gap-y-14 sm:mt-16 sm:grid-cols-2 sm:gap-x-6 lg:mt-20 lg:gap-x-7 xl:grid-cols-4">
          {menu.map((dish, index) => (
            <article
              key={dish.id}
              className="group flex flex-col"
              data-reveal
              data-reveal-delay={String((index % 4) * 0.05)}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
                <ResponsiveImage
                  name={dish.image}
                  alt={dish.alt}
                  imagePosition={dish.imagePosition}
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 44vw, 88vw"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-silk group-hover:scale-[1.05]"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-90"
                  aria-hidden="true"
                />
                {dish.badge ? (
                  <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-paper/95 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink shadow-soft backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {dish.badge}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-muted">
                    <span className="tabular-nums text-clay">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-3 w-px bg-ink/15" aria-hidden="true" />
                    <span>{dish.category}</span>
                  </p>
                  <p className="shrink-0 text-[12.5px] font-semibold tracking-[0.01em] text-ink">
                    {formatRupiah(dish.price)}
                  </p>
                </div>

                <h3 className="mt-3 font-display text-[clamp(1.55rem,2.1vw,2rem)] leading-[1.05] tracking-[-0.02em] text-ink">
                  {dish.name}
                </h3>

                <p className="mb-5 mt-3 text-[13.5px] leading-[1.7] text-cacao/75">
                  {dish.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelected(dish)}
                  className="group/button mt-auto flex w-full items-center justify-between border-t border-ink/10 pt-4 text-left focus-visible:outline-offset-4"
                  aria-label={`Lihat detail ${dish.name}`}
                >
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-ink/80 transition-colors duration-300 group-hover/button:text-clay">
                    Lihat Detail
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 ease-silk group-hover/button:border-ink group-hover/button:bg-ink group-hover/button:text-cream">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted">
            Harga sudah termasuk pajak · Porsi untuk satu orang
          </p>
          <a
            href={waLink('Halo Rasa Nusantara, saya ingin bertanya tentang menu hari ini.')}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start text-[10.5px] font-bold uppercase tracking-[0.11em] text-ink transition-colors hover:text-clay sm:self-auto"
          >
            <span className="link-underline">Tanya menu hari ini</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {selected ? <DishModal dish={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  )
}
