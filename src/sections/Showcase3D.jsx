import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react'
import { formatRupiah, menu, showcaseDishes } from '../data/menu'
import { waLink } from '../data/site'
import { gsap } from '../lib/gsap'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import SectionHeading from '../components/SectionHeading'
import SpiceMark from '../components/SpiceMark'
import Button from '../components/Button'
import DishModal from '../components/DishModal'
import ResponsiveImage from '../components/ResponsiveImage'
import WhatsAppIcon from '../components/WhatsAppIcon'
import WebGLGuard from '../three/WebGLGuard'
import { ShowcaseFallback } from '../three/SceneFallback'

const ShowcaseScene = lazy(() => import('../three/ShowcaseScene'))

const dishMeta = {
  rendang: {
    menuItem: menu[0],
    image: 'menu-rendang',
    alt: 'Rendang Nusantara dengan kuah pekat dan rempah utuh',
  },
  sate: {
    menuItem: menu[2],
    image: 'menu-sate',
    alt: 'Sate ayam rempah yang dibakar di atas arang',
  },
  coffee: {
    menuItem: menu[3],
    image: 'menu-kopi',
    alt: 'Es kopi gula aren dalam gelas kaca',
  },
}

function StageSkeleton({ image, alt }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#160d08]" aria-hidden="true">
      <ResponsiveImage
        name={image}
        alt={alt}
        sizes="(min-width: 1024px) 54vw, 92vw"
        className="h-full w-full scale-105 object-cover opacity-30 blur-[1px]"
      />
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-[#160d08] via-[#160d08]/55 to-[#160d08]/75">
        <div className="flex flex-col items-center gap-3.5">
          <SpiceMark className="spin-slow h-8 w-8 text-ember" strokeWidth={2.2} />
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/70">
            Menyiapkan panggung 3D
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Showcase3D() {
  const [activeDish, setActiveDish] = useState('rendang')
  const [autoRotate, setAutoRotate] = useState(true)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [selectedDish, setSelectedDish] = useState(null)
  const [mounted, setMounted] = useState(false)
  const [stageRef, inView] = useInView({ threshold: 0, rootMargin: '420px' })
  const panelRef = useRef(null)
  const tabRefs = useRef([])
  const panelAnimated = useRef(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (inView) setMounted(true)
  }, [inView])

  // Warm the lazy chunk during idle time so the stage is ready before it scrolls in.
  useEffect(() => {
    if (mounted) return undefined
    const prefetch = () => {
      import('../three/ShowcaseScene')
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetch, { timeout: 2200 })
      return () => window.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(prefetch, 1400)
    return () => window.clearTimeout(timer)
  }, [mounted])

  useLayoutEffect(() => {
    if (!panelAnimated.current) {
      panelAnimated.current = true
      return undefined
    }
    if (reducedMotion || !panelRef.current) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-dish-reveal]',
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.055, ease: 'power3.out' },
      )
    }, panelRef)
    return () => context.revert()
  }, [activeDish, reducedMotion])

  const activeInfo = showcaseDishes.find((dish) => dish.key === activeDish) ?? showcaseDishes[0]
  const meta = dishMeta[activeDish]

  const selectTab = (key) => {
    setActiveDish(key)
  }

  const handleTabKeyDown = (event, index) => {
    const last = showcaseDishes.length - 1
    let next = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    const nextDish = showcaseDishes[next]
    selectTab(nextDish.key)
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-[#1b100a] py-24 text-cream lg:py-28 xl:py-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[-10%] top-[24%] h-[70vw] max-h-[860px] w-[70vw] max-w-[860px] rounded-full bg-[radial-gradient(circle,rgba(190,92,48,0.2)_0%,rgba(27,16,10,0)_62%)] lg:left-[-6%]" />
        <div className="absolute right-[-18%] top-[-20%] h-[48vw] max-h-[620px] w-[48vw] max-w-[620px] rounded-full border border-cream/[0.05]" />
      </div>

      <div className="shell relative">
        <SectionHeading
          tone="light"
          eyebrow="Pengalaman 3D"
          title={
            <>
              Sentuh, <em className="text-ember">putar</em>, lalu nikmati.
            </>
          }
          titleClassName="max-w-[18ch]"
          description="Bukan sekadar foto. Putar setiap hidangan untuk melihat lapisan bumbu, tekstur, dan cara kami menatanya di piring."
        />

        <div className="mt-12 grid gap-9 sm:mt-14 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              className="relative aspect-square w-full overflow-hidden rounded-[4px] border border-cream/10 bg-[#160d08]"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(196,97,52,0.18)_0%,rgba(22,13,8,0)_58%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[8%] rounded-full border border-cream/[0.06]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[18%] rounded-full border border-cream/[0.04]"
                aria-hidden="true"
              />

              <span className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-cream/65 sm:left-5 sm:top-5">
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-ember" />
                Hidangan 3D
              </span>

              <button
                type="button"
                onClick={() => setAutoRotate((value) => !value)}
                aria-pressed={autoRotate}
                className="absolute right-3.5 top-3 z-10 inline-flex h-11 items-center gap-2 rounded-full border border-cream/15 bg-[#1b100a]/70 px-4 text-[10px] font-semibold uppercase tracking-[0.11em] text-cream/75 backdrop-blur transition-colors duration-300 hover:border-cream/40 hover:text-cream sm:right-5 sm:top-4"
              >
                {autoRotate ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                )}
                {autoRotate ? 'Jeda putar' : 'Putar'}
              </button>

              <div className="absolute inset-[1.5%] sm:inset-[3%]">
                {mounted ? (
                  <WebGLGuard
                    fallback={<ShowcaseFallback image={meta.image} alt={meta.alt} />}
                  >
                    <Suspense fallback={<StageSkeleton image={meta.image} alt={meta.alt} />}>
                      <ShowcaseScene
                        activeDish={activeDish}
                        autoRotate={autoRotate}
                        paused={!inView}
                        onInteract={() => setHasInteracted(true)}
                      />
                    </Suspense>
                  </WebGLGuard>
                ) : (
                  <StageSkeleton image={meta.image} alt={meta.alt} />
                )}
              </div>

              <span className="pointer-events-none absolute bottom-4 left-1/2 z-10 inline-flex h-9 -translate-x-1/2 items-center whitespace-nowrap rounded-full border border-cream/15 bg-[#1b100a]/75 px-4 text-[10px] font-semibold uppercase tracking-[0.11em] text-cream/70 backdrop-blur">
                <RotateCcw className="mr-2 h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                {hasInteracted ? 'Geser lagi untuk memutar' : 'Geser untuk memutar'}
              </span>

              <span className="pointer-events-none absolute bottom-4 right-4 z-10 hidden font-display text-[13px] italic text-cream/35 sm:block sm:right-5">
                Rasa / 3D
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5" data-reveal>
            <div
              className="flex gap-1 border-b border-cream/15"
              role="tablist"
              aria-label="Pilih hidangan tiga dimensi"
            >
              {showcaseDishes.map((dish, index) => {
                const active = dish.key === activeDish
                return (
                  <button
                    key={dish.key}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    id={`showcase-tab-${dish.key}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="showcase-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(dish.key)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`relative -mb-px flex-1 border-b-2 px-1 pb-3.5 pt-1 text-left transition-colors duration-300 sm:px-2 ${
                      active
                        ? 'border-ember text-cream'
                        : 'border-transparent text-cream/45 hover:text-cream/80'
                    }`}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] opacity-70">
                      0{index + 1}
                    </span>
                    <span className="mt-1.5 block font-display text-[18px] leading-none tracking-normal sm:text-[21px]">
                      {dish.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              ref={panelRef}
              id="showcase-panel"
              role="tabpanel"
              aria-labelledby={`showcase-tab-${activeDish}`}
              className="pt-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2" data-dish-reveal>
                <h3 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.025em] text-cream">
                  {activeInfo.name}
                </h3>
                <p className="whitespace-nowrap pt-2 text-[12.5px] font-semibold text-ember">
                  {formatRupiah(activeInfo.price)}
                </p>
              </div>

              <p
                className="mt-4 max-w-[40ch] text-[14.5px] leading-[1.75] text-cream/70"
                data-dish-reveal
              >
                {activeInfo.description}
              </p>
              <p
                className="mt-2.5 max-w-[40ch] font-display text-[15px] italic leading-[1.55] text-cream/50"
                data-dish-reveal
              >
                {activeInfo.detail}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2" data-dish-reveal>
                {activeInfo.ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full border border-cream/15 px-3.5 py-1.5 text-[11px] font-medium text-cream/65"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>

              <div
                className="mt-6 rounded-[3px] border border-cream/10 bg-cream/[0.04] p-4 sm:p-5"
                data-dish-reveal
                aria-live="polite"
              >
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream/55">
                  <SpiceMark className="h-3 w-3 text-ember" strokeWidth={2.6} />
                  Catatan dapur
                </p>
                <p
                  key={hasInteracted ? activeDish : 'hint'}
                  className="animate-panel-in mt-2.5 font-display text-[16px] italic leading-[1.55] text-cream/85"
                >
                  {hasInteracted
                    ? activeInfo.fact
                    : 'Geser hidangannya untuk membuka catatan kecil dari dapur kami.'}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2" data-dish-reveal>
                <Button
                  href={waLink(
                    `Halo Rasa Nusantara, saya ingin memesan ${activeInfo.name} (${formatRupiah(activeInfo.price)}).`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  variant="light"
                  icon={WhatsAppIcon}
                >
                  Pesan Hidangan
                </Button>
                <button
                  type="button"
                  onClick={() => setSelectedDish(meta.menuItem)}
                  className="group inline-flex h-12 items-center gap-2 px-4 text-[10.5px] font-bold uppercase tracking-[0.12em] text-cream/70 transition-colors duration-300 hover:text-cream"
                >
                  <span className="link-underline">Lihat Detail</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedDish ? (
        <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
      ) : null}
    </section>
  )
}
