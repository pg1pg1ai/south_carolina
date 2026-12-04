# Image Map — reference for AI agents

**Purpose:** you (an AI agent) were asked to replace/update a photo somewhere on this
site. This file tells you exactly which disk path and which line of code to touch,
without you having to grep the whole codebase first.

**This file is never imported by any component.** It lives at the repo root next to
`CLAUDE.md`, outside `src/`, so it can never end up in the Vite build output or the
browser bundle. Keep it that way — do not move its content into a `.ts`/`.tsx` file
or import it from one.

**Keep this file up to date.** Every time you add, move, or repoint an image, update
the matching row below in the same commit. A stale map is worse than no map.

---

## How to replace an image — standard procedure

1. **Find the target** in the "Live page map" section below. Match by the visible
   text (title/badge/name) the user gave you, or by the block name. That gives you
   the disk path and the exact `file:line` (or field name) to edit.
2. **Check the incoming source file.** User-supplied photos are usually PNG, often
   huge (phone/camera exports — 8–40 MB, 3000–5500 px wide). Never reference a raw
   PNG/JPG in code directly.
   ```
   node -e "require('sharp')('/path/to/source.png').metadata().then(m=>console.log(m.width,m.height))"
   ```
3. **Resize + convert to webp** with `sharp`, sized for where it's actually displayed
   (a full-bleed hero photo doesn't need the same resolution as a 150px-tall card
   strip — oversizing just bloats the repo and slows the page):

   | Usage | Resize width | Quality |
   |---|---|---|
   | Full-bleed hero / main panel photo (fills most of viewport width) | 1600–1800px | 82 |
   | Grid card / thumbnail (roughly 300–500px wide on screen) | 900px | 80 |
   | Thin strip inside a small card (e.g. 16:9 strip under 150px tall) | 700–900px | 80 |

   ```
   node -e "require('sharp')('/path/to/source.png').resize({width:900,withoutEnlargement:true}).webp({quality:80}).toFile('public/images/<folder>/<name>.webp')"
   ```
4. **Naming convention:** kebab-case, descriptive, matching the card's title
   (`family-reunions.webp`). If the array has a fixed display order where position
   matters (e.g. `EXPERIENCE_CARDS`), prefix with the 1-based 2-digit index matching
   that position (`05-the-open-field.webp` = 5th card, "The Open Field").
5. **Keep the source PNG alongside the webp**, same folder, as a sibling — every
   existing image folder in this repo follows that convention (it's the fallback
   source if a re-convert is ever needed; the `prebuild` script
   `scripts/convert-to-webp.mjs` also auto-converts any png/jpg missing a webp
   sibling, as a safety net — don't rely on it for quality control, convert
   manually per step 3 instead).
6. **Update the code** — change the `image:` / `strip:` / `src:` field found in step 1
   to the new path (root-relative, starting with `/images/...`, since everything
   under `public/` is served from `/`).
7. **Verify:** `npx tsc -b` from `horizons-sandhills/` must exit clean. There is no
   test suite — this is the only automated check.
8. **Do not `git commit` or `git push` unless the user explicitly asks.** Making the
   edit and confirming `tsc -b` passes is enough; report back and wait.

---

## Live page map

This mirrors `src/pages/SandhillsLanding.tsx` top-to-bottom (the `/` route). If a
block isn't listed here, check the "Dead / not currently rendered" section before
assuming it's live — several components exist in `src/components/blocks/` that are
commented out and never reach the page.

### Header — logo
- **Component:** `src/components/blocks/StickyHeader.tsx`
- `/logo.svg` — desktop nav logo (`StickyHeader.tsx:115`), mobile menu logo (`StickyHeader.tsx:150`)
- Same file also used in `HeroImmersive.tsx:199` (traveling wordmark) and `Footer.tsx:96`

### Hero — full-bleed opening photo
- **Component:** `src/components/blocks/HeroImmersive.tsx`
- Desktop background: `/images/sandhills/desktop.webp` — `HeroImmersive.tsx:219,221`
- Mobile background: `/images/sandhills/mobile.webp` — `HeroImmersive.tsx:218`
- Press logos (4, exported as `PRESS`, reused by PressFeature below):
  | Publication | Path | Line |
  |---|---|---|
  | The New York Times | `/images/press/nyt.png` | `HeroImmersive.tsx:13` |
  | Southern Living | `/images/press/southern-living.png` | `HeroImmersive.tsx:19` |
  | Garden & Gun | `/images/press/garden-gun.png` | `HeroImmersive.tsx:25` |
  | National Geographic | `/images/press/nat-geo.png` | `HeroImmersive.tsx:31` |

