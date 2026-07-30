import type { ProjectImage } from './projects'

/**
 * Build-time scan of every image under `src/assets/projects/<project-id>/`.
 * Drop any number of files into a project's folder and they show up
 * automatically — no code or data edits required.
 *
 *   src/assets/projects/camis/01-dashboard.png  →  gallery, caption "Dashboard"
 *   src/assets/projects/camis/cover.png         →  card thumbnail (optional)
 */
const modules = import.meta.glob<string>(
  '../assets/projects/*/*.{png,jpg,jpeg,webp,avif,gif}',
  { eager: true, query: '?url', import: 'default' },
)

export interface ProjectAssets {
  cover?: string
  screenshots: ProjectImage[]
}

/** "01-approval-workflow.png" → "Approval workflow" (undefined if only a number). */
function toCaption(filename: string): string | undefined {
  const cleaned = filename
    .replace(/\.[^.]+$/, '') // strip extension
    .replace(/^\d+[-_.\s]*/, '') // strip leading order prefix ("01-", "02_", …)
    .replace(/[-_]+/g, ' ') // separators → spaces
    .trim()
  if (!cleaned) return undefined
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
}

// Group files by project id (the folder name), sorted naturally by filename.
const byProject = new Map<string, { name: string; url: string }[]>()

for (const path in modules) {
  const match = path.match(/\/projects\/([^/]+)\/([^/]+)$/)
  if (!match) continue
  const [, id, name] = match
  const list = byProject.get(id) ?? []
  list.push({ name, url: modules[path] })
  byProject.set(id, list)
}

for (const list of byProject.values()) {
  list.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
}

export function getProjectImages(projectId: string): ProjectAssets {
  const list = byProject.get(projectId) ?? []
  // A file literally named "cover.*" becomes the card thumbnail and is kept out
  // of the gallery. Otherwise the first image doubles as the cover.
  const coverEntry = list.find((f) => /^cover\./i.test(f.name))
  const cover = coverEntry?.url ?? list[0]?.url
  const screenshots: ProjectImage[] = list
    .filter((f) => f !== coverEntry)
    .map((f) => ({ src: f.url, caption: toCaption(f.name) }))
  return { cover, screenshots }
}
