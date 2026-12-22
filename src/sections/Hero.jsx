import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { formatRupiah, menu } from '../data/menu'
import Button from '../components/Button'
import HeroVisual from '../components/HeroVisual'
import SpiceMark from '../components/SpiceMark'

function OrbitBadge() {
  return (
    <div className="relative h-[84px] w-[84px] rounded-full bg-paper/95 shadow-soft backdrop-blur sm:h-[100px] sm:w-[100px] lg:h-[106px] lg:w-[106px]">
      <svg viewBox="0 0 100 100" className="spin-slow h-full w-full overflow-visible">
        <defs>
          <path
            id="hero-badge-path"
            d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          className="fill-ink/70 font-sans text-[7.4px] font-semibold uppercase"
          letterSpacing="1.5"
        >
          <textPath href="#hero-badge-path" startOffset="3%">
            Rasa Nusantara · Dimasak 12 Jam · Sejak 2016 ·
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <SpiceMark className="h-6 w-6 text-clay" strokeWidth={2.7} />
      </span>
    </div>
  )
}

export default function Hero({ ready }) {
  const rootRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const signature = menu[0]

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-hero-fade], [data-hero-visual]', { clearProps: 'all' })
        gsap.set('[data-hero-line]', { yPercent: 0 })
        return
      }

      gsap.set('[data-hero-fade]', { y: 18, autoAlpha: 0 })
      gsap.set('[data-hero-line]', { yPercent: 112 })
      gsap.set('[data-hero-visual]', { autoAlpha: 0, scale: 0.94, y: 20 })

      if (!ready) return

      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })
      timeline
        .to('[data-hero-visual]', { autoAlpha: 1, scale: 1, y: 0, duration: 1.5, ease: 'expo.out' }, 0.1)
        .to('[data-hero-line]', { yPercent: 0, duration: 1.2, stagger: 0.085 }, 0.16)
        .to('[data-hero-fade]', { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.42)
    }, rootRef)

    return () => context.revert()
  }, [ready, reducedMotion])

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative overflow-hidden bg-cream pt-[var(--nav-height)]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-[30%] -top-[18%] h-[88vw] w-[88vw] max-h-[980px] max-w-[980px] rounded-full bg-[radial-gradient(circle,rgba(231,216,193,0.9)_0%,rgba(231,216,193,0.35)_45%,rgba(244,236,221,0)_70%)] sm:-right-[24%] lg:-right-[14%] lg:-top-[24%] lg:h-[64vw] lg:w-[64vw]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-ink/10" />
      </div>

      <div className="shell relative">
        <div className="grid items-center pb-6 pt-8 sm:pt-10 lg:min-h-[calc(100svh_-_var(--nav-height)_-_62px)] lg:grid-cols-12 lg:gap-x-4 lg:pb-12 lg:pt-6">
          <div className="relative z-30 lg:col-span-6">
            <div data-hero-fade className="flex items-center gap-3">
              <SpiceMark className="h-3.5 w-3.5 text-clay" strokeWidth={2.8} />
              <span className="field-note text-cacao/75">Dapur Nusantara · Kemang, Jakarta</span>
              <span className="hidden h-px w-7 bg-ink/20 sm:block" />
              <span className="hidden field-note text-muted sm:block">Sejak 2016</span>
            </div>

            <h1
              className="display-xl mt-6 sm:mt-8"
              aria-label="Rasa Tradisi, Sensasi Masa Kini."
            >
              <span className="-mb-[0.09em] block overflow-hidden pb-[0.09em]">
                <span data-hero-line className="block">
                  Rasa Tradisi,
                </span>
              </span>
              <span className="-mb-[0.09em] block overflow-hidden pb-[0.09em]">
                <span data-hero-line className="block italic text-clay">
                  Sensasi
                </span>
              </span>
              <span className="-mb-[0.09em] block overflow-hidden pb-[0.09em]">
                <span data-hero-line className="block">
                  Masa Kini<span className="text-ember">.</span>
                </span>
              </span>
            </h1>

            <p data-hero-fade className="body-lead mt-6 max-w-[31rem] sm:mt-7">
              Rempah pilihan dari tanah Nusantara, dimasak perlahan dengan cara lama dan
              disajikan dengan sentuhan baru. Satu suapan, seribu cerita.
            </p>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-9 sm:gap-x-7">
              <Button href="#menu" variant="primary">
                Jelajahi Menu
              </Button>
              <a
                href="#tentang"
                className="group inline-flex items-center gap-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
              >
                <span className="link-underline">Cerita Kami</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition-all duration-500 ease-silk group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </span>
              </a>
            </div>

            <div
              data-hero-fade
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-ink/10 pt-5 sm:mt-10"
            >
              <p className="flex items-baseline gap-2.5">
                <span className="font-display text-[23px] italic leading-none text-clay">
                  12 jam
                </span>
                <span className="field-note">Dimasak perlahan</span>
              </p>
              <span className="hidden h-4 w-px bg-ink/15 sm:block" aria-hidden="true" />
              <p className="field-note">17 rempah pilihan</p>
              <p className="ml-auto hidden field-note text-muted/90 xl:block">
                Halal · Tanpa pengawet
              </p>
            </div>
          </div>

          <div className="relative mt-6 sm:mt-8 lg:col-span-6 lg:mt-0">
            <div
              data-hero-visual
              className="relative mx-auto aspect-square w-full max-w-[540px] sm:max-w-[600px] lg:-mr-6 lg:max-w-[700px] xl:-mr-10"
            >
              <div
                className="absolute inset-[-2.5%] hidden rounded-full border border-dashed border-ink/[0.12] xl:block spin-slow-reverse"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[2%] rounded-full border border-ink/10"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle_at_32%_22%,#d27a4d_0%,#ba5834_36%,#98401f_78%,#84351a_100%)] shadow-[0_46px_90px_-52px_rgba(72,26,10,0.7),inset_0_1px_0_rgba(255,255,255,0.22)]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[10.5%] rounded-full border border-cream/20"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[12%] rounded-full border border-cream/[0.08]"
                aria-hidden="true"
              />

              <div className="absolute -inset-[1%]">
                <HeroVisual ready={ready} />
              </div>

              <div className="absolute left-0 top-0 z-20 sm:left-1 sm:top-1 lg:-left-2 lg:top-2">
                <OrbitBadge />
              </div>

              <a
                href="#menu"
                className="group relative z-20 mx-auto mt-3 flex w-full max-w-[340px] items-center gap-3.5 rounded-[4px] border border-ink/10 bg-paper/95 px-4 py-3.5 shadow-soft backdrop-blur transition-colors duration-500 hover:border-ink/25 lg:absolute lg:-bottom-1 lg:right-0 lg:mt-0 lg:w-[286px]"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-clay">
                    <SpiceMark className="h-3 w-3" strokeWidth={2.8} />
                    Hidangan andalan
                  </span>
                  <span className="mt-1 block font-display text-[19px] leading-[1.15] text-ink">
                    {signature.name}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium text-muted">
                    12 jam · {formatRupiah(signature.price)}
                  </span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-cream transition-all duration-500 ease-silk group-hover:bg-clay">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-ink/10 py-4">
          <p className="field-note hidden text-muted sm:block">
            Meja Anda menanti di Kemang
          </p>
          <a
            href="#filosofi"
            className="group ml-auto flex items-center gap-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <span>Gulir untuk menjelajah</span>
            <ArrowDown
              className="animate-cue h-3.5 w-3.5"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
