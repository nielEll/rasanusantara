import { useEffect } from 'react'
import { getLenis } from '../lib/lenis'

let activeLocks = 0
let previousOverflow = ''
let previousPadding = ''

export function isScrollLocked() {
  return activeLocks > 0
}

export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined

    const lenis = getLenis()
    if (activeLocks === 0) {
      previousOverflow = document.body.style.overflow
      previousPadding = document.body.style.paddingRight
      const scrollbar = window.innerWidth - document.documentElement.clientWidth
      document.body.style.overflow = 'hidden'
      if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
      lenis?.stop()
    }

    activeLocks += 1

    return () => {
      activeLocks = Math.max(0, activeLocks - 1)
      if (activeLocks === 0) {
        document.body.style.overflow = previousOverflow
        document.body.style.paddingRight = previousPadding
        getLenis()?.start()
      }
    }
  }, [locked])
}
