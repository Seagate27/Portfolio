import { Link } from 'react-router-dom'

const strengths = [
  'Designing and implementing workflow-based systems',
  'Building secure authentication and authorization flows',
  'Handling real-world business logic and state transitions',
  'Working with both NoSQL and relational databases effectively',
  'Writing maintainable and scalable backend architectures',
]

const stackGroups = [
  {
    label: 'Backend',
    items: ['Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'MongoDB'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Vite', 'TypeScript', 'Material UI (MUI)', 'React Hook Form', 'Zod'],
  },
  {
    label: 'Auth & Security',
    items: ['Keycloak', 'JWT', 'JWKS Validation'],
  },
  {
    label: 'DevOps & Infrastructure',
    items: ['Docker', 'PM2', 'Nginx', 'Apache', 'Synology NAS'],
  },
]

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-20">
      <h1 className="text-3xl font-bold text-white">About me</h1>

      <div className="mt-6 space-y-4 text-neutral-400 leading-relaxed">
        <p>
          I'm a Junior Fullstack Developer focused on building workflow-driven systems —
          things like approval engines, applicant tracking flows, and employee movement
          pipelines. I care about data integrity, clean state transitions, and backend
          architectures that stay maintainable as requirements evolve.
        </p>
        <p>
          I've shipped production systems using the MERN stack and PostgreSQL, integrated
          Keycloak for JWT-based auth, and worked with tools like n8n, SendGrid, and
          Synology NAS in real deployments.
        </p>
      </div>

      {/* Key strengths */}
      <div className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Key Strengths
        </h2>
        <ul className="mt-4 space-y-2">
          {strengths.map((s) => (
            <li key={s} className="flex items-start gap-3 text-neutral-300 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Tech stack */}
      <div className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Tech Stack
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {stackGroups.map(({ label, items }) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
                {label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 px-2.5 py-0.5 text-xs text-neutral-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What I'm looking for */}
      <div className="mt-12 rounded-xl border border-violet-500/20 bg-violet-500/5 p-6">
        <h2 className="font-semibold text-white">What I'm looking for</h2>
        <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
          Opportunities to contribute as a Junior Backend or Fullstack Developer —
          focusing on building scalable systems, improving backend architecture, and
          solving real-world workflow problems.
        </p>
        <a
          href="mailto:hello@example.com"
          className="mt-4 inline-flex rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500"
        >
          Get in touch
        </a>
      </div>

      {/* Links */}
      <div className="mt-8 flex flex-wrap gap-4 text-sm text-neutral-500">
        <a href="#" className="transition-colors hover:text-white">GitHub ↗</a>
        <a href="#" className="transition-colors hover:text-white">Resume (PDF) ↗</a>
        <Link to="/projects" className="transition-colors hover:text-white">
          See my projects →
        </Link>
      </div>
    </main>
  )
}
