let lenisInstance = null

// Section tops sit 28px below the viewport top; the fixed navbar covers the rest
// of the section's own top padding so headings never sit flush against it.
const SECTION_OFFSET = -28

export function setLenisInstance(instance) {
  lenisInstance = instance
}

export function getLenis() {
  return lenisInstance
}

export function scrollToSection(
  target,
  { offset = SECTION_OFFSET, duration = 1.1, immediate = false } = {},
) {
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return

  const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY + offset)

  if (lenisInstance) {
    lenisInstance.scrollTo(top, { duration, immediate, force: true })
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top, behavior: reduced || immediate ? 'auto' : 'smooth' })
}

export function scrollToTop({ immediate = false } = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: immediate ? 0 : 1.2, immediate, force: true })
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced || immediate ? 'auto' : 'smooth' })
}
