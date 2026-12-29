# TEFCOLD Bulgaria project status

Last updated 28 December 2026

## Current scope

Phase 5 adds an interactive architectural showroom above the local catalogue at `/products`.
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

### Phase 3 · Responsive hero and motion audit · 25 December 2026

- Preserved the desktop composition. Portrait layouts reserve room for the
  Bulgarian heading and CTA before sizing the centred cabinet. The layout
  uses the small viewport height and allows for the bottom safe area.
- Increased mobile navigation targets to at least 44 × 44 CSS pixels.
  Verified menu links, immediate reopening, Escape, focus return, language
  switching, search, bag and dismissal when resizing to desktop.
- The cabinet and both reflections share one responsive image request.
  Combined hero image transfers fell from 775 KB to 469–532 KB in the
  emulated mobile tests. Desktop retains the original WebP.
- Captured Chromium production screenshots at 1920 × 1080, 1440 × 900,
  1280 × 720, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844, 375 × 812
  and 360 × 800. No horizontal overflow, clipped cabinet, collisions or
  layout shifts were observed. Also checked shorter viewports and rotation.
- The opaque cabinet now reveals from bottom to top starting at 0.65 s
  over 1.1 s. Verified one entrance and no flash across 14 production
  loads covering cold, normal, hard and network-throttled refreshes.
  Checked pause, touch parallax suppression, reduced motion, script and
  decode fallbacks, and pointer listener cleanup in development.
- Lint, type checking and production build passed. Mobile results are
  based on Chromium emulation. Physical device checks remain pending.

### Phase 3 · Final phone and tablet refinements · 25 December 2026

- Below 768 px, moved BG / EN into the menu, exposed more of the lettering
  and increased bottom spacing with a safe-area allowance. At 390 × 844,
  cabinet height fell from 548 to 521 px and CTA clearance rose to 38 px.
- At 768–1024 px, increased CTA padding and type size and spaced the navigation
  controls. Desktop styles and the animation timeline remain unchanged.
- Chromium checks passed at 360, 375, 390, 430, 767, 768, 921, 1024 and
  1440 px wide, including language switching and 44 px touch targets.
  Lint, type checks and production build passed. Physical safe-area testing
  remains the next mobile check.

### Phase 3 · Interactive hero carousel · 25 December 2026

- Added Frozen Mountains and Wine Cellar alongside Arctic. Kept all four
  original PNGs in the project root and exported WebPs to `public/images/hero/`
  at quality 90 for backgrounds and 95 for products. Verified matching
  dimensions and identical alpha channels.
- Load additional scenes after the Arctic entrance and decode before switching.
  One-second GSAP transitions coordinate the backdrop, product, heading and
  counter. Navigation remains stationary. Slides loop manually without autoplay.
- Chromium passed both directions across all slides at 1920 × 1080, 1440 × 900,
  1024 × 768, 768 × 1024, 390 × 844 and 360 × 800. Checked rapid clicks,
  keyboard, emulated swipes, BG/EN and reduced motion. Lint, type checks and
  production build passed. Physical device checks remain pending.

### Phase 4 · Business solutions · 25 December 2026

- Added five bilingual environments and 14 category hotspots below the hero.
  Preserved the root PNG files and exported five WebPs. Images load on demand.
  The selector, crossfades and hotspot reveals respect reduced motion.
- Verified all previews at 1440 × 900 and 390 × 844 in Chromium. Tested hover,
  Escape, outside dismissal, mobile sheets, swiping, language changes and
  reduced motion. Checked pastry hotspot positions after resizing across six
  desktop, tablet and phone sizes. Lint, type checks and production build passed.
- Keep previews informational until verified category routes are available.
  Check the mobile interaction on physical devices before release.

### Phase 5 · Catalogue foundation · 27 December 2026

- Connected homepage product links and search to a bilingual catalogue with
  category navigation, sidebar and drawer filters, sorting, product details
  and side-by-side comparison.
- Recorded 18 models in six categories from [TEFCOLD BG](https://tefcoldbg.com/products)
  with individual source links and optimized WebP photos. Prices are a static
  snapshot in euro cents excluding VAT. No live inventory or checkout.
- Lint, type checking and production build passed. Chromium confirmed 4/3/2
  columns at 1440, 1190, 768, 390 and 360 px without page overflow. Tested
  filters, sorting, details, comparison, English search and homepage links.

### Phase 5 · Arctic catalogue redesign · 27 December 2026

- Reused the homepage landscape and transparent navigation on `/products`.
  Added pausable motion, swipeable photo categories, a live count, collapsible
  desktop filters and animated product cards. Retained the mobile drawer.
- Verified lint, types and production build. Chromium checks passed at 1440,
  1190, 768, 390 and 360 px, including filtering, sorting, details, comparison,
  English search and reduced motion. Next, check touch scrolling on devices.

### Catalogue panorama · 27 December 2026

- Preserved `panorama.png` and exported a full-resolution WebP for `/products`.
  Centred the heading and framed the right glacier on narrow banners.
- Chromium verified centred layout at 390, 768, 1440 and 1920 px, pointer
  parallax and reduced motion. Next, check the crop on physical phones.

### Catalogue showroom · 28 December 2026

- Replaced the Arctic catalogue banner with three independently positioned
  cabinets, bilingual categories, model callouts, swipe and seven-second
  rotation. Preserved the 18 catalogue records and homepage.
- Checked all three positions in Chromium at 1920×1080, 1440×900, 1024×1366
  and 430×932. Fixed a transform offset on repeated selections. Verified
  autoplay, hover pause, looping, rapid clicks, touch swipe, reduced-motion
  controls, filters, sorting, details, comparison, English search and links.
  Lint, type checks and production build passed.
- Next, verify on physical touch devices and confirm catalogue records for
  the three featured models before adding any product-specific links.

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

- Check browser bar transitions and safe areas on iOS Safari and Android Chrome.
- Confirm official logo artwork, portrait landscape crop and remaining
  product cut-outs.
- Confirm full catalogue coverage and a price refresh process before launch.
- Review business information and shopping flows before building those features.
- Replace temporary storefront destinations when local routes are available.
