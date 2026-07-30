export interface ProjectImage {
  src: string
  caption?: string
}

export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  tags: string[]
  year: number
  deployed: boolean
  live?: string
  github?: string
  highlights: string[]
}

export const projects: Project[] = [
  {
    id: 'camis',
    title: 'Career Application Management System (CAMIS)',
    tagline: 'Recruitment and applicant tracking with automated workflows and notifications',
    description:
      'A full-featured ATS designed to manage manpower requisitions, job postings, and applicant lifecycles. Features a sequential approval workflow engine, automated email notifications, Synology NAS file storage, and automated Facebook job posting via n8n webhooks.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'SendGrid', 'Socket.IO', 'n8n'],
    year: 2025,
    deployed: true,
    highlights: [
      'Sequential approval workflow system for manpower requisitions with dynamic approver ordering',
      'Status-driven workflow engine: Pending → Approved → Posted → Completed → Revision',
      'Automated email notifications using SendGrid and Handlebars templates',
      'File storage integration with Synology NAS — production-mounted with access control',
      'Applicant lifecycle tracking: Review → Interview → Hire → Reject with business rule enforcement',
      'Direct hire logic and slot tracking to keep vacancy counts accurate',
      'Automated job posting via n8n webhook integration with Facebook API',
    ],
    live: 'https://apply.lorma.edu',
  },
  {
    id: 'ems',
    title: 'Employee Management System (EMS)',
    tagline: 'Backend-focused HR system with relational data integrity and Keycloak auth',
    description:
      'A backend-focused employee management system handling employee records, movements, and approval workflows. Built on a strongly-typed TypeScript + Prisma + PostgreSQL stack with Keycloak-based JWT authentication and automatic user provisioning on first login.',
    tags: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Keycloak'],
    year: 2025,
    deployed: false,
    highlights: [
      'Relational schema designed with Prisma ORM and PostgreSQL for structured employee and workflow data',
      'Employee movement system: promotions, transfers, salary adjustments, and status changes',
      'Dynamic approval workflow engine using configurable workflow templates and steps',
      'Keycloak-based authentication with JWT validation via JWKS endpoint',
      'Automatic user provisioning on first login with idempotent database sync',
    ],
  },
  {
    id: "evaluation-system",
    title: "Faculty Evaluation System",
    tagline: "Role-based evaluation platform with dynamic questionnaires",
    description:
      "A fullstack evaluation system that allows administrators to manage academic years, define evaluation criteria, and deploy questionnaires, while faculty and staff interact with role-based interfaces. Focused on dynamic form handling, role-based routing, and consistent state management.",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Keycloak",
      "MUI"
    ],
    year: 2026,
    deployed: false,
    highlights: [
      "Implemented role-based access control using Keycloak (Admin, Faculty, Staff)",
      "Built dynamic questionnaire system with structured answer mapping",
      "Handled complex form state using React Hook Form with default value synchronization",
      "Developed protected routing system based on user roles",
      "Implemented global academic year context for consistent data filtering",
      "Integrated automatic user provisioning on first login",
      "Structured frontend using modular components with MUI and React context"
    ],
  },
  {
    id: 'smart-gym-access',
    title: 'Smart Gym Access & Session Management System',
    tagline: 'Tap-to-enter NFC gym access with credit-based session tracking',
    description:
      'A full-stack system that replaces a gym\'s manual logbook with a tap-to-enter experience: members tap an NFC card at an ESP32 kiosk, and the backend instantly checks membership, logs the visit, deducts a session credit, and returns the remaining balance — all in one tap. Staff manage members, memberships, cards, and reporting from a secure Keycloak-protected React dashboard.',
    tags: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Keycloak', 'React', 'ESP32'],
    year: 2026,
    deployed: false,
    highlights: [
      'IoT + web integration: custom ESP32 NFC kiosk firmware talking to a REST backend that owns every decision — the hardware is a pure input device',
      'Audit-grade data model: immutable attendance log and a credit-transaction ledger (balance always reconcilable, soft-delete via status enums, no hard deletes)',
      'Two isolated auth mechanisms: Keycloak JWKS bearer tokens (RS256) for the dashboard and hashed per-device API keys for kiosks — never mixed',
      'Transactional tap flow: validity → duplicate-scan cooldown → attendance → credit deduction, executed atomically in a single Prisma transaction',
      'Production-minded backend: TypeScript strict mode, centralized error handling, a consistent response envelope, config-driven values, and rate limiting on sensitive endpoints',
      'Modern React dashboard: feature-first structure with TanStack Query, React Hook Form + Zod, shadcn/ui, and Recharts for attendance trends and peak-hour analytics',
    ],
  }
]
