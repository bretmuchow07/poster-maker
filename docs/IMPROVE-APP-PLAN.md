# Improve App Plan

## Context
- **Date started:** 2026-12-12
- **App:** Pressroom (`PR–001`) — Music Print Studio (100% client-side, privacy-first Next.js 16 + Fabric.js 7.1 album poster studio)
- **Target users (from Intake):** All three initial hypotheses — music fans decorating a space or making gifts, indie artists creating tour/release prints, and vinyl collectors (to be prioritized and anchored in Phase 1 `jobs-to-be-done`).
- **Perceived roughness:** Unsure whether the current experience is optimal; needs structured, evidence-first cold auditing across the full creation journey.
- **Evidence available:** None yet (zero live visitors, analytics, or support tickets). Optional `continuous-discovery` phase proposed to establish lightweight user validation.
- **Platform:** Responsive web app (Next.js App Router + Fabric.js Canvas); no native iOS app.
- **Monetization / Upsells:** 100% free, no accounts, no paywalls or upsell surfaces today (possible future tip jar).
- **Core flow to nail:** Landing → Template pick → Editor → iTunes search / bulk tracklist paste → clean poster without manual tweaking → Canvas customization → 300 DPI print export.
- **Existing docs:** Root `DESIGN.md` (v2.3.0 visual identity, tokens, archetypes, canvas/print specs) and `.impeccable/critique/` editor audits (latest 35/40). No `docs/` artifacts existed prior to this tracker.

## Phase Status
| Phase | Skill | Status | Artifact | Date |
|---|---|---|---|---|
| 1 | jobs-to-be-done (GATE) | done | CUSTOMER.md | 2026-12-12 |
| 1b (Optional) | continuous-discovery | deferred: run after P0/P1 UX & copy fixes ship so 5-10 real music fans test the polished app | CUSTOMER.md | 2026-12-12 |
| 2 | ux-heuristics | done | DESIGN.md, EXPERIMENTS.md | 2026-12-12 |
| 3 | design-everyday-things | done | DESIGN.md, EXPERIMENTS.md | 2026-12-12 |
| 4 | refactoring-ui | done | DESIGN.md, EXPERIMENTS.md | 2026-12-12 |
| 5 | microinteractions | done | DESIGN.md, EXPERIMENTS.md | 2026-12-12 |
| 6 | made-to-stick | done | POSITIONING.md, EXPERIMENTS.md | 2026-12-12 |
| 7 | influence-psychology | skipped: 100% free app with no current paywall or upsell surface (revisit if a tip jar is added) | POSITIONING.md, EXPERIMENTS.md | 2026-12-12 |
| 8 | high-perf-browser | done | DESIGN.md, EXPERIMENTS.md | 2026-12-12 |
| 9 | steve-jobs-design-review | done | PRODUCT.md, DESIGN.md, EXPERIMENTS.md | 2026-12-12 |
Statuses: pending · in-progress · awaiting-evidence · done · deferred: <reason> · skipped: <reason>

## Key Decisions
| Date | Phase | Decision | Rationale |
|---|---|---|---|
| 2026-12-12 | Intake | Focus audit on full end-to-end creation flow | User confirmed Landing → Template → Editor → iTunes/Bulk Import → Auto-Layout → Canvas → 300 DPI Export as the core flow to optimize. |
| 2026-12-12 | Intake | Skip Phase 7 (influence-psychology) | App remains 100% free with no paywall/upsell today; revisit only if a tip jar is added later. |
| 2026-12-12 | Intake | Propose optional Phase 1b (continuous-discovery) | App has zero live visitors yet; pairing heuristic audits with a lightweight real-user feedback loop avoids optimizing on opinion alone. |
| 2026-12-12 | Intake | Keep Phase 8 (high-perf-browser), skip ios-hig-design | Responsive web app (Next.js + Fabric.js) with no native iOS build. |
| 2026-12-12 | Phase 1 | Lead with Music Fans & Gift-Givers as Primary Job (Vinyl Collectors & Indie Artists secondary) | Broadest visitor pool and sharpest landing/onboarding hook while Pressroom's vinyl craft naturally delights collectors too. |
| 2026-12-12 | Phase 1 | Functional is the worst underdelivered dimension | Long-title wrapping, 14+ track QR collisions, and the post-export print/framing confidence gap directly block first-time success. |
| 2026-12-12 | Phase 1 | Optimize Big Hire (first-run export <60s) before Little Hire | At 0 visitors, turning every cold visitor into a proud, zero-wrestling first export is the #1 bottleneck. |
| 2026-12-12 | Phase 1 | Defer Optional Phase 1b (continuous-discovery) until after Phases 2-6 | Test the polished experience with real music fans instead of spending interviews uncovering known layout/copy issues. |
| 2026-12-12 | Phase 2 | Prioritize Sev-4/Sev-3 fixes by severity × frequency (default 300 DPI, album-first unboxing, post-export guide, kill native dialogs) | User chose "run all phases" + "do all recommended options"; prevents cosmetic polish before fixing Big Hire blockers. |
| 2026-12-12 | Phase 3 | Replace invalid DPI pills on SVG with constraint message, use 6s Undo toast over confirm() in Gallery, and snapshot past before createNewPoster() | Prevents user slips and makes destructive actions forgivable via Undo rather than modal interruptions. |
| 2026-12-12 | Phase 4 | Fix within Pressroom's existing atelier design system; fix light-mode --text3 & active format contrast and demote competing amber buttons | Existing Darkroom/Gallery Light palettes read cleanly in grayscale once WCAG contrast and CTA dominance are corrected. |
| 2026-12-12 | Phase 5 | Adopt "Press Proof Drop" (300ms 5-swatch cascade + paper tint cross-fade + PROOF READY flash) as Pressroom's single Signature Moment | Passes the removal test and reinforces the physical music print studio craft without slowing down frequent edits. |
| 2026-12-12 | Phase 6 | De-jargon landing & editor copy toward concrete music-fan outcomes (SUCCESs pass), keeping every claim 100% truthful | Eliminates Curse-of-Knowledge jargon while honoring the honesty guardrail. |
| 2026-12-12 | Phase 8 | Set Core Web Vitals targets (LCP < 2.5s, INP < 200ms, CLS < 0.1, TTFB < 800ms) and prioritize shrinking 4.9 MB PNGs, CSS @import fonts, and Base64 undo cloning | Cuts the largest network and main-thread bottlenecks on both landing and studio routes. |
| 2026-12-12 | Phase 9 | Accept binary verdict NOT DONE (6/10), the 6-item Cut List, and the P0/P1/P2 Outcome Roadmap in docs/PRODUCT.md | Aligns the entire product around the 3-step One Thing before pursuing user testing and growth. |

## Next Actions
- [x] Confirm the phase plan (User, 2026-12-12)
- [x] Complete Phase 1 — jobs-to-be-done (GATE) and write docs/CUSTOMER.md (Agent + User, 2026-12-12)
- [x] Complete Phases 2–9 audit journey (Phase 7 skipped; Phase 1b deferred) and populate docs/DESIGN.md, docs/POSITIONING.md, docs/EXPERIMENTS.md, and docs/PRODUCT.md (Agent, 2026-12-12)
- [x] Implement P0, P1, and back-of-the-fence P2 fixes tracked in docs/PRODUCT.md & docs/DESIGN.md (Dev, 2026-12-12)
- [ ] Run deferred Phase 1b continuous-discovery (5–10 cold tests with music fans) and consider Framed-on-Wall Mockup Preview (P2) + /grow-app for organic distribution (User + Agent, next)
