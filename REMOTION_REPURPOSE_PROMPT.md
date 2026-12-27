# Copy-Paste Command / Prompt to Build Your Exact Product-Matched Launch Film in Remotion

Paste the block below into an AI coding agent opened inside your **real Utility Vision / Wick’d codebase** (or alongside this `utility-vision-remotion/` folder + exported product screenshots).

---

```text
Update the Remotion v4 product launch video project in `utility-vision-remotion/` modeled on OpenAI / Google Gemini / Anthropic Claude feature launch films — restrained, tactile, obsidian dark mode, 3–6 words per screen, zero corporate fluff.

Environment (already installed & verified in `utility-vision-remotion/`):
- Remotion `4.0.551` (all `@remotion/*` packages pinned), `zod` `4.6.7`, TypeScript, Chrome Headless Shell (`node_modules/.remotion/`), and bundled FFmpeg `n7.1` (`@remotion/compositor-win32-x64-msvc`).
- Run `npm run typecheck`, `npx remotion versions`, and `npx remotion still` / `render` with network access enabled for `@remotion/google-fonts/Inter` (`fonts.gstatic.com`).

Reference sources to match closely:
1. Pitch deck: https://utility-vision-deck.vercel.app/
   - Brand palette: obsidian `#050506` / `#0a0a0c`, surface `#111114`–`#161619`, border `rgba(255,255,255,0.18)`.
   - Canonical module colors (strictly one color per module — do NOT reuse orange for Thermal):
     - Field Operations (LIVE): `#ff6b35`
     - Spatial Intelligence (PREVIEW): `#549fff`
     - Aerial Intelligence (PREVIEW): `#48e8cb`
     - Thermal Inspections (PREVIEW): `#a855f7` (+ ironbow ramp `#180830 -> #6e1d8c -> #d93862 -> #ff8e3c -> #fff4b0`)
   - Font: `@remotion/google-fonts/Inter` (`400, 500, 600, 700`), tight tracking (`-0.045em` to `-0.06em`).
   - Always set explicit light text `color` on dark-background containers (fix `src/scenes/SatelliteIntel.tsx` bottom caption where `"Spot what eyes miss."` currently inherits black text on dark purple).
2. Real product reference assets already inside `public/reference/` — update the file paths in `src/assetsManifest.ts` to match them and flip `present: true`:
   - Brand & Hero Plates:
     - `reference/logo.png` (`1024×1024` — white twin-leaf mark on a solid orange square; clip inside a rounded-square mask in `BrandMark.tsx` rather than assuming transparency)
     - `reference/aerial.png` (`1672×941` — wide sunset solar farm aerial photo; map to `heroSolarSunset` for Cold Open)
     - `reference/tupelo.jpg` (`2216×1411` — satellite orthomosaic of Tupelo solar blocks; contains a few small baked-in colored dots — align SVG vector block polygons precisely to the real block footprint inside the image)
   - Mobile App (6 screens, `1179×2556`, dark mode):
     - `reference/app/01-daily-field.png`
     - `reference/app/02-compliance-calendar.png`
     - `reference/app/03-job-safety.png`
     - `reference/app/04-daily-metrics.png`
     - `reference/app/05-chemicals.png`
     - `reference/app/06-daily-report.png` (NOTE: contains dummy QA content — `Prepared by Tester`, `Job # 00000`, `Testing upload (30)`, scooter/office-chair photos — crop to the top header or replace with a clean native dark-mode React signed-report card)
   - Dashboard (6 screens, `1440×900`, currently LIGHT mode with dark sidebar + floating `"Interactive Demo | Start Guided Tour"` pill bottom-right):
     - `reference/dashboard/01-activity.png`
     - `reference/dashboard/02-activity-filters.png`
     - `reference/dashboard/03-projects.png`
     - `reference/dashboard/04-reports.png`
     - `reference/dashboard/05-insights.png`
     - `reference/dashboard/06-add-project.png`
     - (Crop/mask out the `"Interactive Demo | Start Guided Tour"` pill, or rebuild the dashboard cards natively in dark obsidian React to match Mobile App & Client Portal.)
   - Client Portal (6 screens, `1440×900`, dark mode + floating `"Interactive demo | Take the tour"` pill bottom-right):
     - `reference/client/01-overview.png`
     - `reference/client/02-information-request.png`
     - `reference/client/03-issue-history.png`
     - `reference/client/04-photo-gallery.png`
     - `reference/client/05-reports.png`
     - `reference/client/06-site-map.png` (dense overlapping labels baked in — prefer `reference/tupelo.jpg` + clean animated SVG overlays for the Spatial/Aerial/Thermal act)
   - Spatial Map UI (6 screens, `390×844`, mobile dark mode — optional bonus reference for Spatial block/mowing detail):
     - `reference/map/01-site-overview.png`
     - `reference/map/02-layers-basemap.png`
     - `reference/map/03-mowing-detail.png`
     - `reference/map/04-infrastructure-search.png`
     - `reference/map/05-block-detail.png`
     - `reference/map/06-map-settings.png`
3. Product truth & site naming:
   - Unify the flagship site name to `Gator Solar` (update `defaultProps.siteName` in `src/Root.tsx`).
   - Current raw screenshots show mixed names (`ARTIFACT SOLAR SITE`, `Everglades Solar Corridor - Phase II`, `Suncoast Transmission ROW Clearing`, `Sunridge Solar Farm — Phase II`, `WICKD Tupelo Panel Mapping`). Mask/overlay or natively re-render those headers to `Gator Solar` so scenes never clash.
   - Only use real verified Wick'd metrics from our repo/data — otherwise label screens `Sample workflow view`.
   - Keep honest status pills throughout: `LIVE TODAY` (Mobile, Dashboard, Client Portal), `2027 ROADMAP` (Multi-Tenant SaaS & Super Admin), `SIMULATED PREVIEW` (Spatial, Aerial, Thermal).

Compositions to build & verify (120 BPM sync => 15 frames/beat @ 30fps):
- `LaunchFilm64s` (`1920x1080`, `30fps`, `1920 frames`):
  - `0–8s`: Sunset solar hero (`reference/aerial.png`) + sonar telemetry pings -> solid obsidian Utility Vision mark lock (`reference/logo.png`).
  - `8–16s` (`LIVE TODAY`): Titanium iPhone cycling real Mobile screens (`reference/app/01..05` + clean signed-report view) -> animated signature stroke + `SIGNED` seal.
  - `16–32s` (`LIVE TODAY`): Data pulse through `UV Database` into dark Dashboard (`16–24s`, from `reference/dashboard/*` without demo pill) -> Client Portal (`24–32s`, from `reference/client/*` without tour pill).
  - `32–46s` (`2027 ROADMAP`): `Wick'd` splits into 3 isolated tenant archetypes (`Wick'd`, `Solar EPC`, `Asset Owner`) -> Super Admin toggle console snaps ON.
  - `46–58s` (`SIMULATED PREVIEW`): Animated SVG vector block overlay aligned to `reference/tupelo.jpg` (`Spatial`, `46–50s`, optionally referencing `reference/map/*`) -> drone lawnmower sweep + `Overgrowth · Review` (`Aerial`, `50–54s`) -> top-down ironbow thermal wipe + crosshair lock `ΔT +18.4°C` (`Thermal`, `54–58s`).
  - `58–64s`: Outro — `One platform. From field to thermal.` + 4 canonical module pills lighting sequentially.
- `Reels30s` (`1080x1920`, `30fps`, `900 frames`): Native vertical Reels/LinkedIn/Shorts framing with safe zones (`top >= 140px`, `bottom >= 240px`), synced to `public/audio/soundtrack-30s-reels.wav`.

Direct product code integration (optional upgrade):
- Where possible, import our actual React/React-Native-Web UI components or exact CSS tokens from the product repo directly inside Remotion scenes so text, charts, and button clicks animate natively at vector sharpness (instead of zooming flat PNGs — especially valuable for dark-mode Dashboard and the Signed Daily Report card).

Audio & QA requirements:
- Sync existing tracks:
  - `LaunchFilm64s`: `<Audio src={staticFile('audio/soundtrack-64s.wav')} />` (`64.0s`)
  - `Reels30s`: `<Audio src={staticFile('audio/soundtrack-30s-reels.wav')} />` (`30.0s`)
  - Optional clean unclipped voiceover track ducked under speech.
- Before rendering full MP4s, run `npm run typecheck`, `npx remotion versions`, and inspect stills at key transitions (cold open lock, mobile signed report, dashboard, client portal, multi-tenant split, super admin toggles, spatial/aerial/thermal wipe, outro, plus Reels safe zones) using `npx remotion still`.
- Render both final cuts with strict Rec.709 `yuv420p` (`--codec=h264 --pixel-format=yuv420p --crf=18`) plus an 8s muted looping MP4 (`--frames=0-239 --muted`) for Slide 1 of the pitch deck.
```
