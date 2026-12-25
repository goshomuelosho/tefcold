# TEFCOLD Bulgaria development guidelines

## Scope and efficiency

- Read this file before every development task. Check [PROJECT_STATUS.md](./PROJECT_STATUS.md) for current scope and decisions.
- Minimise context and token use. Read only relevant files and sections. Reuse completed investigations unless new evidence warrants another look.
- Keep changes focused. Follow the architecture in [README.md](./README.md), extend working components where practical and preserve existing functionality. Avoid unrelated refactoring.
- Use the existing stack. Install dependencies only when required to meet a need the project cannot already cover.

## Design and performance

- Preserve approved designs. Follow [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md) for visual and interaction work. Check [ASSETS.md](./ASSETS.md) before sourcing or exporting media.
- Prioritise mobile performance and Core Web Vitals. Limit client JavaScript, reserve space for media and keep the main content quick to load and responsive to input.
- Respect `prefers-reduced-motion`. Keep content and controls usable without animation. Prefer transforms and opacity, and clean up animation effects on unmount.

## Verification and reporting

- Prioritise correctness over speed. Never skip checks essential to the requested change.
- Use targeted validation for minor changes. Reserve comprehensive builds and regression testing for significant changes and milestone commits. Open browser sessions and capture screenshots only when needed.
- Avoid repeated documentation rewrites. After each completed phase, update `PROJECT_STATUS.md` with the date, work completed, verification results, important decisions and upcoming tasks.
- Keep final responses concise, ideally under 100 words.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
