import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { navLinks, waLink } from '../data/site'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import WhatsAppIcon from './WhatsAppIcon'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(`#${visible[0].target.id}`)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.05, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-ink/10 bg-cream/90 shadow-[0_14px_36px_-32px_rgba(36,21,14,0.55)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell grid h-[var(--nav-height)] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <Logo className="justify-self-start" />

          <nav
            className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1"
            aria-label="Navigasi utama"
          >
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3 py-2.5 text-[12px] font-semibold transition-colors duration-300 xl:px-4 ${
                    isActive ? 'text-ink' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-clay transition-all duration-300 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center justify-self-end gap-2.5">
            <a
              href={waLink('Halo Rasa Nusantara, saya ingin memesan meja.')}
              target="_blank"
              rel="noreferrer"
              className="group hidden h-11 items-center gap-2 rounded-full bg-ink px-5 text-[10.5px] font-bold uppercase tracking-[0.11em] text-cream transition-all duration-500 ease-silk hover:bg-clay sm:inline-flex"
            >
              Pesan Sekarang
              <WhatsAppIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-cream lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? <MobileMenu onClose={() => setMenuOpen(false)} active={active} /> : null}
    </>
  )
}
