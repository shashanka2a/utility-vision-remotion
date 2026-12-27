# Utility Vision — Remotion Launch Film

Production-ready **Remotion v4** codebase mirroring the exact visual system of `utility-vision-deck.vercel.app`, with drop-in slots for your real Wick’d app screenshots, sunset solar hero photo, satellite orthomosaic, and logo SVG.

## Compositions Included
| ID | Dimensions | Duration | Purpose |
| :--- | :--- | :--- | :--- |
| `LaunchFilm64s` | `1920×1080` (`16:9`) | `64.0s` (`1920 frames @ 30fps`) | Keynote / landing page / investor master |
| `Reels30s` | `1080×1920` (`9:16`) | `30.0s` (`900 frames @ 30fps`) | LinkedIn / Instagram Reels / YouTube Shorts |

## 1. Install & Open Remotion Studio
```bash
npm install
npm run studio
```

## 2. Drop In Your Real Product Reference Images
1. Copy your authentic high-resolution PNG/SVG files into `public/reference/` using the exact filenames in [`public/reference/ASSET_CHECKLIST.md`](public/reference/ASSET_CHECKLIST.md).
2. Flip each added asset's `present` flag to `true` in [`src/assetsManifest.ts`](src/assetsManifest.ts).
3. *(Tip: keep `dashboard-activity.png` in dark mode to match Mobile App & Client Portal!)*

## 3. Render Commands (Rec.709 `yuv420p`, Web & QuickTime Safe)
```bash
# Full 64s 16:9 master MP4
npm run render:64s

# Native 30s 9:16 vertical Reels / LinkedIn MP4
npm run render:reels

# 8-second silent looping hero background for Slide 1 of the pitch deck
npm run render:hero-loop

# Single high-res QA still (e.g. Thermal wipe frame)
npm run still:thermal

# Override props directly from CLI
npx remotion render src/index.ts LaunchFilm64s out/custom.mp4 \
  --props='{"useReferenceImages":true,"siteName":"Sunridge Solar — Phase II","includeAudio":true}'
```
