# Portfolio Vercel (`portfolio_vercel`)

Personal portfolio for **Rivaldi Eka Putra** built with Next.js App Router, Tailwind CSS, MDX, and an AI portfolio assistant.

## Synchronized Content Rules

Changes to portfolio data often span multiple files. Keep every synchronized surface updated in the same change:

- **Adding, editing, or renaming a project:**
  1. Create/update `src/content/projects/<slug>.mdx` (parsed by `src/lib/projects.ts`).
  2. Place project images under `public/project/<folder>/` and reference `/project/<folder>/<file>` in frontmatter and MDX body.
  3. Update `SYSTEM_PROMPT` (`=== SELURUH PROYEK ===` and `=== TECH STACK ===` if new tech is introduced) in `src/app/api/chat/route.ts` so the AI chatbot stays accurate.
- **Updating tech stacks or skills:**
  - Keep `src/components/sections/TechStack.tsx`, `src/app/about/page.tsx`, and `=== TECH STACK ===` in `src/app/api/chat/route.ts` aligned.

## Project MDX Conventions

- **Ordering:** `getAllProjects()` in `src/lib/projects.ts` sorts projects by `date` descending (`YYYY-MM-DD`). Choose `date` intentionally when placing a project relative to existing entries.
- **Categories:** `src/components/ProjectsGrid.tsx` filters on `["AI", "IoT", "Web", "Mobile"]`. Use these exact values in `category` (string or array).
- **Frontmatter fields:** `title`, `description`, `category`, `tags`, `date`, `image`, `featured`, `githubUrl`.

## Key Pointers

- `src/content/projects/*.mdx` — Project case studies (source of truth for `/projects` and `/projects/[slug]`).
- `src/app/api/chat/route.ts` — AI assistant endpoint (`SYSTEM_PROMPT`, rate limiting, spam check, staggered multi-provider race across `freellm`, `groq`, `openrouter`, `mistral`). Avoid regex backreferences in input validation (causes Vercel 504 timeouts); use linear string scans like `hasRepeatedPhrase`.
- `src/lib/certificates.ts` & `public/certificate/` — Certificate metadata and assets.
- `src/components/Chat.tsx` & `src/components/Mascot.tsx` — Floating chat UI and reactive mascot.

## Git Conventions

- Use conventional prefixes matching repo history: `content:`, `asset:`, `style:`, `fix:`, `feat:`.

