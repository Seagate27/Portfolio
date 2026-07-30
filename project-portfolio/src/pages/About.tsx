import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import NodeFrame from '../components/NodeFrame'
import SectionHeader from '../components/SectionHeader'
import { fadeItem, inView, riseItem, stagger } from '../components/motionVariants'

const strengths = [
  'Designing and implementing workflow-based systems',
  'Building secure authentication and authorization flows',
  'Handling real-world business logic and state transitions',
  'Working with both NoSQL and relational databases effectively',
  'Writing maintainable and scalable backend architectures',
]

const stackGroups = [
  { label: 'BACKEND', items: ['Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'MongoDB'] },
  {
    label: 'FRONTEND',
    items: ['React', 'Vite', 'TypeScript', 'Material UI (MUI)', 'React Hook Form', 'Zod'],
  },
  { label: 'AUTH & SECURITY', items: ['Keycloak', 'JWT', 'JWKS Validation'] },
  {
    label: 'DEVOPS & INFRASTRUCTURE',
    items: ['Docker', 'PM2', 'Nginx', 'Apache', 'Synology NAS'],
  },
]

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-16 pb-10 sm:px-8">
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.p
          variants={fadeItem}
          className="font-mono text-[11px] tracking-[0.24em] text-[var(--color-fg-faint)]"
        >
          03 / OPERATOR PROFILE
        </motion.p>
        <motion.h1
          variants={riseItem}
          className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-5xl"
        >
          About me
        </motion.h1>

        <motion.div
          variants={riseItem}
          className="mt-6 space-y-4 leading-relaxed text-[var(--color-fg-muted)]"
        >
          <p>
            I'm a Fullstack Developer focused on building workflow-driven systems — things like
            approval engines, applicant tracking flows, and employee movement pipelines. I care
            about data integrity, clean state transitions, and backend architectures that stay
            maintainable as requirements evolve.
          </p>
          <p>
            I've shipped production systems using the MERN stack and PostgreSQL, integrated
            Keycloak for JWT-based auth, and worked with tools like n8n, SendGrid, and Synology
            NAS in real deployments.
          </p>
        </motion.div>
      </motion.div>

      {/* strengths */}
      <motion.section
        variants={fadeItem}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14"
      >
        <SectionHeader index="01" title="Key Strengths" suffix="// CAPABILITIES" />
        <ol className="relative mt-6 space-y-4 border-l border-[var(--hairline)] pl-6">
          {strengths.map((s, i) => (
            <li key={s} className="relative flex items-start gap-3">
              <span className="absolute -left-[1.6rem] top-1 h-2 w-2 rounded-full border border-[color:var(--color-accent)] bg-[var(--color-ink)]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--color-fg-faint)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-[var(--color-fg-muted)]">{s}</span>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* tech stack */}
      <motion.section
        variants={fadeItem}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14"
      >
        <SectionHeader index="02" title="Tech Stack" suffix="// TOOLCHAIN" />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {stackGroups.map(({ label, items }, i) => (
            <motion.div key={label} variants={riseItem}>
              <NodeFrame label={`NODE_${String(i + 1).padStart(2, '0')}`} className="h-full">
                <div className="p-4">
                  <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[var(--color-fg-muted)]">
                    {label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="border border-[var(--hairline)] px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-[var(--color-fg-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </NodeFrame>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* looking for */}
      <motion.section
        variants={fadeItem}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="mt-14"
      >
        <NodeFrame label="SIGNAL" meta="// INBOUND" tone="live">
          <div className="p-6">
            <h2 className="font-display text-xl font-bold text-[var(--color-fg)]">
              What I'm looking for
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">
              Opportunities to contribute as a Fullstack Developer — focusing on building
              scalable systems, improving backend architecture, and solving real-world workflow
              problems.
            </p>
            <a
              href="mailto:ceejayagbunag@gmail.com"
              className="mt-5 inline-flex border border-[color:var(--color-accent)] bg-[color:var(--color-accent)]/10 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[color:var(--color-accent)] transition-colors hover:bg-[color:var(--color-accent)]/20"
            >
              GET IN TOUCH ↗
            </a>
          </div>
        </NodeFrame>
      </motion.section>

      <div className="mt-8">
        <Link
          to="/projects"
          className="font-mono text-[11px] tracking-[0.16em] text-[var(--color-fg-faint)] transition-colors hover:text-[color:var(--color-accent)]"
        >
          SEE MY PROJECTS →
        </Link>
      </div>
    </main>
  )
}
