# TEFCOLD Bulgaria project status

Last updated 24 December 2026

## Current scope

Phase 3 covers the design system, navigation and Arctic hero only.
Remaining sections, deployment, database connections and GitHub pushes
remain on hold.

## Completed phases

### Project setup and verification · 24 December 2026

- Configured Next.js 16.5.3 with App Router, strict TypeScript, Tailwind CSS,
  ESLint and npm. Created the [project directories](./README.md#project-structure)
  and installed the requested animation, icon and styling libraries.
- Verified lint, type checking and the production build. The local server
  returned HTTP 200. The heading and centring styles were checked in HTML
  and CSS. Browser preview was unavailable during setup.
- Confirmed that local `main` points to initial commit `099bc98`. Git integrity
  checks passed. Ignore rules cover dependencies, generated output, local
  configuration and environment secrets.

### Development guidelines · 24 December 2026

- Recorded the [development guidelines](./AGENTS.md) and established this
  phase log. Left application code and dependencies unchanged.

### Asset directories · 24 December 2026

- Created `design-references/` with `websites/`, `animations/` and
  `inspiration/` outside the public directory. Left the original
  `design/references/` intact. Use `design-references/` for new material.
- Added `hero/`, `products/`, `categories/`, `brand/` and `backgrounds/` under
  `public/images/`, plus `public/models/`. Reused `public/videos/` and
  `public/fonts/`.
- Verified all 12 requested directories and confirmed Git recognises the
  11 leaf directories through their `.gitkeep` files. No media or website
  sections were added.

### Phase 2 · Visual direction and asset planning · 24 December 2026

- Documented the approved written brief in [DESIGN_DIRECTION.md](./DESIGN_DIRECTION.md).
  Arctic leads the homepage, Scandinavian guides shopping and Cinematic covers
  business solutions. Reviewed the supplied desktop boards and updated both
  guides with the hero layering, showroom category illustrations and bottom
  venue selector. Mobile layouts remain recommendations. No implementation
  changes were made.
- Created [ASSETS.md](./ASSETS.md) and linked both documents from the development
  guidelines. All requested asset directories already existed.
- Verified GSAP 3.15.1, @gsap/react 2.1.2, Motion 15.0.3 and Lucide React 1.96.0.
  Lint and type checking passed. No application or dependency changes were needed.

### Arctic desktop background · 24 December 2026

- Exported [arctic-wide.webp](./public/images/hero/arctic-wide.webp) at quality 90.
  Verified decoding at the original 1672 × 941 resolution and confirmed the
  source PNG remained byte-for-byte unchanged. File size fell by 87.5%.

### Arctic hero refrigerator · 24 December 2026

- Saved the [official refrigerator](./public/images/hero/hero-fridge.webp)
  directly from TEFCOLD without resizing or re-encoding. Verified the
  735 × 1800 WebP contains fully and partially transparent pixels.
- Confirmed both the refrigerator and 1672 × 941 Arctic background decode
  successfully. Homepage implementation remains on hold.

### Phase 3 · Arctic homepage hero · 24 December 2026

- Added design tokens, local Manrope Latin and Cyrillic fonts, a custom SVG
  wordmark, transparent navigation, BG/EN switching and mobile menu.
- Layered the verified `arctic-wide.webp` and angled `hero-fridge.webp`
  with a contact shadow and reflection. The slide count and controls stay
  hidden until a second real product is available.
- Added GSAP entrance, hover and fine-pointer effects. Mist and aurora
  movement settle within five seconds. Reduced motion skips the timeline.
- Reviewed Chromium renders at 1920 × 1080, 1440 × 900 and 390 × 844,
  plus seven other sizes. Refined mobile lettering, contrast and short-screen
  spacing. Verified language switching, dialog dismissal, parallax and reduced
  motion. Lint, type checking and production build passed.
- Links and the search form temporarily target the existing storefront.
  Search result filtering there remains unverified. The bag shows a local
  empty state. No checkout or basket integration was added.

### Phase 3 · Hero positioning refinement · 24 December 2026

- Separated CSS positioning, entrance and pointer movement. The cabinet
  bounds exclude 152 transparent rows above and 183 below the product.
- Used local Montserrat 900 for the hero lettering, retained Manrope for
  the interface and refined the logo, lighting, contact shadow and reflection.
- Inspected settled Chromium screenshots at 1920 × 1080, 1440 × 900,
  1280 × 1024, 1024 × 820, 768 × 1024 and 390 × 844. The fridge occupies
  69.5% of landscape height with 15.5% below it. Portrait uses 68% with
  19% below for the heading and button. Checked pointer movement, reduced
  motion, horizontal overflow, lint, type checking and production build.

### Phase 3 · Front-facing Arctic hero · 24 December 2026

- Exported the supplied illustration as `hero-fridge-v2.webp` at quality 95.
  The alpha channel matches the PNG exactly. Retained both original files.
  Use the new illustration exclusively in the hero, without a catalogue SKU.
- Centred the visible cabinet using its 669 × 2009 bounds at 50% alpha.
  Updated the reflection, contact shadow, edge light, atmospheric movement,
  navigation underlines and parallax reset. Preserved the logo size.
- After entrance and resizing, Chromium measured horizontal centres of
  960, 720, 640 and 195 px (within 0.02 px) at 1920 × 1080, 1440 × 900,
  1280 × 1024 and 390 × 844. Height was 68% throughout. Desktop lettering
  sits at 44% with 15% of the viewport below the fridge. The portrait layout
  keeps lettering near the top and 19% below the fridge for copy and controls.
- Reviewed all four screenshots. Pointer exit, touch, reduced motion,
  lint, type checking and production build checks passed.

### Phase 3 · Arctic motion refinement · 24 December 2026

- Coordinated the entrance in 1.77 seconds. The background, navigation,
  masked lettering, 40 px cabinet rise, ground effects and copy start at
  0, 0.2, 0.4, 0.6, 0.9 and 1 second respectively.
- Kept the approved layout. The aurora, mist and glass highlight settle
  within 4.9 seconds. Desktop parallax uses 12, 8 and 5 px limits and
  returns to centre. Touch and reduced motion skip parallax.
- Verified the production build in local Chromium at 1440 × 900 and
  390 × 844 with touch emulation. The final runs recorded zero layout
  shift and no long tasks. Checked keyboard focus, hover, pointer exit,
  reduced motion and content visibility with JavaScript disabled.
- Lint, type checking and production build passed. No dependencies added.

### Phase 3 · Continuous Arctic motion · 24 December 2026

- Kept the approved layout and assets. The opaque cabinet rises 18 px
  from 94% scale. Its reflection follows the same transform and fades
  between two blur levels. One glass sweep follows the entrance.
- The landscape alternates between 1.02 and 1.06 scale over 25 seconds
  each way. Aurora and mist move independently. Continuous effects pause
  offscreen, in hidden tabs or via the keyboard-accessible pause control.
  Reduced motion skips the animations. Parallax is disabled on touch.
- Verified the production build at 1440 × 900 and 390 × 844 (touch emulation).
  Chromium recorded full cabinet opacity, one sweep, zero layout shift
  and no long tasks. Checked pause, resume, recentering and reduced motion.
  Lint, type checking and production build passed.

### Phase 3 · Refresh timing fix · 24 December 2026

- CSS hides the server-rendered hero before hydration when scripting and
  motion are enabled. The static view appears immediately with JavaScript
  disabled or reduced motion, and after five seconds if the bundle fails.
- Wait for both critical images to decode, with a three-second timeout.
  The opaque refrigerator becomes visible at 0.7 seconds. Ground effects
  follow at 1 second, copy at 1.2 seconds and completion at 1.8 seconds.
- Chromium checks at 1440 × 900 and 390 × 844 covered 28 development and
  production loads including normal, cache-disabled and throttled refreshes.
  Each started once with no pre-entrance flash or hydration errors. Verified
  stalled decoding and script failure. Lint, types and production build passed.

## Important decisions

- Use the [existing storefront](https://www.tefcoldbg.com/) to verify business
  information, product details and functionality for the Bulgarian site.
- Keep routes in `src/app` and use `@/*` for imports from `src`. Default to
  Server Components and isolate browser interactions in Client Components.
- Keep ESLint 10 with npm overrides for the import, JSX accessibility and
  React plugins. Revisit these when their peer ranges include ESLint 10.
- Continue checking mobile Core Web Vitals, keyboard access and reduced
  motion as features are added. Local measurements exclude field data.

## Upcoming tasks

- Confirm official logo artwork, portrait landscape crop and remaining
  product cut-outs.
- Review the reference storefront and document the catalogue structure,
  business information and shopping flows before building those features.
- Replace temporary storefront destinations when local routes are available.
