import SpiceMark from './SpiceMark'

export default function Logo({
  tone = 'dark',
  className = '',
  markRotate = true,
  onClick,
  href = '#home',
}) {
  const isLight = tone === 'light'

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label="Rasa Nusantara — kembali ke atas"
      className={`group inline-flex items-center gap-2.5 sm:gap-3 ${className}`}
    >
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-500 sm:h-11 sm:w-11 ${
          isLight ? 'border-cream/30 text-ember' : 'border-ink/20 text-clay'
        }`}
      >
        <SpiceMark
          className={`h-5 w-5 transition-transform duration-700 ease-silk sm:h-[21px] sm:w-[21px] ${
            markRotate ? 'group-hover:rotate-45' : ''
          }`}
          strokeWidth={2.8}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[20px] font-medium tracking-[0.01em] sm:text-[22px] ${
            isLight ? 'text-cream' : 'text-ink'
          }`}
        >
          Rasa Nusantara
        </span>
        <span
          className={`mt-[5px] whitespace-nowrap text-[7.5px] font-semibold uppercase tracking-[0.15em] sm:text-[8px] sm:tracking-[0.17em] ${
            isLight ? 'text-cream/60' : 'text-muted'
          }`}
        >
          Masakan Indonesia Masa Kini
        </span>
      </span>
    </a>
  )
}
