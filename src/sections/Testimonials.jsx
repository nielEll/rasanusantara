import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials } from '../data/testimonials'
import SectionHeading from '../components/SectionHeading'
import SpiceMark from '../components/SpiceMark'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const touchStart = useRef(null)
  const active = testimonials[index]

  const goTo = (nextIndex) => {
    setIndex((nextIndex + testimonials.length) % testimonials.length)
  }

  const next = () => goTo(index + 1)
  const previous = () => goTo(index - 1)

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    if (!touch) return
    const deltaX = touch.clientX - touchStart.current.x
    const deltaY = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY)) return
    if (deltaX < 0) next()
    else previous()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      previous()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    }
  }

  return (
    <section id="testimoni" className="section-pad relative overflow-hidden bg-cream">
      <div className="shell">
        <SectionHeading
          eyebrow="Suara Meja"
          title={
            <>
              Yang <em className="text-clay">tinggal</em> setelah piring kosong.
            </>
          }
          description="Tamu datang untuk rendang, lalu bercerita tentang hal lain. Ini sebagian yang mereka tinggalkan."
          aside={
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.11em] text-muted">
              Ulasan tamu
              <span className="ml-2 font-display text-[16px] normal-case italic tracking-normal text-cacao/80">
                2024 — 2026
              </span>
            </p>
          }
        />

        <div
          className="mt-12 grid gap-8 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:gap-10"
          data-reveal
        >
          <div className="lg:col-span-8">
            <div
              className="relative overflow-hidden rounded-[4px] border border-ink/10 bg-paper px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12"
              role="group"
              aria-live="polite"
              aria-roledescription="carousel"
              aria-label="Testimoni tamu Rasa Nusantara. Gunakan panah kiri dan kanan untuk berpindah."
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <span
                className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-sand/40"
                aria-hidden="true"
              />
              <div key={index} className="animate-panel-in relative">
                <div className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  <SpiceMark className="h-3.5 w-3.5 text-clay" strokeWidth={2.6} />
                  {active.dish}
                </div>

                <blockquote className="mt-6 max-w-[46rem]">
                  <p className="font-display text-[clamp(1.5rem,2.9vw,2.4rem)] leading-[1.26] tracking-[-0.02em] text-ink">
                    “{active.quote}”
                  </p>
                </blockquote>

                <div className="mt-8 flex items-center gap-3.5 border-t border-ink/10 pt-5 sm:mt-10">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-clay/25 bg-clay/[0.07] font-display text-[14px] italic text-clay">
                    {active.initials}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold text-ink">{active.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{active.role}</p>
                  </div>
                  <span className="ml-auto hidden text-[10px] font-semibold uppercase tracking-[0.13em] text-muted/75 sm:block">
                    Tamu Rasa Nusantara
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <p className="font-display text-[42px] leading-none tracking-[-0.03em] text-ink">
                  {String(index + 1).padStart(2, '0')}
                  <span className="ml-1.5 text-[16px] text-muted/60">
                    / {String(testimonials.length).padStart(2, '0')}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={previous}
                    className="icon-btn"
                    aria-label="Testimoni sebelumnya"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="icon-btn"
                    aria-label="Testimoni selanjutnya"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-2">
                {testimonials.map((testimonial, itemIndex) => {
                  const isActive = itemIndex === index
                  return (
                    <button
                      key={testimonial.name}
                      type="button"
                      onClick={() => goTo(itemIndex)}
                      aria-label={`Buka testimoni ${itemIndex + 1}: ${testimonial.name}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group flex w-full items-center gap-4 border-b border-ink/10 py-3.5 text-left transition-colors duration-300 ${
                        itemIndex === 0 ? 'border-t' : ''
                      }`}
                    >
                      <span
                        className={`w-6 shrink-0 text-[10px] font-semibold tabular-nums tracking-[0.08em] transition-colors ${
                          isActive ? 'text-clay' : 'text-muted/65'
                        }`}
                      >
                        0{itemIndex + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[13px] font-semibold leading-tight transition-colors ${
                            isActive
                              ? 'text-ink'
                              : 'text-cacao/60 group-hover:text-ink'
                          }`}
                        >
                          {testimonial.name}
                        </span>
                        <span
                          className={`mt-1 block text-[11px] leading-tight transition-colors ${
                            isActive ? 'text-muted' : 'text-muted/65'
                          }`}
                        >
                          {testimonial.role}
                        </span>
                      </span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full bg-clay transition-all duration-300 ${
                          isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="mt-8 text-[11.5px] leading-[1.7] text-muted/90">
              Cerita tamu, tanpa diedit. Ditulis setelah mereka selesai makan.
              <span className="mt-1.5 block italic">
                Geser kartu atau gunakan tombol panah untuk membaca cerita lain.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
