# AGENTS.md

## Project

Personal portfolio site for Tomas G. — Astro 7, static, Tailwind CSS, no UI framework.
Live at https://tomascgarcia.github.io/

**Before any task, read [`docs/PROJECT.md`](docs/PROJECT.md).** It holds the goals,
audience, site map, content model, visual direction and the decision log.

## Commands

- Dev: `astro dev --background` (stop: `astro dev stop` · logs: `astro dev logs`)
- Build: `astro build` · Preview: `astro preview`

## Git workflow

- `main` only accepts PRs from `develop`. `develop` only accepts PRs from feature branches.
- Never commit or push directly to `main` or `develop`. Work on `feat/`, `fix/`, `docs/` or `chore/` branches.
- Only Tomas approves and merges PRs. Do not merge.

## Rules

- If a decision changes, update `docs/PROJECT.md` (append to the decision log).
- Do not add dependencies or a UI framework without asking.
- Ship zero client-side JS unless a section explicitly needs it.
- Project and decision data go in content collections, not hardcoded in pages.
- Copy and UI strings must be translatable (EN default, ES mirror). No hardcoded English in components.

## References

- Astro docs: https://docs.astro.build
