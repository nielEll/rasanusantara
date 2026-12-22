import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { formatRupiah } from '../data/menu'
import { waLink } from '../data/site'
import { useDialog } from '../hooks/useDialog'
import Button from './Button'
import ResponsiveImage from './ResponsiveImage'
import SpiceMark from './SpiceMark'
import WhatsAppIcon from './WhatsAppIcon'

export default function DishModal({ dish, onClose }) {
  const panelRef = useRef(null)
  useDialog(onClose, panelRef)

  const orderLink = waLink(
    `Halo Rasa Nusantara, saya ingin memesan ${dish.name} (${formatRupiah(dish.price)}). Apakah tersedia hari ini?`,
  )

  return createPortal(
    <div
      className="animate-overlay-in fixed inset-0 z-[210] flex items-end justify-center bg-ink/70 backdrop-blur-[3px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-modal-title"
        tabIndex={-1}
        className="animate-modal-in relative grid max-h-[92svh] w-full max-w-[1040px] grid-rows-[auto_1fr] overflow-y-auto rounded-t-[22px] bg-paper shadow-lift md:max-h-[88svh] md:grid-cols-[0.92fr_1.08fr] md:grid-rows-1 md:overflow-hidden md:rounded-none"
      >
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          aria-label="Tutup detail menu"
          className="absolute right-3.5 top-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper/95 text-ink shadow-soft backdrop-blur transition-colors duration-300 hover:bg-ink hover:text-cream sm:right-4 sm:top-4"
        >
          <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </button>

        <div className="relative h-[250px] overflow-hidden bg-sand sm:h-[310px] md:h-full md:max-h-none">
          <ResponsiveImage
            name={dish.image}
            alt={dish.alt}
            imagePosition={dish.imagePosition}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            className="h-full w-full object-cover"
          />
          <span
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 to-transparent"
            aria-hidden="true"
          />
          {dish.badge ? (
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-paper/95 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.11em] text-ink shadow-soft backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" />
              {dish.badge}
            </span>
          ) : null}
          <span className="absolute bottom-4 left-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-cream/90">
            Rasa Nusantara · Jakarta
          </span>
        </div>

        <div className="flex flex-col p-6 sm:p-9 md:overflow-y-auto lg:p-11">
          <p className="eyebrow text-muted">
            <SpiceMark className="h-3.5 w-3.5 text-clay" strokeWidth={2.8} />
            <span>{dish.category}</span>
          </p>

          <h2
            id="dish-modal-title"
            className="mt-4 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] tracking-[-0.025em]"
          >
            {dish.name}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2.5">
            <span className="font-display text-[24px] leading-none text-ink">
              {formatRupiah(dish.price)}
            </span>
            {dish.spice ? (
              <span className="rounded-full border border-clay/25 bg-clay/[0.06] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-clay">
                {dish.spice}
              </span>
            ) : null}
          </div>

          <p className="mt-5 text-[14.5px] leading-[1.8] text-cacao/80">{dish.longDescription}</p>

          <div className="mt-7">
            <p className="field-note text-muted">Yang ada di piring</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {dish.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[11px] font-medium text-cacao/85"
                >
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 border-l-2 border-ember/70 pl-4">
            <p className="font-display text-[16px] italic leading-[1.55] text-cacao/90">
              “{dish.note}”
            </p>
          </div>

          <div className="mt-auto flex flex-col gap-2.5 pt-8 sm:flex-row sm:items-center sm:gap-3">
            <Button
              href={orderLink}
              target="_blank"
              rel="noreferrer"
              icon={WhatsAppIcon}
              className="w-full sm:w-auto"
            >
              Pesan Hidangan
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[11px] font-bold uppercase tracking-[0.11em] text-ink/65 transition-colors hover:text-ink"
            >
              Kembali ke menu
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
