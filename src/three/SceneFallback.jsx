import ResponsiveImage from '../components/ResponsiveImage'
import SpiceMark from '../components/SpiceMark'

export function HeroFallback() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-[5%] overflow-hidden rounded-full border border-cream/30 bg-cacao shadow-[0_30px_80px_-40px_rgba(36,21,14,0.8)]">
        <ResponsiveImage
          name="menu-rendang"
          alt="Rendang Nusantara di atas daun pisang, disajikan dengan rempah pilihan"
          priority
          sizes="(min-width: 1024px) 40vw, 80vw"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-[9%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink shadow-soft backdrop-blur">
        <SpiceMark className="h-3 w-3 text-clay" strokeWidth={2.6} />
        Foto hidangan
      </div>
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="grid h-full w-full place-items-center" aria-hidden="true">
      <div className="flex flex-col items-center gap-4 text-cream/80">
        <span className="grid h-16 w-16 animate-pulse place-items-center rounded-full border border-cream/30">
          <SpiceMark className="h-7 w-7" strokeWidth={2.2} />
        </span>
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em]">
          Menyiapkan piring
        </span>
      </div>
    </div>
  )
}

export function ShowcaseFallback({ image, alt }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1b1009]">
      <div className="absolute inset-x-[12%] bottom-[8%] h-px bg-cream/10" />
      <div className="relative w-[76%] max-w-[430px] overflow-hidden rounded-[4px] border border-cream/10 bg-cacao shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        <ResponsiveImage
          name={image}
          alt={alt}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="aspect-[4/5] w-full object-cover"
        />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/70 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-cream/70 backdrop-blur">
          Tampilan foto · 3D tidak tersedia
        </span>
      </div>
    </div>
  )
}
