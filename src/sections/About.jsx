import { ArrowRight } from 'lucide-react'
import ResponsiveImage from '../components/ResponsiveImage'
import SectionHeading from '../components/SectionHeading'
import SpiceMark from '../components/SpiceMark'

const milestones = [
  {
    year: '2016',
    title: 'Enam meja di Kemang',
    text: 'Sari membuka warung kecil dengan menu rendang keluarga. Satu kuali, satu penjual.',
  },
  {
    year: '2019',
    title: 'Dapur sendiri',
    text: 'Kami pindah ke ruang yang lebih besar, mulai menumbuk bumbu setiap pagi di dapur sendiri.',
  },
  {
    year: '2024',
    title: 'Kopi masuk meja',
    text: 'Es kopi gula aren lahir dari kebiasaan menutup makan malam dengan sesuatu yang manis.',
  },
]

const values = [
  {
    title: 'Rempah utuh',
    text: 'Ditumbuk sendiri setiap pagi. Tidak ada pasta instan atau perasa tambahan.',
  },
  {
    title: 'Masak lambat',
    text: 'Api kecil, waktu panjang. Rasa yang dalam tidak bisa dipaksa cepat.',
  },
  {
    title: 'Bahan harian',
    text: 'Daging dan sayur dipilih dari pasar lokal. Tidak ada stok berhari-hari.',
  },
  {
    title: 'Tanpa pintasan',
    text: 'Tanpa pengawet, tanpa penguat rasa. Hanya bahan dan kesabaran.',
  },
]

export default function About() {
  return (
    <section id="tentang" className="section-pad relative overflow-hidden bg-cream">
      <div className="shell">
        <SectionHeading
          eyebrow="Tentang Kami"
          title={
            <>
              Dari dapur <em className="text-clay">keluarga</em>, untuk meja Anda.
            </>
          }
          description="Kami percaya bahwa masakan yang baik selalu punya dua bahan yang tidak bisa dibeli: waktu dan ketulusan."
        />

        <div className="mt-14 grid gap-16 sm:mt-16 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[530px] lg:mx-0">
              <div
                data-parallax
                data-reveal
                className="media-frame aspect-[4/5] w-[86%] overflow-hidden sm:w-[82%]"
              >
                <ResponsiveImage
                  name="about-chef"
                  alt="Ibu Sari memasak dengan daun pisang di atas api terbuka di dapur tradisional"
                  sizes="(min-width: 1024px) 40vw, 74vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                data-reveal
                data-reveal-delay="0.1"
                className="absolute -bottom-8 right-0 w-[44%] max-w-[232px] border-[7px] border-cream bg-sand shadow-soft sm:-bottom-10"
              >
                <div className="aspect-square overflow-hidden">
                  <ResponsiveImage
                    name="about-kitchen"
                    alt="Mortar batu, bawang putih, dan rempah segar di atas talenan kayu di dapur Rasa Nusantara"
                    sizes="(min-width: 1024px) 20vw, 40vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="bg-cream px-1 pb-0.5 pt-3 text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.11em] text-muted">
                  Dapur Kemang
                  <span className="mt-0.5 block font-normal normal-case italic tracking-normal text-cacao/70">
                    Setiap pagi, sebelum buka
                  </span>
                </p>
              </div>

              <p className="mt-12 flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-cacao/75 lg:mt-14">
                <SpiceMark className="h-3.5 w-3.5 text-clay" strokeWidth={2.8} />
                Sari Wulandari — Pendiri Rasa Nusantara
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div
              className="space-y-4 text-[14.5px] leading-[1.8] text-cacao/80 sm:text-[15px]"
              data-reveal
            >
              <p>
                Semuanya dimulai pada 2016, dari dapur rumah di Kemang. Sari memasak
                rendang untuk teman-teman yang datang setiap akhir pekan. Mereka datang
                lagi, membawa teman lain, lalu meminta Sari membuka meja untuk umum.
              </p>
              <p>
                Nama Rasa Nusantara dipilih bukan karena kami ingin mewakili seluruh
                Indonesia. Kami hanya ingin setiap piring terasa seperti pulang ke rumah
                seseorang — rumah yang bumbunya ditumbuk sendiri dan tidak buru-buru.
              </p>
            </div>

            <blockquote
              className="mt-8 border-l-2 border-clay/40 pl-5"
              data-reveal
              data-reveal-delay="0.06"
            >
              <p className="font-display text-[21px] italic leading-[1.45] text-ink sm:text-[24px]">
                “Masakan yang baik tidak perlu tergesa-gesa. Ia hanya perlu diperhatikan.”
              </p>
              <footer className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                Sari Wulandari
              </footer>
            </blockquote>

            <div className="mt-9" data-reveal data-reveal-delay="0.1">
              <p className="field-note text-muted">Tonggak dapur kami</p>
              <ol className="mt-4">
                {milestones.map((milestone) => (
                  <li
                    key={milestone.year}
                    className="grid grid-cols-[56px_1fr] gap-4 border-t border-ink/10 py-4 last:border-b last:border-ink/10"
                  >
                    <span className="font-display text-[18px] italic leading-tight text-clay">
                      {milestone.year}
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-ink">{milestone.title}</p>
                      <p className="mt-1 text-[12px] leading-[1.65] text-muted">
                        {milestone.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-9" data-reveal data-reveal-delay="0.14">
              <p className="field-note text-muted">Cara kami memasak</p>
              <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {values.map((value) => (
                  <div key={value.title} className="border-t border-ink/10 py-5 sm:pr-2">
                    <h3 className="flex items-center gap-2 font-display text-[18px] leading-tight text-ink">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-clay"
                        aria-hidden="true"
                      />
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-[1.65] text-muted">
                      {value.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#galeri"
              className="group mt-7 inline-flex items-center gap-3 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-ink"
            >
              <span className="link-underline">Lihat galeri dapur</span>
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
