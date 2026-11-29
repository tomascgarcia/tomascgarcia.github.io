# Portfolio — Tomas G.

> Single source of truth for this project. Read it before touching code.
> When a decision changes, **append** to the Decision Log — never silently rewrite history.
>
> Last updated: 2026-11-29

## 1. What this is

Personal portfolio site for Tomas G., live at <https://tomascgarcia.github.io/>.
A static Astro 7 site styled with Tailwind CSS, deployed to GitHub Pages.

It is a **single-page site**: everything lives on `/` as anchor-linked sections.
The only expected exception in the future is a blog, which would need its own pages.

Today the site is a placeholder: a looping video (Snoopy, "under construction").
**The video is temporary and will be removed** once the real content ships.

## 2. Audience and goals

Audience: **recruiters, potential clients, and peers**.

The site must, in this order:

1. Say who I am and what I do in under 10 seconds.
2. Show real work: projects with a live demo and a repository link.
3. Prove how I think: engineering decisions with problem, options, trade-off, outcome.
4. Make it trivial to reach me or download my CV.

Non-goals for now: blog, CMS, user accounts, contact form backend.

## 3. Structure

**Single page.** Everything lives on `/` as anchor-linked sections. There are no
per-section routes: work, experience, about and contact are `#work`,
`#experience`, `#about`, `#contact`.

| Route             | Page                          | Status              |
| ----------------- | ----------------------------- | ------------------- |
| `/`               | Home — every section          | Placeholder (video) |
| `/es/`            | Spanish mirror of `/`         | Planned             |
| `/blog`           | Blog index                    | Future, not decided |
| `/blog/[slug]`    | Blog post                     | Future, not decided |

### Why single page

The site has little content and one job: present work and make contact easy.
A single page keeps the whole pitch scannable in one scroll and avoids empty
routes. Sections are navigable by anchor from the header.

### Projects are cards, not pages

Each project is a card in the `#work` section with a cover, a one-line summary
and links to the live demo and the repository. There is **no internal project
detail page** for now. If a project needs a long write-up, it becomes a
"decision" entry or, later, a blog post.


## 4. Single page sections (in order)

1. **Hero** — name, one-line positioning ("what I do"), primary CTA to `#work`.
2. **Selected work** — 3-4 featured project cards with demo + repo links.
3. **Experience** — enterprise projects described by role, problem and impact.
4. **About** — short bio, LinkedIn, CV download.
5. **Decisions** — 2-3 technical decisions, each with problem, options, trade-off, outcome.
6. **Contact** — social links + CV download. Email form later.
7. **Footer** — language switch, socials, copyright.

Header is fixed and links to each anchor; it is the only navigation.

### Why an Experience section

Most of my work has been on **enterprise projects whose code I do not own and
cannot show**. Until there are public projects, Experience is the primary proof
of work. Each entry describes the product, my role, the decisions I made and the
outcome — no screenshots, no repo, no demo. A short "internal project" note makes
the confidentiality explicit instead of looking like missing content.

**One entry per project, not per company.** A single employer can host several
projects worth showing, and each one has its own problem, decisions and outcome.
The company is an attribute of the entry, not the unit of the timeline.

## 5. Content model

Content lives in `src/content/` as Astro content collections (Markdown/MDX),
never hardcoded in pages.

### `projects`

```yaml
# src/content/projects/<slug>.md
title: "Project name"
year: 2026
role: "Full-stack"
summary: "One sentence shown on the card."
stack: [Astro, TypeScript, PostgreSQL]
cover: "../../assets/projects/<slug>/cover.webp"
demoUrl: "https://..."
repoUrl: "https://github.com/..."
featured: true
order: 1
```

### `experience`

Enterprise work. One entry **per project**. No demo or repo links: describe the
work instead.

```yaml
# src/content/experience/<project-slug>.md
project: "Internal logistics platform"
company: "Employer or client"
role: "Backend Engineer"
period: "2023 — 2024"
location: "Remote" # optional
summary: "What the product was, who used it, and what I owned."
highlights:
  - "Shipped X that did Y, measured by Z."
  - "Led the migration from A to B, cutting C."
stack: [TypeScript, React, PostgreSQL]
confidential: true # default; renders the "code not public" note
order: 1
```

