# Positioning & Messaging

## Competitive Alternatives
Anchored to [CUSTOMER.md](CUSTOMER.md):
- **Non-consumption (blank wall / generic IKEA poster):** Zero effort, zero design anxiety, but completely impersonal.
- **Etsy / Redbubble / Amazon album posters ($18–$55):** Ready to hang, but expensive, inconsistent print quality, and missing niche, indie, or unreleased albums.
- **Canva / Figma / Photoshop DIY:** Full control, but 45–90 minutes of tedious tracklist alignment, color sampling, and 300 DPI bleed math—and easy to look amateur.
- **Generic "Album Poster Maker" web apps:** Fast one-click output, but marred by watermarks, surprise export paywalls, forced logins, or low-res PNGs.
- **Framing a physical vinyl LP ($30–$50+):** Maximum authenticity, but expensive and you cannot listen to the record while it is sealed in a frame.

## Unique Attributes → Value Themes
Every claim below reflects Pressroom's actual shipped capabilities today (Phase 7 `influence-psychology` skipped; zero invented proof or fake scarcity):

| Attribute | Value ("so what") | Proof |
|---|---|---|
| Instant iTunes search + bulk tracklist parser | Go from thinking of an album to a balanced poster in under 60 seconds — zero manual track typing | Live `/api/itunes` search (`AlbumSearchModal.tsx`) + regex tracklist parser (`posterStore.ts`) |
| Automatic 5-color palette sampling | Paper, ink, and color swatches match your album sleeve as if a designer picked them | Client-side median-cut extraction in `colorUtils.ts` |
| 5 archival vinyl/Swiss layout frameworks | Looks like a boutique gallery or record-store print, never a generic Canva template | 5 live archetypes (`cosmos`, `palette`, `minimal`, `split`, `modern`) with Side A/B & `33⅓ RPM` stamp options |
| True 300 DPI PNG/PDF + Vector SVG export | Crisp enough to print at `18×24″` or `A2` and drop straight into an off-the-shelf frame | Multi-pipeline export in `CanvasArea.tsx` (`jsPDF`, native SVG, 300 DPI canvas multiplier) |
| 100% free, in-browser, zero accounts or watermarks | Spend zero time worrying about surprise paywalls, signups, or logos stamped on your art | Local HTML5 Canvas + `localStorage`, MIT open-source repo |

## Best-Fit Customer
- **Primary:** Music fans and gift-givers who want a specific, meaningful album framed on their wall without paying $30–$55 on Etsy or spending an hour wrestling with Canva.
- **Secondary:** Vinyl collectors curating a listening corner, and indie artists prepping release or merch-table prints on a zero-dollar design budget.

## Market Category
- **Category:** Free In-Browser Music Print Studio (a dedicated subcategory of custom wall-art / poster makers — distinct from generic Canva templates and paid print-on-demand Etsy shops).

## One-Liner
> "Turn any album you love into a crisp, 300 DPI gallery poster you can print and frame today — free, in 60 seconds, with zero signup or watermarks."

## Brand Script (StoryBrand)
- **Character:** A music lover staring at a blank wall (or hunting for a deeply personal gift) who cares about one specific album.
- **Problem:**
  - *External:* Etsy charges $20–$55+ and misses niche releases, while Canva takes an hour of tedious alignment.
  - *Internal:* Fear that a DIY print will look amateur or print blurry at frame size.
  - *Philosophical:* The albums that shaped you shouldn't stay buried inside a streaming app.
- **Guide:** Pressroom — an independent, free music print studio grounded in real vinyl sleeve and Swiss modernist craft.
- **Plan:** (1) Search any album or drop your own art → (2) Pick a gallery style → (3) Download a 300 DPI file sized for standard off-the-shelf frames.
- **Call to Action:** Start Designing Free (no account required).
- **Failure:** Another blank wall, a generic store poster, or $45 spent on a mediocre print.
- **Success:** A museum-grade print of *your* album hanging on the wall that makes friends ask *"Where did you buy that?"*

