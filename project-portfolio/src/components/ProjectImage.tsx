import { useState } from 'react'

interface ProjectImageProps {
  src?: string
  alt: string
  caption?: string
  /** CSS aspect-ratio, e.g. "16 / 10" (default) or "16 / 9". */
  aspect?: string
  /** Adds hover zoom + pointer cursor. */
  interactive?: boolean
  onClick?: () => void
  className?: string
}

/**
 * Blueprint-framed image. Falls back to a "SIGNAL LOST / AWAITING CAPTURE"
 * schematic placeholder when the src is missing or fails to load — so paths can
 * be pre-wired in data and light up automatically once files are dropped in.
 */
export default function ProjectImage({
  src,
  alt,
  caption,
  aspect = '16 / 10',
  interactive = false,
  onClick,
  className = '',
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  const Wrapper = onClick ? 'button' : 'div'

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={onClick ? `Open ${alt}` : undefined}
      className={`group/img relative block w-full overflow-hidden bg-[var(--color-ink)] text-left ${
        onClick ? 'cursor-zoom-in' : ''
      } ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ${
            interactive ? 'group-hover/img:scale-[1.04]' : ''
          }`}
        />
      ) : (
        <Placeholder />
      )}

      {/* cyan tint + scanlines */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light"
        style={{
          background:
            'repeating-linear-gradient(0deg, rgba(56,224,214,0.08) 0 1px, transparent 1px 3px)',
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,transparent_60%,rgba(10,16,32,0.55))]"
      />

      {caption && (
        <span className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-center gap-2 bg-gradient-to-t from-[var(--color-ink)] to-transparent px-3 pb-2 pt-6 font-mono text-[10px] tracking-[0.16em] text-[var(--color-fg-muted)]">
          <span className="h-1 w-1 bg-[color:var(--color-accent)]" />
          {caption}
        </span>
      )}
    </Wrapper>
  )
}

function Placeholder() {
  return (
    <div className="bp-grid absolute inset-0 flex flex-col items-center justify-center gap-2">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="opacity-60">
        <rect
          x="3"
          y="4"
          width="18"
          height="15"
          rx="1"
          stroke="var(--color-fg-faint)"
          strokeWidth="1"
        />
        <path
          d="M3 15l5-4 4 3 3-2.5 6 4.5"
          stroke="var(--color-accent)"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <circle cx="9" cy="9" r="1.4" fill="var(--color-fg-faint)" />
      </svg>
      <span className="font-mono text-[10px] tracking-[0.24em] text-[var(--color-fg-faint)]">
        AWAITING CAPTURE
      </span>
    </div>
  )
}
