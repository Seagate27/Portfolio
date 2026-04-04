import { Link } from 'react-router-dom'

const stack = [
  { label: 'Backend', items: ['Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'MongoDB'] },
  { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Material UI', 'Zod'] },
  { label: 'Auth & Security', items: ['Keycloak', 'JWT', 'JWKS'] },
  { label: 'DevOps', items: ['Docker', 'PM2', 'Nginx', 'Apache'] },
]

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 pb-16 text-center">
      {/* Status badge */}
      <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Open to opportunities
      </span>

      {/* Heading */}
      <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
        Hi, I'm{' '}
        <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
          Ceejay
        </span>
      </h1>

      <p className="mt-4 text-lg font-medium text-neutral-300">Junior Fullstack Developer</p>

      <p className="mt-4 max-w-xl text-base text-neutral-400 leading-relaxed">
        Building workflow-driven systems with MERN, PostgreSQL, and secure authentication
        architectures.
      </p>

      {/* CTAs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/projects"
          className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500"
        >
          View my work
        </Link>
        <Link
          to="/about"
          className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
        >
          About me
        </Link>
      </div>

      {/* Tech stack grouped */}
      <div className="mt-20 grid grid-cols-2 gap-4 text-left sm:grid-cols-4 max-w-3xl w-full">
        {stack.map(({ label, items }) => (
          <div key={label}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-600">
              {label}
            </p>
            <ul className="space-y-1">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/8 bg-white/5 px-2.5 py-1 text-xs text-neutral-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  )
}
