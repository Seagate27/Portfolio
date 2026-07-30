import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { projects } from '../data/projects'
import { getProjectImages } from '../data/projectImages'
import NodeFrame from '../components/NodeFrame'
import SectionHeader from '../components/SectionHeader'
import ProjectImage from '../components/ProjectImage'
import Lightbox from '../components/Lightbox'
import { fadeItem, riseItem, stagger } from '../components/motionVariants'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)
  const [lightbox, setLightbox] = useState<number | null>(null)

  if (!project) return <Navigate to="/projects" replace />

  const { screenshots: shots } = getProjectImages(project.id)

  return (
    <main className="mx-auto max-w-3xl px-5 pt-16 pb-10 sm:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[var(--color-fg-faint)] transition-colors hover:text-[color:var(--color-accent)]"
      >
        <span className="transition-transform duration-300 hover:-translate-x-1">←</span> BACK TO
        SYSTEM MAP
      </Link>

      <motion.div variants={stagger} initial="hidden" animate="show" className="mt-8">
        {/* header block */}
        <motion.div variants={fadeItem}>
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em]">
            <span
              className={`flex items-center gap-1.5 ${
                project.deployed ? 'text-[var(--color-live)]' : 'text-[var(--color-signal)]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.deployed
                    ? 'bp-led bg-[var(--color-live)]'
                    : 'bg-[var(--color-signal)]'
                }`}
              />
              {project.deployed ? 'LIVE' : 'INTERNAL'}
            </span>
            <span className="bp-leader h-px flex-1" />
            <span className="text-[var(--color-fg-faint)]">YEAR {project.year}</span>
          </div>
        </motion.div>

        <motion.h1
          variants={riseItem}
          className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-fg)] sm:text-4xl"
        >
          {project.title}
        </motion.h1>
        <motion.p
          variants={riseItem}
          className="mt-3 text-lg text-[color:var(--color-accent)]"
        >
          {project.tagline}
        </motion.p>
        <motion.p
          variants={riseItem}
          className="mt-6 leading-relaxed text-[var(--color-fg-muted)]"
        >
          {project.description}
        </motion.p>
      </motion.div>

      {/* highlights — pipeline spine */}
      <motion.section
        variants={fadeItem}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-12"
      >
        <SectionHeader index="01" title="Highlights" suffix="// PIPELINE" />
        <ol className="relative mt-6 space-y-5 border-l border-[var(--hairline)] pl-6">
          {project.highlights.map((h, i) => (
            <li key={h} className="relative">
              <span className="absolute -left-[1.6rem] top-1 flex h-3 w-3 items-center justify-center">
                <span className="h-2 w-2 rounded-full border border-[color:var(--color-accent)] bg-[var(--color-ink)]" />
              </span>
              <span className="mb-1 block font-mono text-[10px] tracking-[0.2em] text-[var(--color-fg-faint)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm leading-relaxed text-[var(--color-fg-muted)]">{h}</span>
            </li>
          ))}
        </ol>
      </motion.section>

      {/* screenshots */}
      {shots.length > 0 && (
        <motion.section
          variants={fadeItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12"
        >
          <SectionHeader index="02" title="Screenshots" suffix="// CAPTURE" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {shots.map((shot, i) => (
              <NodeFrame key={shot.src} label={`CAP_${String(i + 1).padStart(2, '0')}`}>
                <ProjectImage
                  src={shot.src}
                  alt={shot.caption ?? `${project.title} screenshot ${i + 1}`}
                  caption={shot.caption}
                  onClick={() => setLightbox(i)}
                />
              </NodeFrame>
            ))}
          </div>
        </motion.section>
      )}

      {/* stack */}
      <motion.section
        variants={fadeItem}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-12"
      >
        <SectionHeader index={shots.length > 0 ? '03' : '02'} title="Stack" suffix="// DEPENDENCIES" />
        <NodeFrame className="mt-6">
          <div className="flex flex-wrap gap-2 p-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[var(--hairline)] px-3 py-1 font-mono text-xs tracking-wide text-[var(--color-fg-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </NodeFrame>
      </motion.section>

      {/* links */}
      {(project.live || project.github) && (
        <div className="mt-10 flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[color:var(--color-accent)] bg-[color:var(--color-accent)]/10 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[color:var(--color-accent)] transition-colors hover:bg-[color:var(--color-accent)]/20"
            >
              LIVE SITE ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--hairline)] px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
            >
              GITHUB ↗
            </a>
          )}
        </div>
      )}

      <Lightbox
        images={shots}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onNav={(dir) =>
          setLightbox((i) =>
            i === null ? i : (i + dir + shots.length) % shots.length,
          )
        }
      />
    </main>
  )
}
