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
    year: 2024,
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
    live: 'https://apply.lorma.edu'
  },
  {
    id: 'ems',
    title: 'Employee Management System (EMS)',
    tagline: 'Backend-focused HR system with relational data integrity and Keycloak auth',
    description:
      'A backend-focused employee management system handling employee records, movements, and approval workflows. Built on a strongly-typed TypeScript + Prisma + PostgreSQL stack with Keycloak-based JWT authentication and automatic user provisioning on first login.',
    tags: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Keycloak'],
    year: 2024,
    deployed: false,
    highlights: [
      'Relational schema designed with Prisma ORM and PostgreSQL for structured employee and workflow data',
      'Employee movement system: promotions, transfers, salary adjustments, and status changes',
      'Dynamic approval workflow engine using configurable workflow templates and steps',
      'Eliminated dual approval tracking to prevent conflicting states and improve data consistency',
      'Keycloak-based authentication with JWT validation via JWKS endpoint',
      'Automatic user provisioning on first login with idempotent database sync',
      'Modular TypeScript architecture with strong typing throughout',
    ],
  },
]
