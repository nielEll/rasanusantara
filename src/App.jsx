import { useCallback, useEffect, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import Hero from './sections/Hero'
import BrandIntro from './sections/BrandIntro'
import FeaturedMenu from './sections/FeaturedMenu'
import Showcase3D from './sections/Showcase3D'
import About from './sections/About'
import Gallery from './sections/Gallery'
import Testimonials from './sections/Testimonials'
import CtaSection from './sections/CtaSection'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useSiteAnimations } from './hooks/useSiteAnimations'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { scrollToSection, scrollToTop } from './lib/lenis'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const reducedMotion = useReducedMotion()

  useSmoothScroll(!reducedMotion)
  useSiteAnimations(introDone)

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  useEffect(() => {
    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = event.target.closest?.('a[href^="#"]')
      if (!anchor || anchor.hasAttribute('data-native-scroll')) return

      const href = anchor.getAttribute('href')
      if (!href || href === '#') return

      const target = document.getElementById(href.slice(1))
      if (!target) return

      event.preventDefault()
      if (href === '#home') scrollToTop()
      else scrollToSection(target)
      window.history.replaceState(null, '', href)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Deep links (e.g. /#menu) wait for the intro overlay so they land in the right place.
  useEffect(() => {
    if (!introDone) return undefined
    const hash = window.location.hash
    if (!hash || hash === '#home') return undefined
    const target = document.getElementById(hash.slice(1))
    if (!target) return undefined
    const frame = window.requestAnimationFrame(() => {
      scrollToSection(target, { immediate: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [introDone])

  return (
    <div className="grain relative min-h-screen overflow-x-clip bg-cream">
      <a
        href="#konten"
        data-native-scroll
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[11px] focus:font-bold focus:uppercase focus:tracking-[0.12em] focus:text-cream"
      >
        Langsung ke konten
      </a>

      <Loader onComplete={handleIntroComplete} />

      <div
        inert={!introDone || undefined}
        aria-hidden={!introDone || undefined}
        className="min-h-screen"
      >
        <Navbar />

        <main id="konten" tabIndex={-1} className="outline-none">
          <Hero ready={introDone} />
          <BrandIntro />
          <FeaturedMenu />
          <Showcase3D />
          <About />
          <Gallery />
          <Testimonials />
          <CtaSection />
        </main>

        <Marquee />
        <Footer />
      </div>
    </div>
  )
}