### "Forest Villa" listing hero (top of VillaCascade, Act 1)
- **Component:** `src/components/blocks/VillaCascade.tsx`, constant `HERO_IMAGES` (lines 14–18)
- 5-photo slideshow, no individual titles — just the villa exterior at different times of day
- Paths: `/images/villa/hero/1.webp` … `5.webp`
- ⚠️ Same files are ALSO referenced from `src/components/data/sandhills.ts` at
  `stays[0].rooms[0]` (the "Exterior" room, used on the `/stays/:slug` page) —
  if you replace one of these, decide whether the other usage should match too.

### "Thoughtfully Stocked. Effortlessly Comfortable." (Comfort cards)
- **Component:** `src/components/blocks/VillaCascade.tsx`, constant `COMFORT_CARDS` (lines 21–52)
- Also shown enlarged in the comfort lightbox (same component, same array)
- Also part of the flat photo gallery pool (`GALLERY_PHOTOS`, see below)

| # | Card title | Path | Line |
|---|---|---|---|
| 1 | King Bed + Sofa Bed | `/images/comfort/king-bed.webp` | 23 |
| 2 | A Kitchen That's Actually Ready | `/images/comfort/kitchen.webp` | 28 |
| 3 | Everything-You-Need Bathroom | `/images/comfort/bathroom.webp` | 33 |
| 4 | Marshall Soundtrack | `/images/comfort/marshall.webp` | 38 |
| 5 | Deck, Grill & Firepit | `/images/comfort/deck-firepit.webp` | 43 |
| 6 | E-Bikes at Your Door | `/images/bikes.webp` (root `images/`, not `comfort/`) | 48 |

### "Life Outside the Villa" (Experience panel + mini-cards)
- **Component:** `src/components/blocks/VillaCascade.tsx`, constant `EXPERIENCE_CARDS` (lines 58–219)
- Used in: the big hero panel, the desktop scrolling mini-strip, and the mobile
  swipeable strip — all three read the same `image` field per card, so one edit
  updates all three places.
- File naming here follows the index-prefix convention (see step 4 above) — not
  every card has been renamed to match yet (see "not-yet-renamed" note).

| # | Card title (badge shown on-card) | Path | Line |
|---|---|---|---|
| 1 | The Sauna Ritual | `/images/experience/01-sauna.webp` | 60 |
| 2 | The Lake | `/qaYcANUQR-PNzw3QPCqKA_uEzp7Ijh.webp` (root, temp name — not yet renamed) | 80 |
| 3 | Trails & Rides | `/images/sandhills/twelve_miles.webp` | 100 |
| 4 | Ready for the Water | `/images/experience/04-ready-for-the-water.webp` | 120 |
| 5 | The Open Field | `/images/experience/05-the-open-field.webp` | 140 |
| 6 | Pool Days | `/images/experience/06-pool-days.webp` | 160 |
| 7 | Honey From the Land | `/images/experience/honey-from-the-land.webp` (not yet renamed) | 180 |
| 8 | By the Outdoor Fireplace | `/images/experience/08-by-the-outdoor-fireplace.webp` | 200 |

- ⚠️ Card 3's photo (`twelve_miles.webp`) is ALSO referenced twice in
  `sandhills.ts` (`activities[2]` and `activities[4]`) — but those `activities[]`
  cards are currently dead code (see below), so only this one matters for what's
  actually visible.

### "Your private event deserves more than a restaurant table." (B2B / Perfect For)
- **Component:** `src/components/blocks/VillaCascade.tsx`, constant `B2B_SCENARIOS` (lines 283–288)
- Each card: a 16:9 photo strip + title + one-line benefit below it

| Card title | Path | Line |
|---|---|---|
| Corporate Retreats | `/images/b2b/corporate-retreats.webp` | 283 |
| Family Reunions | `/images/b2b/family-reunions.webp` | 284 |
| Wellness Retreats | `/images/b2b/wellness-retreats.webp` | 285 |
| Birthday Weekends | `/images/b2b/birthday-weekends.webp` | 286 |
| Bachelor & Bachelorette | `/images/b2b/bachelor-bachelorette.webp` | 287 |
| Private Celebrations | `/images/b2b/private-celebrations.webp` | 288 |

