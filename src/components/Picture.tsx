import type { CSSProperties } from 'react'

type Format = 'avif' | 'webp'

type Props = {
  /** Base name of the generated files in /img (see scripts/optimize-images.mjs), e.g. "kestro". */
  name: string
  /** Widths generated for this image, ascending. */
  widths: number[]
  /** Original file, used as the universal fallback. */
  fallback: string
  alt: string
  /** Intrinsic size of the largest variant, so the browser reserves space (no layout shift). */
  width: number
  height: number
  sizes: string
  formats?: Format[]
  loading?: 'lazy' | 'eager'
  priority?: boolean
  className?: string
  style?: CSSProperties
}

const MIME: Record<Format, string> = { avif: 'image/avif', webp: 'image/webp' }

/**
 * Modern responsive image: AVIF → WebP → original, several widths and a
 * `sizes` hint, with explicit dimensions so nothing jumps while loading.
 */
export default function Picture({
  name, widths, fallback, alt, width, height, sizes,
  formats = ['avif', 'webp'], loading = 'lazy', priority = false, className, style,
}: Props) {
  const srcSet = (f: Format) => widths.map((w) => `/img/${name}-${w}.${f} ${w}w`).join(', ')
  return (
    <picture style={{ display: 'contents' }}>
      {formats.map((f) => (
        <source key={f} type={MIME[f]} srcSet={srcSet(f)} sizes={sizes} />
      ))}
      <img
        src={fallback}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        loading={priority ? 'eager' : loading}
        {...(priority ? { fetchpriority: 'high' } : {})}
        className={className}
        style={style}
      />
    </picture>
  )
}
