import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { drawLine, fadeItem, riseItem, stagger } from '../components/motionVariants'
import SectionHeader from '../components/SectionHeader'
import NodeFrame from '../components/NodeFrame'

const stack = [
  { label: 'BACKEND', items: ['Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'MongoDB'] },
  { label: 'FRONTEND', items: ['React', 'TypeScript', 'Vite', 'Material UI', 'Zod'] },
  { label: 'AUTH & SECURITY', items: ['Keycloak', 'JWT', 'JWKS'] },
  { label: 'DEVOPS', items: ['Docker', 'PM2', 'Nginx', 'Apache'] },
]

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* ---------------------------------------------------------------- *
       *  ROOT NODE / HERO
       * ---------------------------------------------------------------- */}
      <section className="relative flex min-h-[calc(100vh-3.5rem)] flex-col justify-center py-20">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* coordinate line */}
          <motion.div
            variants={fadeItem}
            className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[var(--color-fg-faint)]"
          >
            <span className="text-[color:var(--color-accent)]">01</span>
            <span className="bp-leader h-px w-10" />
            ROOT_NODE
            <span className="bp-leader hidden h-px w-16 sm:block" />
            <span className="hidden sm:inline">LAT 16.61°N · LON 120.32°E</span>
          </motion.div>

          {/* status LED */}
          <motion.span
            variants={fadeItem}
            className="mb-8 inline-flex items-center gap-2 border border-[color:var(--color-live)]/30 bg-[color:var(--color-live)]/10 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[var(--color-live)]"
          >
            <span className="bp-led h-1.5 w-1.5 rounded-full bg-[var(--color-live)]" />
            OPEN TO OPPORTUNITIES
          </motion.span>

          {/* name */}
          <motion.h1
            variants={riseItem}
            className="font-display text-[clamp(2.75rem,10vw,7rem)] font-extrabold leading-[0.92] tracking-tight text-[var(--color-fg)]"
          >
            CEEJAY
            <br />
            <span className="relative text-[color:var(--color-accent)]">
              AGBUNAG
              <span className="absolute -right-3 top-1 hidden font-mono text-[11px] font-normal tracking-normal text-[var(--color-fg-faint)] sm:inline">
                v1.0
              </span>
            </span>
          </motion.h1>

          {/* role + description */}
          <motion.div variants={riseItem} className="mt-8 max-w-2xl">
            <p className="font-mono text-sm tracking-[0.14em] text-[var(--color-fg-muted)]">
              FULLSTACK DEVELOPER
              <span className="mx-3 text-[var(--color-fg-faint)]/60">/</span>
              SYSTEMS ENGINEER
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-fg-muted)] sm:text-lg">
              I engineer workflow-driven systems — approval engines, applicant-tracking
              pipelines, and secure authentication architectures — built on the MERN stack
              and PostgreSQL.
            </p>
          </motion.div>

          {/* CTAs + connector */}
          <motion.div variants={riseItem} className="relative mt-10">
            {/* animated connector spine */}
            <svg
              className="pointer-events-none absolute -left-5 -top-6 hidden h-24 w-16 sm:block"
              viewBox="0 0 60 96"
              fill="none"
            >
              <motion.path
                d="M2 0 V64 H60"
                stroke="var(--color-accent)"
                strokeWidth="1"
                strokeOpacity="0.5"
                variants={drawLine}
                initial="hidden"
                animate="show"
              />
            </svg>
            <div className="flex flex-wrap items-center gap-3">
              <TerminalButton to="/projects" primary>
                VIEW PROJECTS →
              </TerminalButton>
              <TerminalButton to="/about">ABOUT ME</TerminalButton>
            </div>
          </motion.div>
        </motion.div>

        {/* scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-[var(--color-fg-faint)]"
        >
          ↓ SCROLL
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- *
       *  STACK LEGEND
       * ---------------------------------------------------------------- */}
      <section className="pb-24">
        <motion.div
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionHeader index="02" title="Tech Stack" suffix="// TOOLCHAIN" />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stack.map(({ label, items }, i) => (
            <motion.div key={label} variants={riseItem}>
              <NodeFrame label={`NODE_${String(i + 1).padStart(2, '0')}`} className="h-full">
                <div className="p-4">
                  <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[var(--color-fg-muted)]">
                    {label}
                  </p>
                  <ul className="space-y-1.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-[var(--color-fg-muted)]"
                      >
                        <span className="h-1 w-1 shrink-0 bg-[color:var(--color-accent)]/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </NodeFrame>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  )
}

function TerminalButton({
  to,
  children,
  primary = false,
}: {
  to: string
  children: React.ReactNode
  primary?: boolean
}) {
  return (
    <Link
      to={to}
      className={`group relative border px-5 py-2.5 font-mono text-xs tracking-[0.16em] transition-all duration-300 ${
        primary
          ? 'border-[color:var(--color-accent)] bg-[color:var(--color-accent)]/10 text-[color:var(--color-accent)] hover:bg-[color:var(--color-accent)]/20'
          : 'border-[var(--hairline)] text-[var(--color-fg-muted)] hover:border-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
      }`}
    >
      {children}
    </Link>
  )
}