### "Just Beyond the Trees" (nearby POI cards)
- **Data:** `src/components/data/sandhills.ts`, `nearby` array (lines 252–303)
- **Rendered by:** `src/components/blocks/VillaCascade.tsx` (reads `sandhillsData.nearby` directly — NOT via the standalone `NearbyGrid.tsx` component, which is dead code, see below)
- Also shown in the click-through detail popup (same array, same `image` field)

| Card name (title shown) | Path | Line |
|---|---|---|
| Cheraw State Park | `/images/nearby/Cheraw_State_Park.webp` | 256 |
| Scenic Sandhills | `/images/nearby/Carolina_Sandhills_National_Wildlife.webp` | 269 |
| Small Town Charm | `/images/nearby/Camden.webp` | 282 |
| Local Flavor | `/images/nearby/Local_Flavor.webp` | 295 |

### Gallery popup (flat photo grid)
- **Component:** `src/components/blocks/PhotoGalleryModal.tsx`
- **Fed by:** `GALLERY_PHOTOS` constant in `VillaCascade.tsx`, computed as
  `[...HERO_IMAGES, ...COMFORT_CARDS.map(c => c.image)]` — 11 photos, no files of
  its own. To change what appears here, edit `HERO_IMAGES` or `COMFORT_CARDS`
  above; this modal has no separate image list to maintain.
- **Categorised version (test, 2026-12-04):** on `/preview/slideshow` only, the same
  modal gets category tabs fed by `GALLERY_CATEGORIES` in
  `src/components/data/gallery.ts` (52 Airbnb photos sorted by the team into The
  Forest Villa / Bedroom / Bathroom / Kitchen / Lake & Wood-Fired Sauna / Amenities),
  files in `public/images/sandhills/gallery/<category>/NN.webp`. The switch is
  `categorizedGallery` in `VillaCascade.tsx`; to go live, make it always true.

### Hero slideshow (test, 2026-12-04)
- `/preview/slideshow` (`src/pages/PreviewSlideshow.tsx`, noindex, unlinked) renders
  the homepage with `heroSlides`: 14 photos in the team's order,
  `public/images/sandhills/hero-slides/01.webp` … `14.webp`, crossfaded by
  `src/components/blocks/HeroSlideshow.tsx`. The live homepage still uses
  `desktop.webp` / `mobile.webp`. To go live, pass the same list to `<SandhillsLanding>`
  on `/` and delete the preview page.

### Land history strip / press feature band
- **Component:** `src/components/blocks/PressFeature.tsx`
- Background photo: `/images/sandhills/land.webp` — `PressFeature.tsx:26`
- Press logos: imports the same `PRESS` array from `HeroImmersive.tsx` (not a
  separate copy) — edit `HeroImmersive.tsx` to change both places at once.
- ⚠️ `land.webp` is also used by: `sandhills.ts chapters[0].image`,
  `HeroImmersive.tsx:190`, and `StructuredData.tsx:51` (SEO JSON-LD, not visible
  but worth keeping consistent).

### Getting Here (drive-time / map section)
- **Component:** `src/components/blocks/GettingHere.tsx`
- No photos — this is a map/drive-time component only.

### Final CTA ("Waiting" full-bleed closing panel)
- **Component:** `src/components/blocks/FinalCtaImmersive.tsx`, fed by `sandhills.ts finalCta.image`
- Path: `/images/sandhills/final_image.png` (webp sibling also exists) — `sandhills.ts:316`

### Footer
- **Component:** `src/components/blocks/Footer.tsx`
- Logo only: `/logo.svg` — `Footer.tsx:96`

---

## Other live route: `/stays/:slug`

- **Page:** `src/pages/StayDetail.tsx`
- **Data:** `sandhills.ts`, `stays` array (2 entries)
- `stays[0]` = **Forest Villa** — `image` (line 59) + `gallery[0..4]` (61–65) +
  `rooms[0..4]` (68–72: Exterior, Interior, Terrace, Sauna, Grounds & Experiences).
  All files exist on disk. Several of these paths duplicate `HERO_IMAGES` and
  `EXPERIENCE_CARDS` above (same underlying villa photos, reused).
