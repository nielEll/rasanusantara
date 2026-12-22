import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

/**
 * Global, opt-in page animations. Mark elements with `data-reveal`
 * (optionally `data-reveal-delay`) and image wrappers with `data-parallax`.
 */
export function useSiteAnimations(ready) {
  useEffect(() => {
    if (!ready) return undefined

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          const delay = Math.min(Number(element.dataset.revealDelay || 0), 0.24)
          gsap.fromTo(
            element,
            { y: 26, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.95,
              delay,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true,
              },
            },
          )
        })
      })

      return () => context.revert()
    })

    // Parallax is desktop-only: tiny mobile viewports gain little and repaint more.
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      const context = gsap.context(() => {
        gsap.utils.toArray('[data-parallax]').forEach((wrapper) => {
          const image = wrapper.querySelector('img')
          if (!image) return
          gsap.fromTo(
            image,
            { yPercent: -5.5, scale: 1.12 },
            {
              yPercent: 5.5,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            },
          )
        })
      })

      return () => context.revert()
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-reveal]', { clearProps: 'all' })
    })

    const refresh = () => ScrollTrigger.refresh()
    const frame = window.requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)
    const timer = window.setTimeout(refresh, 900)
    document.fonts?.ready.then(refresh).catch(() => {})

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [ready])
}
