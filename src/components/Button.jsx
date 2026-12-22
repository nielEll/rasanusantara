import { ArrowUpRight } from 'lucide-react'

const variants = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  light: 'btn-light',
  outlineLight: 'btn-outline-light',
}

export default function Button({
  children,
  href,
  variant = 'primary',
  icon: Icon = ArrowUpRight,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `group ${variants[variant] ?? variants.primary} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {Icon ? (
        <Icon
          className="h-[15px] w-[15px] transition-transform duration-500 ease-silk group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      ) : null}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