- `stays[1]` = **The House** — `image` (line 88, exists) but `gallery[1..4]`
  (90–94) and most of `rooms[]` (97–101) point at `gallery-01.webp` …
  `gallery-12.webp`, none of which exist on disk (see "Known broken references").
  If asked to fix The House's gallery, you need brand-new photos — there is
  nothing to just re-point.

## Other live route: `/guide` (Guest Guide)

- **Page:** `src/pages/GuestGuide.tsx` · **Data:** `src/components/data/guide.ts`
  (all guide image paths live in `guideData`, not in components)

| Use | Path | Where set |
|---|---|---|
| Hero background (lake, barrel sauna, dock at golden hour) | `/images/guide/hero-sandhills-lake.webp` (1700px, q82; png sibling alongside) | `guideData.hero.photo` |
| Arrival section aerial property map | `/images/guide/property-map.webp` (2230×1026, q82, 459 KB) | `MAP_SRC` in `src/components/guide/PropertyMapPanel.tsx` |
| Amenities featured card (sauna interior) | `/images/guide/sauna.webp` (1600×893, q85) | `guideData.amenities.featured.photo` |
| How-to videos (8) | `/videos/<name>.mp4` + `/videos/<name>-poster.webp` — see the video table below | `guideVideos` in `src/components/data/guide.ts` |

- The property map is **generated**, not hand-drawn. Its source was `map.pdf`, a
  Google MyMaps export whose label layer sat separately from the satellite
  raster. `scripts/build-guide-assets.mjs` converts the extracted, retouched
  aerial; the extraction and retouch commands are recorded in
  `docs/superpowers/plans/2026-08-12-guide-page-client-revisions.md` Task 1.
  Every marker on it is drawn by us from `guideData.mapPins` — the image itself
  carries no property labels, only Google's own place names (McLean Pond,
  Mt Prong Creek, Woodmen Rd). **Replacing this image invalidates the pin
  coordinates**, which are percentages of its 2230×1026 box.
- The guide's sauna photo is now its **own** file. It was previously
  `/images/villa/04_Sauna/1.webp`, shared with the Forest Villa's Sauna room
  gallery; the two no longer move together.
### Guide how-to videos (`public/videos/`)

Phone-shot clips from the client, each opening on a branded title card. Every one
is portrait 9:16, 720×1280, H.264 **with audio** (they carry spoken instructions),
converted with ffmpeg at `-crf 30 -preset slow -b:a 80k -movflags +faststart`.
The poster is a frame grabbed at 1s, 480px wide, webp q78 — the title card, so
posters are self-labelling.

| Key in `guideVideos` | Files | Shown on |
|---|---|---|
| `keypad` | `keypad.mp4` / `-poster.webp` | Cabin Access, right column (`guideData.access.video`) |
| `curtains` | `curtains.mp4` / `-poster.webp` | Amenities → villa → Sleeping Area |
| `firepit` | `firepit.mp4` / `-poster.webp` | Amenities → villa → Outside Your Forest Villa |
| `grill` | `grill.mp4` / `-poster.webp` | same group |
| `ebikes` | `e-bikes.mp4` / `-poster.webp` | same group |
| `deckUmbrella` | `deck-umbrella.mp4` / `-poster.webp` | same group |
| `pelletGrill` | `pellet-grill.mp4` / `-poster.webp` | Amenities → lounge deck → Shared Lounge Deck |
| — | `retractable-awning.mp4` / `-poster.webp` | **not referenced** — converted and kept, but the client's revision list didn't include it |

- `firepit.mp4` is the former `/images/guide/access-walkthrough.mp4` (muted, no
  audio track), moved and renamed when the keypad video took its place in the
  Cabin Access section.
- Attach a video to any amenity line by adding `video: '<key>'` to that item in
  `guideData.amenities.*.groups[].items[]`; `AmenityBlock.tsx` collects them into
  a tile row under the list. `VideoTile.tsx` renders poster-first and only loads
  the mp4 when a guest taps play.
- The raw `.MOV` originals live in `video-sources/` at the repo root, which is
  **gitignored** — they total ~620 MB and must stay out of `public/`, or Vite
  copies them into every build.
- `public/map.svg` is an earlier, now-**unreferenced** vector version of the same
  map (recolored to our tokens); safe to delete or keep as a source.

## Other live route: `/events` (EventsLanding)

