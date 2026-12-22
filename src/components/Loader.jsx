import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollLock } from '../hooks/useScrollLock'
import SpiceMark from './SpiceMark'

export default function Loader({ onComplete }) {
  const rootRef = useRef(null)
  const barRef = useRef(null)
  const counterRef = useRef(null)
  const markRef = useRef(null)
  const wordRef = useRef(null)
  const [done, setDone] = useState(false)
  const reducedMotion = useReducedMotion()

  useScrollLock(!done)

  useEffect(() => {
    let seen = false
    try {
      seen = window.sessionStorage.getItem('rasa-visited') === '1'
    } catch {
      seen = false
    }

    const finish = () => {
      try {
        window.sessionStorage.setItem('rasa-visited', '1')
      } catch {
        /* storage can be unavailable in private contexts */
      }
      setDone(true)
      onComplete?.()
    }

    if (reducedMotion || seen) {
      const timer = window.setTimeout(finish, reducedMotion ? 80 : 240)
      return () => window.clearTimeout(timer)
    }

    const counter = { value: 0 }
    const timeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: finish,
    })

    timeline
      .fromTo(
        markRef.current,
        { scale: 0.6, rotate: -40, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.65, ease: 'power4.out' },
      )
      .fromTo(
        wordRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 },
        '-=0.35',
      )
      .to(
        barRef.current,
        { scaleX: 1, duration: 0.95, ease: 'power2.inOut' },
        0.1,
      )
      .to(
        counter,
        {
          value: 100,
          duration: 0.95,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0')
            }
          },
        },
        0.1,
      )
      .to(
        rootRef.current,
        {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
        },
        '+=0.05',
      )

    return () => {
      timeline.kill()
    }
  }, [onComplete, reducedMotion])

  if (done) return null

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[300] flex flex-col justify-between bg-cream text-ink will-change-transform"
    >
      <div className="shell flex items-center justify-between pt-6 sm:pt-8">
        <span className="field-note text-muted">Jakarta — Indonesia</span>
        <span className="field-note text-muted">Est. 2016</span>
      </div>

      <div className="flex flex-col items-center px-6 text-center">
        <SpiceMark ref={markRef} className="h-12 w-12 text-clay sm:h-14 sm:w-14" strokeWidth={2.4} />
        <p
          ref={wordRef}
          className="mt-7 font-display text-[clamp(2.4rem,6vw,4.4rem)] leading-none tracking-[-0.02em]"
        >
          Rasa Nusantara
        </p>
        <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.32em] text-muted">
          Rempah · Api · Kesabaran
        </p>
      </div>

      <div className="shell pb-8 sm:pb-10">
        <div className="flex items-center gap-5">
          <div className="h-px flex-1 overflow-hidden bg-ink/15">
            <div ref={barRef} className="h-px origin-left scale-x-0 bg-clay" />
          </div>
          <span ref={counterRef} className="w-10 text-right text-[10px] font-semibold tracking-[0.12em] tabular-nums text-muted">
            000
          </span>
        </div>
      </div>
    </div>
  )
}