## Key Messages
- **SUCCESs Diagnostic Score (Phase 6 `made-to-stick`):**
  - **Baseline:** **29 / 60 (5 / 10 — forgettable/jargony)**: Simple `6`, Unexpected `4`, Concrete `6`, Credible `6`, Emotional `4`, Stories `3`. Weakest traits are **Stories**, **Unexpected**, and **Emotional** due to Curse-of-Knowledge engineering terms (*"Client-Side Color Quantization"*, *"Baked Alpha Edge Blending"*, *"Optical didone whisper serif"*).
  - **Target post-rewrite:** **48 / 60 (8 / 10 — sticky & concrete)**.
- **Phase 7 (`influence-psychology`) Status:** `skipped` (100% free tool with no paywall/upsell today; all trust & proof statements below are verified true).

| Surface | Message | Status |
|---|---|---|
| Landing Hero (`HeroSection.tsx`) — *Commander's Intent: free gallery poster in 60s* | **Headline:** `"Make Music Visible."` · **Subhead:** `"Skip the $45 Etsy markup and the hour in Canva. Search any album, pull its exact colors and tracklist in seconds, and download a crisp 300 DPI print sized for standard frames—free, with zero signup or watermarks."` *(SUCCESs: 28/60 → 50/60)* | done (2026-12-12) |
| Features Grid (`FeaturesSection.tsx`) — *Kill Curse of Knowledge jargon* | Replace `"Raw Tracklist Extraction"` → `"Type an album, skip the typing"`; `"Client-Side Color Quantization"` → `"Colors pulled straight from the sleeve"`; `"Baked Alpha Edge Blending"` → `"Drag anything, zero harsh seams"`; `"300 DPI Museum Press Export"` → `"Sized for IKEA, Target & local print shops"`. *(SUCCESs: 22/60 → 48/60)* | done (2026-12-12) |
| Template Showcase (`TemplateShowcase.tsx`) | Replace typography jargon (`"optical didone whisper serif"`) with concrete music-vibe descriptions and rename `"Open Archetype"` → `"Try This Style"`. *(SUCCESs: 26/60 → 46/60)* | done (2026-12-12) |
| Final CTA (`FinalCTA.tsx`) | Replace `"Step into the drafting atelier."` → `"Put your favorite album on your wall tonight."` · **CTA:** `"Make Your First Poster Free"`. *(SUCCESs: 30/60 → 48/60)* | done (2026-12-12) |
| Editor Unboxing Prompt (`EditorLayout.tsx`) — *Commander's Intent: pick your album now* | `"Which album belongs on your wall? Search any release to auto-fill cover art, colors, and tracklist in one click."` *(New surface — Target: 49/60)* | done (2026-12-12) |
| Export Popover & Post-Export Guide (`EditorLayout.tsx`) — *Commander's Intent: print with confidence* | **Header:** `"Download for Print"` · **Post-download card:** `"Saved at 300 DPI ([Preset]). Print on 200gsm uncoated matte paper at any local or online print shop—fits standard off-the-shelf frames."` *(SUCCESs: 25/60 → 48/60)* | done (2026-12-12) |
| Empty Saved Gallery (`PosterGallery.tsx`) | `"Your wall collection starts here. Save posters as you go to build a matching 2- or 3-print set on this device."` *(SUCCESs: 28/60 → 45/60)* | done (2026-12-12) |
| Error Recovery Strings (`AlbumSearchModal`, `Sidebar`, `CanvasArea`) | **Search fail:** `"Couldn't reach the album catalog right now. [Retry] or [Upload your cover art manually]."` · **Bulk paste fail:** `"Couldn't spot any tracks—paste one per line like '01. Song Title 3:45'."` · **Export fail:** `"Export didn't finish ([reason]). [Try PNG instead] or [Retry]."` *(SUCCESs: 20/60 → 46/60)* | done (2026-12-12) |