Real property photos added 2026-11-19 (client supplied, 2048px PNG → webp):

| Where | File | Code |
|---|---|---|
| Under "One Place. One Group." (Why) | `public/images/sandhills/villas-in-the-pines.webp` (1920w) | `EventsLanding.tsx` `Why()` → `.whyph` |
| Guest reviews quote band background | `public/images/sandhills/villa-golden-hour.webp` | `EventsLanding.tsx` `Reviews()` inline `backgroundImage` |
| "Let's Plan Your Event" form background | `public/images/sandhills/sauna-by-the-lake.webp` | `EventsLanding.tsx` `#plan` inline `backgroundImage` |

These replaced `waiting.webp` (reviews) and `final_image.webp` (form) on this page only; both files are still used elsewhere (`final_image.webp` by `SegmentCta.tsx`).

## Other live route: `/blog` and `/blog/:slug`

- **Pages:** `src/pages/BlogIndex.tsx` (grid), `src/pages/ArticlePage.tsx` (article)
- **Data:** `src/components/data/blog.ts`, `blogArticles` array — each entry's `cover`
  field is used both as the index-grid card thumbnail and the article page's
  full-bleed masthead; body `image` blocks are inline content photos.
- Linked from the main nav as "Blog" (`StickyHeader.tsx`, both `landingLinks` and
  `pageLinks`), in addition to being reachable directly at `/blog`, `/blog/<slug>`.

| Article | Cover | Inline image |
|---|---|---|
| Why Outdoor Hospitality Is Redefining Luxury | `/images/blog/outdoor-hospitality-cover.webp` (png sibling alongside) | `/images/blog/lake-sauna-inline.webp` (jpeg sibling alongside) |
| Why People Don't Remember Hotels. They Remember Experiences | `/images/blog/why-people-dont-remember-hotels-cover.webp` (png sibling alongside) — like the article above, the headline is baked into the image itself | `/images/blog/why-people-dont-remember-hotels-inline.webp` (jpeg sibling alongside) |
| Building More Than Resorts: Creating Places People Return To | `/images/blog/building-more-than-resorts-cover.webp` (png sibling alongside), headline baked in | `/images/blog/building-more-than-resorts-inline.webp` (jpeg sibling alongside) — same lakeshore/sauna scene as `lake-sauna-inline`, different crop |
| Why Nature Is Becoming the New Wellness Center | `/images/blog/why-nature-is-becoming-the-new-wellness-center-cover.webp` (png sibling alongside), headline baked in | — none |
| The Future of Corporate Retreats Isn't Another Conference Room | `/images/blog/corporate-retreats-cover.webp` (png sibling alongside), headline baked in | — none |
| Why People Need Places to Disconnect More Than Ever | `/images/blog/places-to-disconnect-cover.webp` (png sibling alongside), headline baked in | — none |
| Sustainability Isn't a Marketing Strategy Anymore | `/images/blog/sustainability-cover.webp` (png sibling alongside), headline baked in | — none |
| What Makes a Destination Feel Authentic? | `/images/blog/destination-authenticity-cover.webp` (png sibling alongside), headline baked in | — none |

**Blog covers carry their headline baked into the image**, so the cover and the
`title` in `blog.ts` must say the same thing — changing one without the other
leaves the page contradicting itself. Covers are 16:9 at native export size
(1600x900 or 1672x941); they are used both as the index-grid thumbnail and as
the article's full-bleed masthead, so do not crop them tighter for the grid.

---

## Segment landing pages derivatives (`/images/segments/`)

**Purpose:** The segment landing pages (Task 2–7) reference precomputed image
derivatives by filename convention, keyed to the segment type or amenity. These
files are generated automatically by `scripts/build-segment-images.mjs` and are
NEVER edited directly.

**Generation:**
- Run: `npm run build:segment-images`
- Consumes: `CARD_SOURCES` and `HERO_SOURCES` in `scripts/build-segment-images.mjs`
  (the authoritative source mapping — app code never names a raw source)
- Produces: 
  - `public/images/segments/cards/*.webp` (12 files, keyed by `AmenityKey`: `villa`, `lake`, `sauna`, `firepit`, `ebikes`, `acres`, `sports`, `teamActivities`, `trails`, `forestTrails`, `photoReady`, `privateGrounds`)
  - `public/images/segments/heroes/*.webp` (13 files, keyed by segment slug: `romantic`, `family`, `girls-weekend`, `bachelorette`, `birthday`, `celebrations`, `wellness-retreat`, `corporate-retreat`, `group`, `solo`, `remote-work`, `road-trip`, `pet-friendly`)
  - `scripts/segment-images.manifest.json` (maps each key/slug to its source for duplicate checking)

