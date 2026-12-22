import { useEffect, useRef, useState } from 'react'
import imageMeta from '../data/imageMeta.json'
import SpiceMark from './SpiceMark'

const widths = [640, 1080, 1600]

export default function ResponsiveImage({
  name,
  alt,
  sizes = '100vw',
  className = '',
  priority = false,
  onClick,
  imagePosition,
  ...props
}) {
  const meta = imageMeta[name]
  const imageRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setFailed(false)
    if (imageRef.current?.complete && imageRef.current.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [name])

  if (!meta) return null

  if (failed) {
    return (
      <div
        className={`grid place-items-center bg-sand text-clay ${className}`}
        style={{ aspectRatio: `${meta.width} / ${meta.height}` }}
        role="img"
        aria-label={alt}
      >
        <SpiceMark className="h-10 w-10 opacity-50" />
      </div>
    )
  }

  const availableWidths = widths.filter((width) => width <= meta.width)
  if (!availableWidths.includes(meta.width)) availableWidths.push(meta.width)

  const srcSet = availableWidths
    .map((width) => {
      const file = width === meta.width ? name : `${name}-${width}`
      return `/images/${file}.webp ${width}w`
    })
    .join(', ')

  return (
    <img
      ref={imageRef}
      src={`/images/${name}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={meta.width}
      height={meta.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable="false"
      onClick={onClick}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`image-fade ${loaded ? 'is-loaded' : ''} ${className}`}
      style={{
        backgroundImage: `url(${meta.blur})`,
        backgroundSize: 'cover',
        backgroundPosition: imagePosition || 'center',
        objectPosition: imagePosition || undefined,
      }}
      {...props}
    />
  )
}
