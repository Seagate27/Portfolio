import { Link, useParams, Navigate } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) return <Navigate to="/projects" replace />

  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-white"
      >
        ← Back to projects
      </Link>

      <div className="mt-8">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-white">{project.title}</h1>
          <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-neutral-500">
            {project.year}
          </span>
        </div>
        <p className="mt-3 text-lg text-violet-300">{project.tagline}</p>
      </div>

      <p className="mt-8 text-neutral-400 leading-relaxed">{project.description}</p>

      {/* Highlights */}
      <div className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Highlights
        </h2>
        <ul className="mt-4 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-neutral-300">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Stack
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-sm text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      {(project.live || project.github) && (
        <div className="mt-10 flex gap-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500"
            >
              Live site ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
            >
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </main>
  )
}
