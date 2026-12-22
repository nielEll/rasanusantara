import { Phone } from 'lucide-react'
import { site, waLink } from '../data/site'
import ResponsiveImage from '../components/ResponsiveImage'
import Button from '../components/Button'
import SpiceMark from '../components/SpiceMark'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function CtaSection() {
  return (
    <section id="kontak" className="relative overflow-hidden bg-clay text-cream">
      <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
        <ResponsiveImage
          name="cta-table"
          alt="Meja makan kayu dengan hidangan Indonesia dalam cahaya hangat"
          sizes="48vw"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-clay/55 via-ink/30 to-ink/40" />
        <div className="absolute inset-5 border border-cream/20" />
        <div className="absolute bottom-8 left-8 right-8">
          <p className="max-w-[24ch] font-display text-[24px] italic leading-[1.3] text-cream">
            “Meja yang baik selalu punya kursi untuk cerita baru.”
          </p>
          <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream/70">
            Ruang makan kami · Kemang, Jakarta Selatan
          </p>
        </div>
        <span className="absolute right-7 top-9 [writing-mode:vertical-rl] text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/65">
          Reservasi · 24 kursi
        </span>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 select-none text-cream/[0.06]"
      >
        <SpiceMark className="h-[380px] w-[380px]" strokeWidth={1.2} />
      </span>

      <div className="shell relative">
        <div className="max-w-[600px] py-24 sm:py-28 lg:max-w-[46%] lg:py-28 xl:py-32">
          <p className="eyebrow text-cream/75">
            <SpiceMark className="h-3.5 w-3.5 text-[#f1c6a6]" strokeWidth={2.8} />
            <span>Reservasi & Pesan</span>
            <span className="eyebrow-line" />
          </p>

          <h2
            className="display-lg mt-6 text-cream"
            aria-label="Setiap Gigitan Punya Cerita."
          >
            Setiap Gigitan
            <br />
            <em className="text-[#f1c6a6]">Punya Cerita.</em>
          </h2>

          <p className="mt-6 max-w-[440px] text-[15px] leading-[1.8] text-cream/85 sm:text-[16px]">
            Meja Anda adalah bagian dari cerita kami. Pesan untuk makan malam,
            acara keluarga, atau sekadar rendang yang dikirim ke rumah.
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row min-[430px]:items-center sm:mt-9">
            <Button
              href={waLink('Halo Rasa Nusantara, saya ingin memesan meja / hidangan.')}
              target="_blank"
              rel="noreferrer"
              variant="light"
              icon={WhatsAppIcon}
              className="w-full min-[430px]:w-auto"
            >
              Pesan Sekarang
            </Button>
            <Button
              href={site.phoneHref}
              variant="outlineLight"
              icon={Phone}
              className="w-full min-[430px]:w-auto"
            >
              Hubungi Kami
            </Button>
          </div>

          <div className="mt-10 grid gap-5 border-t border-cream/25 pt-6 sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-cream/65">
                Telepon / WhatsApp
              </p>
              <a
                href={site.phoneHref}
                className="link-underline mt-1.5 inline-block text-[12.5px] font-medium text-cream/95"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-cream/65">
                Mampir
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.6] text-cream/95">{site.address}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-cream/65">
                Jam buka
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.6] text-cream/95">
                {site.hours}
                <span className="block text-cream/65">{site.closed}</span>
              </p>
            </div>
          </div>

          <p className="mt-6 text-[10.5px] font-medium uppercase leading-[1.7] tracking-[0.1em] text-cream/65">
            Reservasi disarankan untuk akhir pekan · Konfirmasi via WhatsApp
          </p>
        </div>

        <div className="relative -mx-5 h-[300px] overflow-hidden sm:-mx-8 sm:h-[360px] lg:hidden">
          <ResponsiveImage
            name="cta-table"
            alt="Meja makan kayu dengan hidangan Indonesia dalam cahaya hangat"
            sizes="100vw"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/40" />
          <div className="absolute inset-4 border border-cream/20" />
          <p className="absolute bottom-7 left-7 right-7 max-w-[22ch] font-display text-[21px] italic leading-[1.3] text-cream">
            “Meja yang baik selalu punya kursi untuk cerita baru.”
          </p>
        </div>
      </div>
    </section>
  )
}