**Constraints:**
- Every `cards/*` file must be < 100000 bytes
- Every `heroes/*` file must be < 200000 bytes
- Quality is optimized per file (starting at 85, stepping down only to meet budget).
  See the script's build output for final quality per file.
- The script includes a guard that prevents any two sources from colliding
  (producing identical files on disk), except the known shared pair:
  `sports` and `privateGrounds` intentionally both use `experience/05-the-open-field.webp`.
- If build fails (any file over budget), the script exits with code 1.

**Hero sources:** Six come from high-resolution originals in `b2b/` (Title Case,
2500–5500 px wide):
- `family` ← `b2b/Family Reunions.webp` (5504×3072, original art direction)
- `bachelorette` ← `b2b/Bachelor.webp`
- `birthday` ← `b2b/Birthday Weekends.webp`
- `celebrations` ← `b2b/Private Celebrations.webp`
- `wellness-retreat` ← `b2b/Wellness Retreats.webp`
- `corporate-retreat` ← `b2b/Corporate Retreats.webp`

Remaining seven are placeholders awaiting client photography:
- `romantic` ← `villa/hero/2.webp`
- `girls-weekend` ← `experience/pool-days.webp`
- `group` ← `villa/hero/3.webp`
- `solo` ← `sandhills/Forest_bathing_walk.webp`
- `remote-work` ← `villa/03_Terrace/2.webp`
- `road-trip` ← `sandhills/twelve_miles.webp`
- `pet-friendly` ← `sandhills/worthit.webp` (golden-hour savanna, suits "space to enjoy together")

**Updating placeholders:** To swap a placeholder hero, edit the value in
`HERO_SOURCES` and rerun `npm run build:segment-images`. The build script
rejects two heroes sharing a source, and two cards sharing a source (except
the whitelisted `sports`/`privateGrounds` pair). Then run `npm run
check:segments`, which separately rejects a hero that reuses one of that
page's own card photos (via the manifest).

**Important:** The source photos are listed in the script only to keep them out of
app code. Every later task derives its image paths from the key/slug using the
formula `/images/segments/cards/<key>.webp` or `/images/segments/heroes/<slug>.webp`.

---

## Off-site: Cloudbeds booking-engine pop-up

**This image is not rendered by any React component.** It is referenced by
`docs/cloudbeds-popup/header.html`, which is pasted into the Cloudbeds dashboard
and runs on `us2.cloudbeds.com`. That means two rules that apply nowhere else on
this site:

1. **The URL must be absolute**, not `/images/...`. A relative path would resolve
   against Cloudbeds and 404.
2. **The absolute host is `https://sandhills.gohorizons.com`** — that is what
   actually serves the site. `horizonssandhills.com` does not resolve, despite
   being hardcoded in `src/components/StructuredData.tsx`.

| Slot | Disk path | Referenced at | Displayed |
|---|---|---|---|
| Farm basket photo, full-bleed across the top of the pop-up card. **Also used on the site** by `src/components/blocks/FarmBasketPopup.tsx`, which references it by the ordinary relative path `/images/sandhills/farm-basket.webp` | `public/images/sandhills/farm-basket.webp` (`.jpg` sibling alongside, unused fallback) | **`docs/cloudbeds-popup/popup.js`, the `PHOTO_URL` constant** (authoritative — popup.js builds the figure if the markup lacks one). Mirrored in `docs/cloudbeds-popup/header.html` as the `data-hs-img` `src`; change both. | 440px wide desktop, full card width on mobile, 3:2 |

Cropped from a 725x1280 portrait original (`IMG_8478`) at `560x373+80+420` —
a 3:2 frame centred on the basket, with the villa deck and stairs above for
context and grass below. Exported at native resolution (560px for a 440px box,
so ~1.3x): if a higher-resolution original turns up, re-crop the same region and
export at 1120x746 for a true 2x.

