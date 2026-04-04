import { Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-32 pb-20">
      <h1 className="text-3xl font-bold text-white">Projects</h1>
      <p className="mt-2 text-neutral-400">A selection of things I've shipped.</p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="group relative flex flex-col rounded-xl border border-white/10 bg-white/5 p-6 transition-all hover:border-violet-500/50 hover:bg-white/8"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg font-semibold text-white group-hover:text-violet-300 transition-colors">
                {project.title}
              </h2>
              <span className="shrink-0 text-xs text-neutral-500">{project.year}</span>
            </div>

            <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
              {project.tagline}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/8 px-2 py-0.5 text-xs text-neutral-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span className="mt-6 text-xs font-medium text-violet-400 group-hover:underline">
              View details →
            </span>
          </Link>
        ))}
      </div>
    </main>
  )
}
