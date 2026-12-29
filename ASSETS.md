# TEFCOLD BG asset checklist

Supply original, rights-cleared artwork at the highest available resolution.
Dimensions below are recommended export targets in pixels, width × height.
A layered master with sufficient crop room can supply both orientations.
Keep concept boards, licences and editable sources outside `public/`.
Only publish approved web exports.

## First delivery · references, brand and Arctic

| Received | Supply | Recommended size and format | Intended path |
| --- | --- | --- | --- |
| [x] | Arctic, Scandinavian showroom and cinematic supermarket desktop references reviewed in chat | 16:9 desktop compositions | Saved in `design-references/inspiration/` as [Arctic](./design-references/inspiration/arctic.png), [Scandinavian](./design-references/inspiration/scandinavian.png) and [Cinematic](./design-references/inspiration/cinematic.png) |
| [ ] | Brand guide with colours, clear space and lettering rules | Original PDF or design file | `design-references/brand-guide.pdf` |
| [ ] | Official white and black/blue logos and oversized TEFCOLD lettering. Confirm whether the serif BULGARIA variant is authorised | Scalable SVG with viewBox | `public/images/brand/{logo-white,logo-colour,wordmark}.svg` |
| [ ] | Bold geometric sans, regular UI sans and high-contrast serif for business solutions, Bulgarian Cyrillic support and web usage rights | WOFF2 variable file or one per used weight, if custom | `public/fonts/{family}-{weight}.woff2` |
| [x] | Arctic desktop background from `Pristine Arctic Nightscape with Teal Aurora.png` in the project root | 1672 × 941, WebP quality 90, 305,734 bytes | [arctic-wide.webp](./public/images/hero/arctic-wide.webp) |
| [ ] | Arctic portrait crop with the centre clear for the refrigerator | 1440 × 2560 recommended, WebP | `public/images/hero/arctic-tall.webp` |
| [x] | Homepage-only marketing illustration, no catalogue SKU | 743 × 2116, WebP quality 95, 469,460 bytes, original alpha preserved | [Source PNG](./public/images/hero/hero-fridge-v2.png) · [Hero WebP](./public/images/hero/hero-fridge-v2.webp) |
| [x] | Archived angled refrigerator from [TEFCOLD](https://headlessapi.tefcold.com/images/auto/0/1800/ce/L3BlcmZpb24vMWFhODQxNjYtZjBmZS00MTE0LWJiNzUtODYyMGMwYWI0ZGVjLnBuZw==.webp) | Original transparent WebP, 735 × 1800, 99,486 bytes | [hero-fridge.webp](./public/images/hero/hero-fridge.webp) |
| [ ] | Remaining carousel cut-outs with consistent angle and lighting | Prefer 2400 px high, transparent PNG/TIFF or WebP | `public/images/hero/{sku}.webp` |
| [ ] | Separate aurora and low mist layers if using photographic effects | 3840 × 2160 aurora and 3840 × 1080 mist, transparent PNG to alpha WebP | `public/images/hero/{aurora,mist}.webp` |

The current front-facing cooler is illustrative and must stay out of product
listings, comparisons and hotspot mappings. Only one slide is available.
Confirm the order and rights to visible packaging for future additions.
Avoid embedding the aurora twice if supplying it separately.
Include the model name and product
reference for every cut-out. Preserve handles, glazing, feet and product labels.
Supply a clean still for reduced motion. The Arctic scene can serve as that still.
If procedural lighting and mist are preferred, no separate effect files are needed.

## Second delivery · catalogue and business solutions

| Received | Supply | Recommended size and format | Intended path |
| --- | --- | --- | --- |
| [x] | Architectural showroom from `showroom-background.png` | 1536 × 1024, WebP quality 92 | [Showroom](./public/images/hero/showroom-background.webp) |
| [x] | FS1380, FSC1000H and TFW400-F, originals retained at project root | Transparent WebP exports cropped to 406 × 1006, 673 × 1238 and 489 × 1095 | [FS1380](./public/images/products/fs1380-15892.webp), [FSC1000H](./public/images/products/fsc1000h-15955.webp), [TFW400-F](./public/images/products/tfw400-f-34134.webp) |
| [x] | Archived catalogue panorama from `panorama.png` | 2172 × 724, WebP quality 93, 220,184 bytes | [Catalogue Arctic](./public/images/hero/catalogue-arctic.webp) |
| [ ] | Front, three-quarter and relevant interior/detail views for each catalogue SKU | 2000 × 2000 canvas, PNG or high-quality JPEG to WebP, consistent neutral background | `public/images/products/{sku}/{view}.webp` |
| [ ] | Sunlit showroom with warm concrete, clear left wall and double-door stainless cabinet at right. Include model ID | 3200 × 1300 wide and 1440 × 1920 tall, TIFF/JPEG to AVIF | `public/images/backgrounds/showroom-{wide,tall}.avif` |
| [ ] | Three black technical line drawings with consistent strokes and transparent backgrounds | SVG with scalable viewBox, no labels | `public/images/categories/{display-case,chest-freezer,upright-fridge}.svg` |
| [x] | Five showroom scenes with category hotspots | 1672 × 941 PNG originals in the project root, WebP quality 88 | `public/images/environments/{venue}.webp` |
| [ ] | Verified catalogue destinations for category previews | Category URLs or approved route mapping | Pending catalogue integration |

The venue filenames are `supermarket`, `restaurant`, `bar`, `hotel` and `pastry`.
[Environment data](./src/data/environments.ts) records category coordinates
as percentages of the original image, measured from the top left. The scenes
do not establish specific product models. Keep labels and controls separate
from the photographs.

## Optional media

- [ ] Existing seamless Arctic footage, if preferred to animated layers. Supply
  a silent 8–12 second loop at 1920 × 1080 or higher, WebM or MP4, with a matching
  still. Export to `public/videos/arctic-loop.webm` or `.mp4`.
- [ ] Existing 3D product models only if a future 3D feature is approved.
  Use real-world scale, GLB and up to 2048 × 2048 textures in
  `public/models/{sku}.glb`. The current direction requires no 3D files.

For each delivery include usage permissions, any attribution terms and product
identifiers. Check Bulgarian glyphs, transparency, mobile crops, contrast and
image weight before publication. Use Lucide for standard interface icons.
