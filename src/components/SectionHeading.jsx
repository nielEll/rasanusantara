import SpiceMark from './SpiceMark'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  aside,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}) {
  const isLight = tone === 'light'

  return (
    <div className={className}>
      <div
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
        data-reveal
      >
        <p className={`eyebrow ${isLight ? 'text-cream/70' : 'text-muted'}`}>
          <SpiceMark
            className={`h-3.5 w-3.5 ${isLight ? 'text-ember' : 'text-clay'}`}
            strokeWidth={2.8}
          />
          <span>{eyebrow}</span>
          <span className="eyebrow-line" />
        </p>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>

      <div className="mt-6 grid gap-5 md:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
        <h2
          className={`display-lg max-w-[17ch] ${isLight ? 'text-cream' : 'text-ink'} ${titleClassName}`}
          data-reveal
          data-reveal-delay="0.05"
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`body-lead max-w-[35ch] lg:justify-self-end lg:pb-1.5 ${
              isLight ? 'text-cream/70' : ''
            } ${descriptionClassName}`}
            data-reveal
            data-reveal-delay="0.1"
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}
