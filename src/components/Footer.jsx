import { ArrowUp, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { navLinks, site, waLink } from '../data/site'
import { scrollToTop } from '../lib/lenis'
import Logo from './Logo'
import SpiceMark from './SpiceMark'
import InstagramIcon from './InstagramIcon'
import WhatsAppIcon from './WhatsAppIcon'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="shell border-b border-cream/10 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[14px] leading-[1.8] text-cream/70">
              Masakan Indonesia yang dimasak perlahan dengan rempah pilihan. Dari dapur
              kecil di Kemang, untuk meja-meja yang penuh cerita.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Rasa Nusantara"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream/85 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <InstagramIcon className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Rasa Nusantara"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream/85 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <WhatsAppIcon className="h-[17px] w-[17px]" />
              </a>
              <span className="ml-1.5 text-[10.5px] uppercase tracking-[0.12em] text-cream/55">
                {site.instagramHandle}
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="field-note text-cream/50">Jelajahi</p>
            <nav aria-label="Navigasi footer" className="mt-5">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-3 lg:grid-cols-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="link-underline inline-flex py-0.5 text-[13px] text-cream/75 transition-colors duration-300 hover:text-cream"
                    >
                      {link.label === '3D' ? 'Pengalaman 3D' : link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-4">
            <p className="field-note text-cream/50">Temukan kami</p>
            <ul className="mt-5 space-y-4 text-[13px] leading-[1.6] text-cream/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={1.5} aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-cream">
                  <Phone className="h-4 w-4 shrink-0 text-ember" strokeWidth={1.5} aria-hidden="true" />
                  <span>{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-cream">
                  <Mail className="h-4 w-4 shrink-0 text-ember" strokeWidth={1.5} aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {site.hours}
                  <span className="block text-cream/55">{site.closed}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="shell overflow-hidden pt-9 sm:pt-10">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center font-display text-[clamp(2.1rem,10.6vw,9.6rem)] leading-[0.82] tracking-[-0.03em] text-cream/[0.07]"
        >
          RASA NUSANTARA
        </p>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-cream/10 py-5 text-[10.5px] uppercase tracking-[0.1em] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {currentYear} Rasa Nusantara. Semua hak dilindungi.</p>
        <div className="flex items-center justify-between gap-5 sm:justify-end">
          <span className="hidden items-center gap-2 sm:flex">
            <SpiceMark className="h-3 w-3 text-ember" strokeWidth={2.6} />
            Jakarta, Indonesia
          </span>
          <button
            type="button"
            onClick={() => scrollToTop()}
            className="group inline-flex min-h-[44px] items-center gap-2 text-cream/70 transition-colors hover:text-cream"
          >
            Kembali ke atas
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
