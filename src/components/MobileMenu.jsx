import { useCallback, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Clock3, Mail, MapPin, Phone, X } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { scrollToSection, scrollToTop } from '../lib/lenis'
import { navLinks, site, waLink } from '../data/site'
import { useDialog } from '../hooks/useDialog'
import { useReducedMotion } from '../hooks/useReducedMotion'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import InstagramIcon from './InstagramIcon'

export default function MobileMenu({ onClose, active }) {
  const panelRef = useRef(null)
  const closingRef = useRef(false)
  const reducedMotion = useReducedMotion()

  const closeWithMotion = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true

    if (reducedMotion || !panelRef.current) {
      onClose()
      return
    }

    gsap.to(panelRef.current, {
      yPercent: 100,
      duration: 0.48,
      ease: 'power4.inOut',
      onComplete: onClose,
    })
  }, [onClose, reducedMotion])

  useDialog(closeWithMotion, panelRef)

  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.68, ease: 'expo.out' },
      )
      gsap.fromTo(
        '[data-menu-item]',
        { y: 22, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.045,
          delay: 0.14,
          ease: 'power3.out',
        },
      )
      gsap.fromTo(
        '[data-menu-footer]',
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.5, delay: 0.36 },
      )
    }, panelRef)

    return () => context.revert()
  }, [reducedMotion])

  const navigate = (event, href) => {
    event.preventDefault()
    onClose()
    window.setTimeout(() => {
      if (href === '#home') scrollToTop()
      else scrollToSection(href)
      window.history.replaceState(null, '', href)
    }, 70)
  }

  return createPortal(
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigasi utama"
      className="fixed inset-0 z-[200] flex flex-col overflow-y-auto bg-ink text-cream will-change-transform"
    >
      <div className="shell flex h-[var(--nav-height)] shrink-0 items-center justify-between border-b border-cream/10">
        <Logo tone="light" onClick={(event) => navigate(event, '#home')} />
        <button
          type="button"
          onClick={closeWithMotion}
          data-autofocus
          className="icon-btn-light"
          aria-label="Tutup menu"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <nav className="shell flex flex-1 flex-col justify-center py-6" aria-label="Navigasi mobile">
        <ul>
          {navLinks.map((link, index) => (
            <li key={link.href} data-menu-item className="border-b border-cream/10">
              <a
                href={link.href}
                onClick={(event) => navigate(event, link.href)}
                className="group flex items-center gap-4 py-3.5"
                aria-current={active === link.href ? 'page' : undefined}
              >
                <span className="w-6 shrink-0 text-[10px] font-semibold tracking-[0.12em] text-cream/45">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`font-display text-[clamp(2rem,8.4vw,3.25rem)] leading-none transition-colors duration-300 ${
                    active === link.href ? 'text-ember' : 'text-cream group-hover:text-ember'
                  }`}
                >
                  {link.label === '3D' ? 'Pengalaman 3D' : link.label}
                </span>
                <ArrowUpRight
                  className="ml-auto h-5 w-5 self-center text-cream/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember sm:opacity-0 sm:group-hover:opacity-100"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={waLink('Halo Rasa Nusantara, saya ingin memesan meja.')}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
          data-menu-item
          className="mt-6 inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-cream px-6 text-[11px] font-bold uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:bg-ember"
        >
          Pesan Sekarang
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </nav>

      <div
        data-menu-footer
        className="shell grid shrink-0 gap-3 border-t border-cream/10 pb-7 pt-5 text-[11.5px] leading-[1.6] text-cream/70 sm:grid-cols-2 sm:gap-6 sm:pb-9"
      >
        <div className="space-y-2">
          <p className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" strokeWidth={1.6} aria-hidden="true" />
            <span>{site.address}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Clock3 className="h-3.5 w-3.5 shrink-0 text-ember" strokeWidth={1.6} aria-hidden="true" />
            <span>
              {site.hours} · {site.closed}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:flex-col sm:items-end sm:gap-2">
          <a href={site.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-cream">
            <Phone className="h-3.5 w-3.5 text-ember" strokeWidth={1.6} aria-hidden="true" />
            <span>{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition-colors hover:text-cream">
            <Mail className="h-3.5 w-3.5 text-ember" strokeWidth={1.6} aria-hidden="true" />
            <span>{site.email}</span>
          </a>
          <div className="flex items-center gap-4 sm:pt-0.5">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-cream"
            >
              <InstagramIcon className="h-3.5 w-3.5" strokeWidth={1.6} />
              Instagram
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-cream"
            >
              <WhatsAppIcon className="h-3 w-3" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
