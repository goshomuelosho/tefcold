# TEFCOLD Bulgaria development guidelines

- Read this file before every development task. Check [PROJECT_STATUS.md](./PROJECT_STATUS.md) for current scope and decisions.
- Follow [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md) for visual and interaction work. Check [ASSETS.md](./ASSETS.md) before sourcing or exporting media.
- Follow the architecture in [README.md](./README.md). Extend working components where practical and preserve their existing behaviour.
- Use the existing stack first. Add a dependency only when it solves a concrete need that the project does not already cover.
- Prioritise mobile performance and Core Web Vitals. Limit client JavaScript, reserve space for media and keep the main content quick to load and responsive to input.
- Respect `prefers-reduced-motion`. Keep content and controls usable without animation. Prefer transforms and opacity, and clean up animation effects on unmount.
- After each completed phase, update `PROJECT_STATUS.md` with the date, work completed, verification results, important decisions and upcoming tasks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
