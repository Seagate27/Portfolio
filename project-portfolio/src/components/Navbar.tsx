import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import { ease } from './motionVariants'

const links = [
  { to: '/', label: 'HOME', idx: '01' },
  { to: '/projects', label: 'PROJECTS', idx: '02' },
  { to: '/about', label: 'ABOUT', idx: '03' },
]

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--color-ink)]/70 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* system id */}
        <NavLink to="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="bp-led absolute inline-flex h-2 w-2 rounded-full bg-[var(--color-live)]" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[var(--color-fg)]">
            CJ<span className="text-[color:var(--color-accent)]">//</span>DEV
          </span>
        </NavLink>

        {/* nav */}
        <ul className="flex items-center gap-1 sm:gap-2">
          {links.map(({ to, label, idx }) => (
            <li key={to}>
              <NavLink to={to} end>
                {({ isActive }) => (
                  <span
                    className={`group relative flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] tracking-[0.18em] transition-colors sm:px-3 ${
                      isActive
                        ? 'text-[var(--color-fg)]'
                        : 'text-[var(--color-fg-faint)] hover:text-[var(--color-fg)]'
                    }`}
                  >
                    <span
                      className={`text-[9px] ${
                        isActive
                          ? 'text-[color:var(--color-accent)]'
                          : 'text-[var(--color-fg-faint)] group-hover:text-[color:var(--color-accent)]'
                      }`}
                    >
                      {idx}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-1 -bottom-px h-px bg-[color:var(--color-accent)]"
                        transition={{ duration: 0.3, ease }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
