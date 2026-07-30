import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { ProjectImage } from '../data/projects'
import { ease } from './motionVariants'

interface LightboxProps {
  images: ProjectImage[]
  /** Active index, or null when closed. */
  index: number | null
  onClose: () => void
  onNav: (dir: 1 | -1) => void
}

/** Full-screen screenshot viewer with keyboard + backdrop controls. */
export default function Lightbox({ images, index, onClose, onNav }: LightboxProps) {
  const open = index !== null
  const current = open ? images[index] : null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, onNav])

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink)]/90 p-4 backdrop-blur-md sm:p-10"
        >
          {/* HUD top bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 font-mono text-[11px] tracking-[0.2em] text-[var(--color-fg-muted)] sm:px-10">
            <span className="text-[color:var(--color-accent)]">
              {String((index ?? 0) + 1).padStart(2, '0')}
              <span className="text-[var(--color-fg-faint)]"> / {String(images.length).padStart(2, '0')}</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="pointer-events-auto transition-colors hover:text-[color:var(--color-accent)]"
            >
              CLOSE ✕
            </button>
          </div>

          {/* prev / next */}
          {images.length > 1 && (
            <>
              <NavButton dir={-1} onClick={onNav} className="left-2 sm:left-6">
                ←
              </NavButton>
              <NavButton dir={1} onClick={onNav} className="right-2 sm:right-6">
                →
              </NavButton>
            </>
          )}

          {/* image */}
          <motion.figure
            key={current.src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[82vh] w-full max-w-5xl border border-[var(--hairline)] bg-[var(--color-ink-2)]"
          >
            <img
              src={current.src}
              alt={current.caption ?? 'Project screenshot'}
              className="max-h-[76vh] w-full object-contain"
            />
            {current.caption && (
              <figcaption className="border-t border-[var(--hairline)] px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-[var(--color-fg-muted)]">
                <span className="mr-2 text-[color:var(--color-accent)]">▸</span>
                {current.caption}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function NavButton({
  dir,
  onClick,
  className = '',
  children,
}: {
  dir: 1 | -1
  onClick: (dir: 1 | -1) => void
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onClick(dir)
      }}
      className={`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[var(--hairline)] bg-[var(--color-ink)]/60 font-mono text-lg text-[var(--color-fg-muted)] transition-colors hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)] ${className}`}
    >
      {children}
    </button>
  )
}
