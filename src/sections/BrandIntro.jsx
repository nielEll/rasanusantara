import { ArrowRight } from 'lucide-react'
import ResponsiveImage from '../components/ResponsiveImage'
import SpiceMark from '../components/SpiceMark'

const stats = [
  ['17', 'Rempah diracik'],
  ['12', 'Jam memasak'],
  ['1', 'Dapur, satu rasa'],
]

export default function BrandIntro() {
  return (
    <section id="filosofi" className="section-pad relative overflow-hidden bg-cream">
      <div className="shell">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="relative order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
              <div
                data-parallax
                data-reveal
                className="media-frame aspect-[4/5] w-[86%] overflow-hidden sm:w-[82%]"
              >
                <ResponsiveImage
                  name="intro-feast"
                  alt="Aneka hidangan Indonesia di atas nampan kayu dengan nasi, rendang, dan lauk pilihan"
                  sizes="(min-width: 1024px) 38vw, 76vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                data-reveal
                data-reveal-delay="0.1"
                className="absolute -bottom-8 right-0 w-[44%] max-w-[225px] border-[7px] border-cream bg-sand shadow-soft sm:-bottom-10"
              >
                <div className="arch aspect-[3/4] overflow-hidden">
                  <ResponsiveImage
                    name="intro-spices"
                    alt="Rempah utuh di atas permukaan gelap, ditata untuk bumbu dapur"
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <p className="mt-12 max-w-[270px] pr-4 text-[11px] font-semibold uppercase leading-[1.75] tracking-[0.12em] text-muted lg:mt-14">
                Meja panjang kami, disiapkan setiap pagi
                <span className="mt-1 block font-display text-[14px] font-normal normal-case italic tracking-normal text-cacao/75">
                  Dapur Rasa Nusantara — Jakarta Selatan
                </span>
              </p>
            </div>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="eyebrow text-muted" data-reveal>
              <SpiceMark className="h-3.5 w-3.5 text-clay" strokeWidth={2.8} />
              <span>Filosofi Dapur</span>
              <span className="eyebrow-line" />
            </p>

            <h2
              className="display-lg mt-6 max-w-[13ch] text-ink"
              data-reveal
              data-reveal-delay="0.05"
            >
              Rempah yang <em className="text-clay">bercerita</em>, masakan yang
              mengingat.
            </h2>

            <div
              className="mt-7 space-y-4 text-[14.5px] leading-[1.8] text-cacao/80 sm:text-[15px]"
              data-reveal
              data-reveal-delay="0.1"
            >
              <p>
                Rasa Nusantara dimulai dari kebiasaan sederhana: memasak untuk keluarga
                pada hari Minggu. Ibu kami menumbuk bumbu di pagi hari, menyalakan api
                kecil, lalu membiarkan waktunya bekerja.
              </p>
              <p>
                Kami membawa kebiasaan itu ke meja yang lebih besar tanpa mengubah
                arahnya. Rempah tetap utuh dan ditumbuk di dapur sendiri. Daging dipilih
                dari pasar lokal setiap pagi. Dan rendang kami tetap dimasak dua belas jam
                — karena rasa yang dalam tidak bisa dipercepat.
              </p>
            </div>

            <blockquote
              className="mt-8 border-l-2 border-clay/40 pl-5"
              data-reveal
              data-reveal-delay="0.14"
            >
              <p className="font-display text-[21px] italic leading-[1.45] text-ink sm:text-[24px]">
                “Kami tidak ingin makanan yang berteriak. Kami ingin rasa yang tinggal.”
              </p>
              <footer className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                Sari Wulandari — Pendiri
              </footer>
            </blockquote>

            <div
              className="mt-9 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10"
              data-reveal
              data-reveal-delay="0.18"
            >
              {stats.map(([value, label]) => (
                <div key={label} className="px-3 py-5 first:pl-0 sm:px-5">
                  <p className="font-display text-[30px] leading-none tracking-[-0.03em] text-ink sm:text-[36px]">
                    {value}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-muted">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#tentang"
              className="group mt-7 inline-flex items-center gap-3 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-ink"
              data-reveal
              data-reveal-delay="0.2"
            >
              <span className="link-underline">Kenali dapur kami</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition-all duration-500 ease-silk group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
