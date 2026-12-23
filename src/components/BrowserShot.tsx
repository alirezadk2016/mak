import Picture from './Picture'

const SHOTS: Record<string, string> = {
  '/projects/elite-vask.webp': 'elite-vask',
  '/projects/mak-painting.webp': 'mak-painting',
  '/projects/kestro.webp': 'kestro',
}

type Props = {
  src: string
  alt: string
  /** Address shown in the fake browser bar, e.g. "kestro.dk". */
  url: string
  className?: string
}

/**
 * A real screenshot of a finished site inside a quiet browser frame: three
 * dots and an address pill. Reads as "this is the live site" at a glance.
 */
export default function BrowserShot({ src, alt, url, className = '' }: Props) {
  return (
    <div className={`flex flex-col ${className}`} style={{ background: '#0F0E0C' }}>
      <div
        className="flex items-center gap-3 px-3 flex-shrink-0"
        style={{ height: '26px', borderBottom: '1px solid rgba(232,224,213,0.08)', background: '#171512' }}
        aria-hidden="true"
      >
        <span className="flex gap-1.5">
          <i className="block w-2 h-2 rounded-full" style={{ background: 'rgba(232,224,213,0.18)' }} />
          <i className="block w-2 h-2 rounded-full" style={{ background: 'rgba(232,224,213,0.18)' }} />
          <i className="block w-2 h-2 rounded-full" style={{ background: 'rgba(232,224,213,0.18)' }} />
        </span>
        <span
          className="flex-1 max-w-[260px] mx-auto text-center rounded-full"
          style={{ background: 'rgba(232,224,213,0.06)', color: 'rgba(232,224,213,0.7)', fontSize: '10px', letterSpacing: '0.04em', lineHeight: '16px' }}
        >
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      {SHOTS[src] ? (
        <Picture
          name={SHOTS[src]}
          widths={[720, 1440]}
          fallback={src}
          alt={alt}
          width={1440}
          height={810}
          sizes="(min-width: 1024px) 560px, (min-width: 640px) 45vw, 92vw"
          className="w-full flex-1 min-h-0 object-cover object-top"
        />
      ) : (
        <img src={src} alt={alt} loading="lazy" className="w-full flex-1 min-h-0 object-cover object-top" />
      )}
    </div>
  )
}
