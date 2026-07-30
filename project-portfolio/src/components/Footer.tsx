export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-24 border-t border-[var(--hairline)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-5 py-8 font-mono text-[10px] tracking-[0.22em] text-[var(--color-fg-faint)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="bp-led absolute inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-live)]" />
          </span>
          SYSTEM ONLINE
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href="mailto:ceejayagbunag@gmail.com"
            className="transition-colors hover:text-[color:var(--color-accent)]"
          >
            EMAIL ↗
          </a>
          <span className="hidden sm:inline text-[var(--color-fg-faint)]/50">·</span>
          <span>REACT / TAILWIND / MOTION</span>
          <span className="hidden sm:inline text-[var(--color-fg-faint)]/50">·</span>
          <span>© {year} CEEJAY AGBUNAG</span>
        </div>
      </div>
    </footer>
  )
}
