# Product

## Vision
Pressroom exists to liberate the albums that shaped you from streaming apps and turn them into gallery-grade physical prints in under a minute — 100% free, completely private in your browser, and indistinguishable from a $50 independent design-studio poster.

## MVP Definition
- **Current Scope:** Client-side Next.js + Fabric.js music print studio featuring 5 archival layout archetypes (`cosmos`, `palette`, `minimal`, `split`, `modern`), instant iTunes album/tracklist auto-fill, bulk tracklist parsing, 5-color palette extraction, direct canvas manipulation with smart guides, and `300 DPI` PNG/JPG/PDF/Vector SVG export.
- **Deliberately Excluded (The "No" List):** No user accounts or login gates, no cloud storage or server uploads, no paywalls or watermarks, no generic non-music Canva template bloat, and no print-fulfillment checkout cart (until validated by real user pull).

## Outcome Roadmap

# Design Review: Pressroom (PR–001)
**Verdict:** NOT DONE (score 6/10 — 4/7 diagnostic rows pass)
**The One Thing:** Turn any album you love into a frame-ready, 300 DPI gallery poster in 3 steps (`Search Album` → `Pick Style` → `Download 300 DPI Print`).
**Keeps its promise?** No (for a cold first-timer) — the landing page promises 300 DPI print-ready posters in under a minute, yet the editor defaults to `72 DPI`, `/editor` opens on a blank `"Artist Name"` wireframe, the hero eagerly loads ~4.9 MB of PNGs, and export closes silently with no print guidance.
**Cut list:**
1. Cut `72 DPI` (`custom`) as the default export preset.
2. Cut duplicate `GitHub` links from the editor toolbar and bottom status bar (keep only in landing Header/Footer).
3. Cut the redundant `Fit` button next to the clickable `100%` zoom reset pill.
4. Cut engineering jargon (*"Client-Side Color Quantization"*, *"Baked Alpha Edge Blending"*, *"Optical didone whisper serif"*) from user-facing landing copy.
5. Cut unused Next.js starter SVGs in `public/` (`next.svg`, `vercel.svg`, `globe.svg`, `window.svg`, `file.svg`).
6. Cut simultaneous 4-accordion vertical scroll sprawl in the desktop Sidebar.

**Fix list:** Ranked P0 → P1 → P2 in the roadmap table below.
**Back of the fence:** Missing custom `not-found.tsx` 404 page; native browser `alert()` on export error (`CanvasArea.tsx:826`) and `confirm()` on Gallery delete (`PosterGallery.tsx:114`) & Settings wipe (`Settings.tsx:49`); silent `console.error` on manual artwork upload failure; Gallery/Settings sans headings clashing with `Fraunces` atelier identity; broken browser Back button across `Studio` / `Saved` / `Settings` views.

| Outcome / problem | Job served | Priority | Status |
|---|---|---|---|
| Default `300 DPI` + standard frame preset + dynamic output px readout + hide DPI pills on `SVG` (cut `72 DPI` default) | Functional (Big Hire print confidence) | P0 | done (2026-12-12) |
| Album-first `/editor` unboxing prompt + `"Press Proof Drop"` swatch cascade (steps-to-value `6 → ≤3`) | Functional + Emotional (Big Hire activation) | P0 | done (2026-12-12) |
| Serve hero/showcase assets via `next/image` (`avif`/`webp`) + `next/font/google` + fix undo Base64 clone & font re-render | Functional (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`) | P0 | done (2026-12-12) |
| Post-export `"Print & Frame Guide"` confirmation card + inline export spinner/error banner (kill `alert()`) | Functional + Emotional (Anxiety removal) | P1 | done (2026-12-12) |
| De-jargon Landing Hero, Features, Template Showcase, and Final CTA copy (SUCCESs pass) | Emotional (Music-fan resonance) | P1 | done (2026-12-12) |
| Fix light-mode `--text3` (`#5c5957`) & active format pill contrast + wire desktop Hero `FLOATING_TILES` to `<Link>` | Functional + Accessibility | P1 | done (2026-12-12) |
| Replace Gallery/Settings `confirm()` with 6s Undo toast / inline 2-step reset + snapshot `createNewPoster()` for `Ctrl+Z` | Emotional + Error Tolerance | P1 | done (2026-12-12) |
| Cut duplicate GitHub links, label desktop toolbar nav, demote competing amber buttons, tame sidebar accordion sprawl | Functional (Reduce cognitive load) | P1 | done (2026-12-12) |
| Actionable error recovery on Bulk Paste, Album Search, & Manual Upload + 4s Undo pill on canvas layer removal | Functional (Error recovery) | P1 | done (2026-12-12) |
| Add Framed-on-Wall Mockup Preview & 1-click Social Share export (`Instagram` / `TikTok` / `Reddit`) | Social (Organic word-of-mouth from 0 visitors) | P2 | pending (Dev) |
| Back of the fence: custom `src/app/not-found.tsx` 404, unify Gallery/Settings serif typography, `?view=` Back-button sync, remove starter SVGs & redundant `Fit` button | Craft / Trust | P2 | done (2026-12-12) |

## Opportunity Solution Tree Notes
- **Desired Outcome:** First-time music fans finish a proud, print-ready `300 DPI` export in `<60s` and share it organically — moving Pressroom from `0` visitors to word-of-mouth discovery.
- **Top 3 Opportunity Branches:**
  1. **Zero-wrestling first 60 seconds:** Album-first entry, instant swatch cascade, fast load, and `300 DPI` by default.
  2. **Post-download print confidence:** Exact frame pixel readouts, paper stock tips, and plain-English print-shop guidance.
  3. **Pride worth sharing:** Framed-on-wall mockup preview and clean share card so prints spread in `r/vinyl`, `r/Design`, and indie music circles.

## Hook Model
- **Trigger:** Hearing a meaningful album, decorating a blank wall, or needing a personal gift (internal) / seeing a shared framed print (external).
- **Action:** Search the album in `<15s` on Pressroom.
- **Variable Reward:** Seeing the 5 sleeve colors, tracklist, and Swiss/vinyl layout snap together via `"Press Proof Drop"`.
- **Investment:** Saving the poster to local storage and returning to build a matching 2- or 3-poster gallery wall set.
- **Weakest Phases Today:** **External Trigger & Share Loop** (0 live visitors, no framed wall mockup to share) and **Action Friction** (blank `"Artist Name"` start + `72 DPI` default).

## Activation & Retention Plan
| Friction / moment | Fix | Owner | Status |
|---|---|---|---|
| `0s–5s` Landing load (~4.9 MB PNGs + blocking CSS font `@import`) | Serve hero/showcase assets via `next/image` (`avif`/`webp`) + `next/font/google` | Dev | done (2026-12-12) |
| `5s–15s` Cold `/editor` lands on generic `"Artist Name"` wireframe | Show dismissible album-first Search prompt + 1-click sample albums | Dev | done (2026-12-12) |
| `15s–45s` Export defaults to `72 DPI` (`custom`) & closes silently | Default `300 DPI` + standard frame preset + inline spinner + Print & Frame Guide card | Dev | done (2026-12-12) |
| `Post-export` No visual proof of how it looks framed on a wall | Add wall-frame mockup preview & shareable export card | Dev | pending (P2) |

## Discovery Cadence
- **Deferred Optional Phase 1b (`continuous-discovery`):** Once P0 + P1 fixes ship, run 5–10 unguided cold-test sessions with real music fans and vinyl collectors (watching them complete Landing → Album Search → 300 DPI Export without hints), capturing verbatim quotes and photos of real printed posters before investing in growth loops (`/grow-app`).
