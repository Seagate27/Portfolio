# Project screenshots (dynamic)

Drop your system screenshots into the folder for each project. **Any number of
images** is picked up automatically at build time — no code or data edits
needed. The site scans these folders via `src/data/projectImages.ts`.

## Folder per project

Use the project's `id` (from `src/data/projects.ts`) as the folder name:

```
src/assets/projects/
├── camis/
│   ├── cover.png            ← optional: card thumbnail (kept out of the gallery)
│   ├── 01-dashboard.png     ← gallery image 1, caption "Dashboard"
│   ├── 02-approval.png      ← gallery image 2, caption "Approval"
│   └── 03-applicants.png
├── ems/
│   └── … drop images here
└── evaluation-system/
    └── … drop images here
```

Current project ids: `camis`, `ems`, `evaluation-system`.

## How ordering, covers & captions work

- **Order** — images sort by filename (natural/numeric). Prefix with numbers to
  control order: `01-…`, `02-…`, `10-…`.
- **Cover** — a file named exactly `cover.*` becomes the card thumbnail and is
  hidden from the gallery. If there's no `cover.*`, the first image is used as
  the cover (and also shown in the gallery).
- **Captions** — derived from the filename: the leading number is stripped and
  dashes/underscores become spaces. `01-approval-workflow.png` → "Approval
  workflow". A file named just `01.png` gets no caption.

## Adding a new project

1. Add the project object in `src/data/projects.ts` (with its `id`).
2. Create a folder here matching that `id`.
3. Drop images in. Done.

## Tips

- **Cover**: landscape looks best (cards use a 16:10 crop).
- **Formats**: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif`.
- Keep files reasonably sized (compress large PNGs) so pages stay fast.
- Until you add images, the UI shows a tidy "AWAITING CAPTURE" placeholder.
