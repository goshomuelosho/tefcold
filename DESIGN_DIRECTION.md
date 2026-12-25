# TEFCOLD BG visual direction

The three approved desktop references share a 16:9 frame. The proportions below
are approximate guides for that frame. Mobile layouts and interaction details
are recommendations. Exact fonts, brand colours and logo variants need brand
source files.

## Shared navigation and copy

Keep the logo at left, Продукти / За нас / Контакти centred, and BG / EN,
search and shopping bag at right. Allow roughly 4% side margins. Use white
controls over the Arctic and supermarket scenes and black on a solid off-white
catalogue header. The references vary in logo treatment, including a serif
BULGARIA signature in the supermarket. Use authorised artwork consistently
unless the brand guide explicitly allows those variants.

Each reference shows “Професионално охлаждане” on two lines and “Виж продуктите ↗”.
Keep text and controls live and localisable. Treat these as separate page
contexts, avoiding three repeated promotional banners on the homepage.

## A · Arctic — homepage hero

The central axis runs from a dark starry sky through a front-facing black
glass-door drinks cooler to its reflection. Saturated bottles and cans stand
out against blue ice, navy shadows and turquoise northern lights.

1. Fill the viewport with ice cliffs framing an open centre. The reflective
   ice begins about 62% down the frame. Let the aurora sweep towards the
   upper right, clear of the white navigation.
2. Place heavy white TEFCOLD capitals across roughly 87% of the width, from
   32% to 55% of frame height. The cooler obscures the middle letters. Keep
   this decorative lettering separate from the accessible heading.
3. Centre the illuminated cooler at roughly 68% of frame height, with its top
   near 15% and feet near 83%. Align its contact shadow and fading reflection
   with the base as slides change. Keep subtle mist near the ice.
4. Anchor bold white sans-serif copy and a slightly rounded white rectangular
   button at lower left. Keep the two-digit counter (01 / 03) and outlined
   circular arrows at lower right. Preserve the open space around the cooler.

On mobile, use a portrait crop and place copy and controls beneath the product
when necessary. Keep the first product visible on first paint. Support buttons,
keyboard and optional swipe without blocking vertical scroll. Announce the
selected model and update its reflection and counter together. Keep the
catalogue action stable.

## B · Scandinavian — catalogue and shopping

The catalogue opens with three horizontal bands. The light header occupies
about 9% of the frame, the showroom 72% and the white category strip 19%.

- Use warm concrete, diagonal daylight from the left and a brushed stainless
  double-door cabinet on the right. Keep the full appliance and feet visible.
  Leave the centre-left wall clear for oversized, tightly spaced black sans-serif
  type starting about 11% from the left. Use a vivid blue rectangular button
  with white text. Reserve blue for emphasis and active states.
- Divide the strip into three equal links with fine grey vertical rules.
  Pair thin black technical drawings with bold labels in this order — Витрини
  (display case), Фризери (chest freezer), Хладилници (upright refrigerator).
  On mobile, stack the links and keep the labels visible. Move copy off the
  photograph if it would obscure the cabinet.
- Continue into a white shopping grid with generous spacing. Filters and
  comparison come from the brief and sit beyond the illustrated frame.

**Proposed layout** — Carry the hero product into the catalogue using the same
model identifier. Use aligned product baselines and consistent image frames so
buyers can scan model names, dimensions and capacity. Keep backgrounds neutral
and reserve accent colour for actions and selection. Use Bulgarian Cyrillic
letterforms and tabular numerals for specifications.

Place category navigation and result count above the grid. Use a filter sidebar
on wide screens and a labelled drawer on small screens. Keep applied filters
visible and removable. Preserve the selection when a buyer opens a product and
returns. Compare products in rows with shared units and persistent model labels.
On mobile keep row labels visible as columns scroll. Avoid decorative animation
during filtering or comparison.

## C · Cinematic — business solutions

**Approved** — Switch between supermarkets, restaurants, bars, hotels and ice
cream shops through animated environments with clickable product hotspots.

The supermarket fills the frame. Copper pendant lamps, vertical timber,
foreground produce and warm floor reflections lead the eye towards a long
bank of cool, brightly lit glass cases on the right. Preserve a dark area
on the left for an ivory high-contrast serif headline and a white pill
button with black sans-serif text. Keep this editorial serif treatment
local to business solutions.

Place white outlined plus buttons over the cabinets. The two examples sit
near (53%, 47%) and (87%, 52%) measured from the top left. Recheck against
the final photo. Give each a descriptive accessible name and a touch target
of at least 44 × 44 CSS pixels.

Anchor venue navigation along the bottom over a thin horizontal rule, with
a heavier white segment under the current venue. The reference shows Магазин,
Ресторант and Бар. Extend the selector to Хотел and Сладоледен салон from
the brief, allowing horizontal scrolling on small screens.

**Interaction recommendation** — Each
hotspot opens a product summary with the same model and link as the catalogue.
Provide an equivalent product list below the image for keyboard and touch users.
Return focus to the trigger when a summary closes. Never require hover.

Map hotspots to each source crop using relative coordinates. Check that they
remain on the correct appliances at each breakpoint. If the mobile crop removes
an appliance, retain its list entry. Keep the current scene visible until the next
one loads, then crossfade. Avoid placing labels over busy details.

## Motion and performance

- Use GSAP with @gsap/react for the hero timeline and scroll effects. Ease the
  lettering and product into position without delaying the main image. Let
  normal scrolling move the scene away without trapping or pinning the user.
- On fine pointers only, ease background and foreground at different depths.
  Start with 4–12 px of travel and reset on pointer exit. Use transforms and
  opacity, update once per animation frame and clean up on unmount.
- Use Motion for discrete interface transitions such as drawers and summaries.
  Give each animated property a single owner. Use Lucide icons with accessible
  button names and visible focus indicators.
- Provide a pause control for continuous effects. With reduced motion, show
  the final still, disable parallax and loops, and switch products and venues
  immediately. Pause work offscreen and in hidden tabs.
- Serve responsive images with reserved dimensions. Prioritise the first
  visible hero image, defer other slides and venues, and skip motion media
  on constrained connections. Keep static markup in Server Components.
- Check mobile LCP, INP and CLS, keyboard access, contrast, zoom, reduced motion
  and touch scrolling before release. Verify that controls work without effects.

See [ASSETS.md](./ASSETS.md) for source requirements, export sizes and paths.
