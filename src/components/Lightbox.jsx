import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useDialog } from '../hooks/useDialog'
import ResponsiveImage from './ResponsiveImage'
import SpiceMark from './SpiceMark'

export default function Lightbox({ items, index, onClose, onChange }) {
  const panelRef = useRef(null)
  const touchStart = useRef(null)
  useDialog(onClose, panelRef)
  const item = items[index]

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onChange((index + 1) % items.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onChange((index - 1 + items.length) % items.length)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [index, items.length, onChange])

  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return
    const endX = event.changedTouches[0]?.clientX ?? touchStart.current
    const delta = endX - touchStart.current
    touchStart.current = null
    if (Math.abs(delta) < 52) return
    if (delta < 0) onChange((index + 1) % items.length)
    else onChange((index - 1 + items.length) % items.length)
  }

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri foto ${index + 1} dari ${items.length}: ${item.title}`}
      tabIndex={-1}
      className="fixed inset-0 z-[220] flex flex-col bg-[#1b0f09] text-cream animate-overlay-in"
    >
      <div className="shell flex h-[72px] shrink-0 items-center justify-between border-b border-cream/10">
        <div className="flex items-center gap-3">
          <SpiceMark className="h-4 w-4 text-ember" strokeWidth={2.4} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-cream/65">
            Galeri · {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          aria-label="Tutup galeri"
          className="icon-btn-light"
        >
          <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-20 sm:py-8"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          onClick={() => onChange((index - 1 + items.length) % items.length)}
          aria-label="Foto sebelumnya"
          className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/55 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink sm:left-6 sm:h-12 sm:w-12"
        >
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <figure className="flex h-full w-full max-w-5xl flex-col items-center justify-center">
          <div className="flex min-h-0 w-full flex-1 items-center justify-center">
            <ResponsiveImage
              key={item.id}
              name={item.image}
              alt={item.alt}
              priority
              sizes="(min-width: 1024px) 70vw, 92vw"
              className="animate-panel-in max-h-[58svh] w-auto max-w-full rounded-[3px] object-contain shadow-lift sm:max-h-[62svh]"
            />
          </div>
          <figcaption className="mt-4 flex w-full flex-col gap-1 text-center sm:mt-6">
            <p className="font-display text-[21px] text-cream sm:text-[25px]">{item.title}</p>
            <p className="mx-auto max-w-[52ch] text-[12.5px] leading-[1.6] text-cream/65">
              {item.caption}
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChange((index + 1) % items.length)}
          aria-label="Foto selanjutnya"
          className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/55 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink sm:right-6 sm:h-12 sm:w-12"
        >
          <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <div className="shell flex shrink-0 items-center justify-between gap-4 border-t border-cream/10 py-4 text-[10px] font-semibold uppercase tracking-[0.13em] text-cream/55">
        <span className="hidden sm:inline">Gunakan tombol ← → untuk berpindah</span>
        <span className="sm:hidden">Geser foto untuk berpindah</span>
        <span className="hidden sm:inline">Rasa Nusantara — Galeri</span>
      </div>
    </div>,
    document.body,
  )
}
