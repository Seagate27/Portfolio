import type { ReactNode } from 'react'

interface SectionHeaderProps {
  /** Mono index, e.g. "01". */
  index?: string
  title: string
  /** Optional trailing text after the dotted leader (e.g. "// LIVE NODES"). */
  suffix?: ReactNode
  className?: string
}

/**
 * Blueprint-style section label: [index] TITLE ····································· suffix
 */
export default function SectionHeader({
  index,
  title,
  suffix,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {index && (
        <span className="font-mono text-xs tracking-[0.2em] text-[color:var(--color-accent)]">
          {index}
        </span>
      )}
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-fg-muted)]">
        {title}
      </span>
      <span className="bp-leader h-px flex-1" />
      {suffix && (
        <span className="font-mono text-[10px] tracking-[0.24em] text-[var(--color-fg-faint)]">
          {suffix}
        </span>
      )}
    </div>
  )
}
