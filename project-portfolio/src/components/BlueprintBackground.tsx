/**
 * Fixed atmospheric layer for the whole site: blueprint grid + corner
 * registration marks + accent glow + film grain. Purely decorative.
 */
export default function BlueprintBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* graph paper */}
      <div className="bp-grid absolute inset-0" />
      {/* accent glow */}
      <div className="bp-glow absolute inset-0" />
      {/* top + bottom hairlines with tick marks */}
      <div className="absolute inset-x-0 top-0 h-px bg-[var(--hairline)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[var(--hairline)]" />
      {/* corner crop marks */}
      <CropMark className="left-4 top-4" />
      <CropMark className="right-4 top-4 rotate-90" />
      <CropMark className="left-4 bottom-4 -rotate-90" />
      <CropMark className="right-4 bottom-4 rotate-180" />
      {/* grain */}
      <div className="bp-grain absolute inset-0 opacity-[0.035] mix-blend-screen" />
      {/* vignette to sink the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_40%,transparent_55%,rgba(4,8,16,0.7))]" />
    </div>
  )
}

function CropMark({ className = '' }: { className?: string }) {
  return (
    <span className={`absolute h-4 w-4 ${className}`}>
      <span className="absolute left-0 top-0 h-full w-px bg-[var(--grid-strong)]" />
      <span className="absolute left-0 top-0 h-px w-full bg-[var(--grid-strong)]" />
    </span>
  )
}
