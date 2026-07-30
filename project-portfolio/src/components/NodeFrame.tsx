import type { ReactNode } from 'react'

interface NodeFrameProps {
  children: ReactNode
  /** Mono index tag rendered top-left, e.g. "NODE_01". */
  label?: string
  /** Small text rendered top-right, e.g. a year or status. */
  meta?: ReactNode
  /** Adds hover lift + accent behaviour (for interactive cards). */
  interactive?: boolean
  className?: string
  /** Accent color for ticks/label; defaults to instrument cyan. */
  tone?: 'accent' | 'live' | 'signal'
}

const toneVar: Record<NonNullable<NodeFrameProps['tone']>, string> = {
  accent: 'var(--color-accent)',
  live: 'var(--color-live)',
  signal: 'var(--color-signal)',
}

/**
 * A bordered "node" panel with L-shaped registration ticks at each corner.
 * The blueprint building block for cards, spec sheets, and callouts.
 */
export default function NodeFrame({
  children,
  label,
  meta,
  interactive = false,
  className = '',
  tone = 'accent',
}: NodeFrameProps) {
  const color = toneVar[tone]
  return (
    <div
      className={`group/frame relative border border-[var(--hairline)] bg-[var(--color-ink-2)]/60 backdrop-blur-sm transition-colors duration-300 ${
        interactive ? 'hover:border-[color:var(--color-accent)]/40' : ''
      } ${className}`}
    >
      {/* corner ticks */}
      <Tick color={color} className="left-0 top-0" interactive={interactive} />
      <Tick color={color} className="right-0 top-0 rotate-90" interactive={interactive} />
      <Tick color={color} className="bottom-0 left-0 -rotate-90" interactive={interactive} />
      <Tick color={color} className="bottom-0 right-0 rotate-180" interactive={interactive} />

      {(label || meta) && (
        <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] px-4 py-2">
          {label && (
            <span
              className="font-mono text-[10px] font-medium tracking-[0.22em]"
              style={{ color }}
            >
              {label}
            </span>
          )}
          {meta && (
            <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--color-fg-faint)]">
              {meta}
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  )
}

function Tick({
  color,
  className = '',
  interactive,
}: {
  color: string
  className?: string
  interactive: boolean
}) {
  return (
    <span
      className={`pointer-events-none absolute h-3 w-3 transition-all duration-300 ${
        interactive ? 'group-hover/frame:h-4 group-hover/frame:w-4' : ''
      } ${className}`}
    >
      <span className="absolute left-0 top-0 h-full w-px" style={{ background: color }} />
      <span className="absolute left-0 top-0 h-px w-full" style={{ background: color }} />
    </span>
  )
}