- `project` is the title of the entry; `company` is secondary context.
- Two projects at the same company are two separate entries.
- Ordering is by `order`, not by date, so the timeline can be curated.

`src/content/experience/_template.md` is the copy-paste template; files starting
with `_` are ignored by the loader.

### `decisions`

```yaml
# src/content/decisions/<slug>.md
title: "Static site over SSR"
date: 2026-11-29
project: "<project-slug>" # optional
problem: "One paragraph: the situation and constraint."
options: ["Option A", "Option B"]
decision: "What I chose, in one sentence."
tradeoffs: "What I gave up."
outcome: "What happened."
```

### `about` / site data

Name, role, location, short and long bio, LinkedIn, GitHub, email, CV file.
Keep it in a single typed file (e.g. `src/data/site.ts`) so both locales share
the same source.

## 6. Visual direction

**Not decided yet** — visual references are still being collected.

Constraints the design must respect:

- Content first: work and writing lead, decoration follows.
- Fast and quiet: no heavy animation that blocks scroll or delays first paint.
- No "generic template" look (corporate blue, stock hero, three-column icons).
- Dark and light mode, both readable.

Anti-references (explicitly avoid):

- Autoplaying media with sound.
- Full-screen video as the whole site.
- Scroll-jacking, parallax that hides content.

Pending: palette, typography, spacing scale, motion rules.

## 7. Stack and technical decisions

| Area          | Choice                                                    |
| ------------- | --------------------------------------------------------- |
| Framework     | Astro 7.4.13, static output                               |
| Styling       | Tailwind CSS v4 (via `@tailwindcss/vite`)                 |
| Content       | Astro content collections (glob loader), Markdown/MDX     |
| Language      | TypeScript (strict)                                       |
| UI framework  | None. Zero client-side JS unless a section needs it       |
| Node          | 22 (matches CI)                                           |
| Hosting       | GitHub Pages, static                                      |

Notes:

- Tailwind v4 is installed and wired through `@tailwindcss/vite` in
  `astro.config.mjs`; the entry point is `src/styles/global.css`.
- Design tokens (colors, type, spacing) belong in `global.css` under `@theme`,
  not scattered across components.

## 8. Internationalization

- Bilingual: **English is the default**, Spanish is the mirror.
- Astro built-in i18n routing: `defaultLocale: "en"`, `locales: ["en", "es"]`,
  `prefixDefaultLocale: false` → `/` is EN, `/es/` is ES.
- Every section must exist in both languages: `/` (EN) and `/es/` (ES). The
  language switch preserves the current path and anchor.
- Content: one entry per locale (`<slug>.md` and `<slug>.es.md`) or a `locale`
  field — decide when the first collection is created, then log it.

### Future: automatic language detection

Wanted: pick the language from the visitor's location/IP.

Trade-off to remember: GitHub Pages is **static**, so there is no server-side
geolocation. Options, in order of cost:

1. **Client-side** `navigator.language` redirect — no infra, but it is browser
   language, not IP.
2. **Edge function** (Cloudflare Worker with `request.cf.country`) in front of
   Pages — real geo, but requires moving DNS/proxy to Cloudflare.
3. **Move hosting** to Netlify/Vercel edge middleware — geo built in, but a
   platform migration.

Do not implement until the bilingual site is stable.

## 9. Deployment and Git workflow

- Repository: `tomascgarcia/tomascgarcia.github.io`, GitHub Pages.
- Deploy: `.github/workflows/deploy.yml` runs on push to `main` (Node 22,
  `npm ci`, `astro build`, upload `dist/`). Also `workflow_dispatch`.
