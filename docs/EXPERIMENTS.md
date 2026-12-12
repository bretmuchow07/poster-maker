# Experiments

## Experiment Cards

### EXP-001 — Default 300 DPI Print Calibration + Post-Export Print Guide
- **Hypothesis:** We believe first-time export quality and post-download user confidence will increase if Pressroom defaults to `300 DPI` on a standard frame preset (`18×24″` or `A3`), hides DPI pills on `SVG`, and displays a plain-English Print & Frame Guide after download, because visitors no longer accidentally export blurry `72 DPI` files or feel stranded wondering how to print them.
- **Type:** Usability test + instrumentation check (5–10 cold users in deferred Phase 1b)
- **Primary metric & threshold (pre-committed):** ≥85% of first-time exports run at `300 DPI` or `SVG`, and ≥4/5 post-export confidence rating in cold user sessions.
- **Guardrail metric:** Client-side export render completes in `<3s` on desktop and `<6s` on mobile with `0` uncaught export errors.
- **Decision rule (pivot / persevere / iterate):** Persevere if both thresholds pass; iterate paper/print guidance wording or default export format if users still hesitate on frame sizing.
- **Result & verdict:** Implemented (2026-12-12) — ready for Lighthouse & Phase 1b cold user testing.

### EXP-002 — Album-First Editor Unboxing + "Press Proof Drop" Signature Moment
- **Hypothesis:** We believe cold visitors will reach their first completed poster in ≤3 steps and `<60s` if `/editor` greets new sessions with a dismissible `"Which album belongs on your wall?"` search prompt and the `300ms` `"Press Proof Drop"` swatch cascade, because users immediately personalize *their* music instead of staring at a blank `"Artist Name"` wireframe.
- **Type:** Cold-session task completion test (5–10 music fans)
- **Primary metric & threshold (pre-committed):** ≥70% of first-time visitors go from Landing → completed personalized album poster in ≤3 steps and `<60s`.
- **Guardrail metric:** Zero friction for repeat/power users (1-click dismiss, auto-hidden once any album is imported or uploaded).
- **Decision rule (pivot / persevere / iterate):** Persevere if ≥70% complete under 60s; simplify onboarding prompt or surface direct search bar on the landing hero if drop-off happens before Search opens.
- **Result & verdict:** Implemented (2026-12-12) — ready for Lighthouse & Phase 1b cold user testing.

### EXP-003 — Hero Asset WebP/AVIF + `next/font/google` + Undo Clone Fix
- **Hypothesis:** We believe Core Web Vitals will enter the green zone if we shrink hero/showcase PNGs (`~4.9 MB → ~180 KB` WebP/AVIF via `next/image`), replace the render-blocking Google Fonts CSS `@import` with `next/font/google`, and stop deep-cloning Base64 `backgroundImage` strings in `posterStore.ts`, because network payload and main-thread JSON serialization are the primary bottlenecks.
- **Type:** Lab & field performance benchmark (Lighthouse + Chrome Performance trace)
- **Primary metric & threshold (pre-committed):** Lighthouse Performance ≥90 (mobile & desktop), `LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`, `TTFB < 800ms`.
- **Guardrail metric:** Zero visual regression in poster canvas rendering, font availability on canvas, or `300 DPI` export fidelity.
- **Decision rule (pivot / persevere / iterate):** Persevere if all four vitals hit target thresholds; profile remaining Fabric.js render cycles or `CanvasArea` bundle chunking if INP or LCP remains above threshold.
- **Result & verdict:** Implemented (2026-12-12) — ready for Lighthouse & Core Web Vitals verification.

## Experiment Backlog
| Idea | ICE (impact/confidence/ease) | Status |
|---|---|---|
| Default `300 DPI` + standard frame preset + dynamic px readout + hide DPI on `SVG` | 9 / 9 / 9 (9.0) | implemented (2026-12-12 — awaiting cold tests) |
| Serve hero/showcase assets via `next/image` (`avif`/`webp`) + `next/font/google` | 9 / 9 / 8 (8.7) | implemented (2026-12-12 — awaiting Lighthouse) |
| Stop deep-cloning Base64 `backgroundImage` in `posterStore.ts` undo snapshots + guard `document.fonts.check()` | 8 / 9 / 8 (8.3) | implemented (2026-12-12 — awaiting trace) |
| Album-first `/editor` unboxing prompt + `"Press Proof Drop"` swatch cascade | 9 / 8 / 7 (8.0) | implemented (2026-12-12 — awaiting cold tests) |
| Fix light-mode `--text3` (`#5c5957`) & active export format pill contrast (`--accent-foreground`) | 7 / 10 / 9 (8.7) | implemented (2026-12-12) |
| Wire desktop Hero `FLOATING_TILES` to `<Link href="/editor?template=...">` | 7 / 9 / 9 (8.3) | implemented (2026-12-12) |
| Replace native `alert()`/`confirm()` with inline export error banner, Gallery 6s Undo toast, & Settings 2-step reset | 8 / 9 / 8 (8.3) | implemented (2026-12-12) |
| De-jargon Landing Hero, Features, Template Showcase, and Final CTA copy (SUCCESs pass) | 8 / 8 / 9 (8.3) | implemented (2026-12-12) |
| Post-export `"Print & Frame Guide"` confirmation card + inline export spinner | 8 / 8 / 8 (8.0) | implemented (2026-12-12 — awaiting cold tests) |
| Actionable error recovery on Bulk Paste, Album Search, & Manual Upload + 4s Undo pill on canvas removal | 7 / 9 / 8 (8.0) | implemented (2026-12-12) |
| Demote competing `btn-primary` buttons in Sidebar + label desktop toolbar nav & cut duplicate GitHub links | 7 / 8 / 8 (7.7) | implemented (2026-12-12) |
| Snapshot state before `createNewPoster()` (`Ctrl+Z` recovery) + collapse redundant `Fit` zoom button | 6 / 9 / 9 (8.0) | implemented (2026-12-12) |
| Custom Pressroom `src/app/not-found.tsx` 404 page + Gallery/Settings serif alignment + `?view=` Back-button sync + delete unused starter SVGs | 6 / 9 / 8 (7.7) | implemented (2026-12-12) |
| Framed-on-wall mockup preview & 1-click social share image (Instagram / TikTok / Reddit) | 9 / 7 / 5 (7.0) | pending (P2) |