Was previously a 2:1 band at `460x230+110+500`; heightened at the client's
request. The ratio is mirrored in three places — `aspect-ratio` in
`styles.css`, the `width`/`height` attributes in `header.html`, and
`PHOTO_W`/`PHOTO_H` in `popup.js` — all three must move together.

Replacing it: keep the 2:1 ratio and the filename, or the pop-up markup and the
`object-position: center 54%` in `docs/cloudbeds-popup/styles.css` both need
updating. Deploy the site before pasting the pop-up — the image must be live at
that URL first, or guests see the pop-up without it (`popup.js` hides the frame
when the photo fails, so it degrades cleanly rather than showing a broken icon).

---

## Dead / not currently rendered

These components exist in the codebase and read real image data, but are commented
out in `src/pages/SandhillsLanding.tsx` (or never imported anywhere). If a user asks
you to change one of these, **say so before editing** — the change won't be visible
on the live site until someone re-enables the section.

| Component | Reads | Status |
|---|---|---|
| `DayScenes.tsx` | `sandhills.ts dayScenes[]` | commented out; images also missing on disk |
| `DiningEditorial.tsx` | `sandhills.ts dining` | commented out; image also missing on disk |
| `MapBlock.tsx` | `sandhills.ts directions[]` | commented out |
| `GalleryMasonry.tsx` | `sandhills.ts gallery[]` | commented out; images exist |
| `ProofSocial.tsx` | `sandhills.ts reviews`, `pressQuote` | commented out; has its own hardcoded `garden-gun.png` + `booking_logo.webp` |
| `NearbyGrid.tsx` | `sandhills.ts nearby[]` | commented out — but the SAME `nearby` data is independently rendered live by `VillaCascade.tsx` (see "Just Beyond the Trees" above); don't confuse the two |
| `FaqAccordion.tsx` | `sandhills.ts faq[]` | commented out; no images |
| `IncludedList.tsx` | `sandhills.ts included[].icon` | commented out; field unused even when it was live (component hardcodes inline SVGs instead) |
| `ActivitiesGrid.tsx` | `sandhills.ts activities[]` | commented out; images exist (some shared with live cards, see ⚠️ notes above) |
| `PressStrip.tsx` | own hardcoded array | orphaned — imported nowhere; duplicate of `HeroImmersive.tsx`'s `PRESS` |
| `InfluencerProof.tsx` | own hardcoded `POSTS` array | orphaned — imported nowhere; mostly duplicates `activities[]` photos, plus one unique unused file `Forest_bathing_walk.webp` |
| `src/components/data/sandhills-villa-acts.ts` | own `villaActs`/`villaCascadeCTA` | data file, imported nowhere |

---

## Known broken references (path in code, file missing on disk)

If you're asked to "fix the photo" for any of these, there is no existing file to
resize/convert — you need a new source photo from the user first.

- `sandhills.ts hero.env` → `/images/sandhills/1.png`
- `sandhills.ts hero.subject` → `/images/sandhills/2.png`
- `sandhills.ts stays[1].gallery[1..4]` and most of `stays[1].rooms[]` → `/images/sandhills/gallery-01.webp` through `gallery-12.webp` (The House — see above)
- `sandhills.ts dayScenes[0..2].image` → `day-morning.webp`, `day-afternoon.webp`, `day-evening.webp`
- `sandhills.ts dining.image` → `/images/sandhills/table.webp`
- `sandhills.ts sustainability.image` → `/images/sandhills/sustainability.webp`
- `sandhills.ts included[].icon` (×12) → entire `/images/Icons/` folder missing (moot — field unused, see Dead section)

All of the above are inside currently-dead sections except `stays[1]` (The House
detail page, which IS a live route).

---

## Orphaned files on disk (exist, referenced by nothing in `src/`)

Not urgent to clean up, but don't be surprised finding these — they're not "the
right file that's just misnamed," they're simply unused:
`public/images/guide/slide-1.webp` … `slide-5.webp` (superseded by the
`access-walkthrough` video above),
`qGBP68_WYGc6iPdsayAE4_EqosgDho.{jpg,webp}`, `tQujJzxhwVManasll_NAR_ggQ1SVvm.{jpg,webp}`,
`Sandhills logo.svg`, `Sandhills_.{png,webp}`, `postmark.{jpg,webp}`,
`public/images/press/conde-nast.*`, `public/images/nearby/Great_PeeDee_River.*`
(superseded by `Local_Flavor.webp` — same card, old photo).