- **`main` is protected**: only accepts PRs from `develop`.
- **`develop` is protected**: only accepts PRs from feature branches.
- **Only Tomas approves and merges PRs.**
- Agents and contributors never commit or push directly to `main` or `develop`.
- Branch names: `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `chore/<topic>`.

Flow: `feature/*` → PR → `develop` → PR → `main` → deploy.

## 10. Conventions for agents

- Read this file before any task. Update it when a decision changes.
- Do not add dependencies or a UI framework without asking.
- Prefer content collections over hardcoded page data.
- Keep components small and colocated: `src/components/`, `src/layouts/`,
  `src/pages/`, `src/content/`, `src/data/`, `src/styles/`.
- Copy and UI strings must be translatable — no hardcoded English inside
  components.
- Accessibility is not optional: semantic HTML, focus states, contrast, alt text.

### Adding a project

1. Create `src/content/projects/<slug>.md` with the frontmatter above.
2. Put images in `src/assets/projects/<slug>/` and reference them relatively.
3. Set `featured: true` and an `order` if it should appear in `#work`.
4. Add the Spanish version `<slug>.es.md`.
5. Run `astro build` and check the card in both locales.

### Adding an experience entry

1. Copy `src/content/experience/_template.md` to `<project-slug>.md` (no leading underscore).
2. Fill in project, company, role, period, summary, highlights and stack.
3. Lead with the problem and the outcome, not a task list. One highlight per result.
4. Add the Spanish version `<project-slug>.es.md`.

### Adding a decision

1. Create `src/content/decisions/<slug>.md` with the frontmatter above.
2. Write it as problem → options → decision → trade-off → outcome. No fluff.
3. Add the Spanish version `<slug>.es.md`.

## 11. Decision log

| Date       | Decision                                   | Why                                                         |
| ---------- | ------------------------------------------ | ----------------------------------------------------------- |
| 2026-11-29 | Static site, no SSR                        | Content changes rarely; static is faster and free to host.  |
| 2026-11-29 | Single-page site                            | Little content; one scroll tells the whole story.           |
| 2026-11-29 | Tailwind CSS v4 for styling                | Fast iteration and one shared token set.                    |
| 2026-11-29 | English default, Spanish mirror            | Recruiters and clients are international-first.             |
| 2026-11-29 | Remove the placeholder video               | Replaced by real sections; video was temporary.             |
| 2026-11-29 | No blog for now                            | Not needed to reach the audience; scope control.            |
| 2026-11-29 | "Decisions" as a first-class section       | Shows engineering judgment, not just finished screens.      |
| 2026-11-29 | Experience section for confidential work   | Enterprise code is private; describe impact, not screenshots. |
| 2026-11-29 | Experience entries are per project         | One employer can host several projects worth showing.        |

## 12. Backlog

- [x] Install and configure Tailwind CSS v4
- [ ] Base layout, header with anchor nav, footer, language switch
- [ ] i18n routing (EN/ES) and translation strategy
- [ ] `projects` collection + `#work` cards (demo + repo links)
- [ ] `experience` collection + `#experience` section (content pending)
- [ ] `decisions` collection + `#decisions` section
- [ ] `#about` with bio, LinkedIn, CV download
- [ ] `#contact` with social links + CV download
- [ ] CV as a PDF, versioned in the repo
- [ ] Visual direction: palette, type, motion
- [ ] Remove the placeholder video and `public/media/Video.mp4`
- [ ] Contact form by email (external service, see open questions)
- [ ] Automatic language detection (see §8)

## 13. Open questions

- Visual direction: palette, typography, motion — no references chosen yet.
- Project list: which projects to feature first (none started yet).
- Experience: how many projects to include, and how to order them.
- CV: single PDF per language, or one bilingual PDF?
- Custom domain, or stay on `tomascgarcia.github.io`?
- Contact form provider: Formspree, Web3Forms, Resend, or a serverless function?
- Decisions section: does every entry need a code snippet, or prose only?

## 14. References

- Astro docs: <https://docs.astro.build>
- Routing: <https://docs.astro.build/en/guides/routing/>
- Components: <https://docs.astro.build/en/basics/astro-components/>
- Content collections: <https://docs.astro.build/en/guides/content-collections/>
- Styling / Tailwind: <https://docs.astro.build/en/guides/styling/>
- Internationalization: <https://docs.astro.build/en/guides/internationalization/>
- GitHub Pages deploy: <https://docs.astro.build/en/guides/deploy/github/>
