import { forwardRef } from 'react'

const SpiceMark = forwardRef(function SpiceMark(
  { className = '', strokeWidth = 2.6, ...props },
  ref,
) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 6c3.6 9 3.6 14.7 0 23C28.4 20.7 28.4 15 32 6Z" />
        <path d="M32 58c-3.6-9-3.6-14.7 0-23 3.6 8.3 3.6 14 0 23Z" />
        <path d="M6 32c9-3.6 14.7-3.6 23 0-8.3 3.6-14 3.6-23 0Z" />
        <path d="M58 32c-9 3.6-14.7 3.6-23 0 8.3-3.6 14-3.6 23 0Z" />
        <path d="M13.6 13.6c8.6 4.4 12.8 8.6 18.4 18.4-8.1-2.9-12.3-7.1-18.4-18.4Z" />
        <path d="M50.4 50.4c-8.6-4.4-12.8-8.6-18.4-18.4 8.1 2.9 12.3 7.1 18.4 18.4Z" />
        <path d="M50.4 13.6c-4.4 8.6-8.6 12.8-18.4 18.4 2.9-8.1 7.1-12.3 18.4-18.4Z" />
        <path d="M13.6 50.4c4.4-8.6 8.6-12.8 18.4-18.4-2.9 8.1-7.1 12.3-18.4 18.4Z" />
      </g>
      <circle cx="32" cy="32" r="3.2" fill="currentColor" />
    </svg>
  )
})

export default SpiceMark
