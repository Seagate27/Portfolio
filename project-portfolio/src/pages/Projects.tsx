import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import { getProjectImages } from '../data/projectImages'
import NodeFrame from '../components/NodeFrame'
import SectionHeader from '../components/SectionHeader'
import ProjectImage from '../components/ProjectImage'
import { fadeItem, inView, riseItem, stagger } from '../components/motionVariants'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const tone = project.deployed ? 'live' : 'signal'
  const { cover } = getProjectImages(project.id)
  return (
    <motion.div variants={riseItem} className="h-full">
      <Link to={`/projects/${project.id}`} className="block h-full">
        <NodeFrame
          interactive
          tone={tone}
          label={`NODE_${String(index + 1).padStart(2, '0')}`}
          meta={
            <span className="flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.deployed ? 'bp-led bg-[var(--color-live)]' : 'bg-[var(--color-signal)]'
                }`}
              />
              {project.deployed ? 'LIVE' : 'INTERNAL'}
            </span>
          }
          className="flex h-full flex-col transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="border-b border-[var(--hairline)]">
            <ProjectImage src={cover} alt={`${project.title} preview`} interactive />
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl font-bold leading-tight text-[var(--color-fg)] transition-colors group-hover/frame:text-[color:var(--color-accent)]">
                {project.title}
              </h2>
              <span className="shrink-0 font-mono text-[11px] text-[var(--color-fg-faint)]">
                {project.year}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--color-fg-muted)]">
              {project.tagline}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[var(--hairline)] px-2 py-0.5 font-mono text-[10px] tracking-wide text-[var(--color-fg-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span className="mt-6 flex items-center gap-1 font-mono text-[11px] tracking-[0.16em] text-[color:var(--color-accent)]">
              INSPECT
              <span className="transition-transform duration-300 group-hover/frame:translate-x-1">
                →
              </span>
            </span>
          </div>
        </NodeFrame>
      </Link>
    </motion.div>
  )
}

export default function Projects() {
  const deployed = projects.filter((p) => p.deployed)
  const local = projects.filter((p) => !p.deployed)

  return (
    <main className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.p
          variants={fadeItem}
          className="font-mono text-[11px] tracking-[0.24em] text-[var(--color-fg-faint)]"
        >
          02 / SYSTEM MAP
        </motion.p>
        <motion.h1
          variants={riseItem}
          className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-5xl"
        >
          Projects
        </motion.h1>
        <motion.p variants={riseItem} className="mt-3 max-w-xl text-[var(--color-fg-muted)]">
          A selection of production systems I've designed and shipped — each one a node in the
          map.
        </motion.p>
      </motion.div>

      {deployed.length > 0 && (
        <section className="mt-14">
          <SectionHeader index="A" title="Deployed" suffix="// LIVE NODES" />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="mt-6 grid gap-5 sm:grid-cols-2"
          >
            {deployed.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </section>
      )}

      {local.length > 0 && (
        <section className="mt-16">
          <SectionHeader index="B" title="Local / Internal" suffix="// PRIVATE NODES" />
          <p className="mt-2 font-mono text-[11px] tracking-wide text-[var(--color-fg-faint)]">
            Built and running in production environments — not publicly accessible.
          </p>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="mt-6 grid gap-5 sm:grid-cols-2"
          >
            {local.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={deployed.length + i} />
            ))}
          </motion.div>
        </section>
      )}
    </main>
  )
}
