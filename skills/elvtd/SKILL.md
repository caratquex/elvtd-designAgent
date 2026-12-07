---
name: elvtd
description: >-
  Six-phase web UI workflow. Use when seeding creative direction and locking
  DESIGN.md (discover), planning multi-layout Page Rhythm wireframes
  (wireframe), building parallel Hi-Fi directions (explore), running a blind
  subagent critic loop and Impeccable audit (review), extracting a UI kit
  (ship), syncing frames via Figma MCP (figma), or applying/auditing UX &
  interaction craft defaults and recommendations (ux).
---

# ELVTD

Phase router for web apps and landing pages, combining seeded creative direction, a blind studio-bar critic loop, and direct delegation to **`impeccable`** and **`web-design-guidelines`**.

## Phase Routing

1. **No explicit phase given:** Scan workspace (`DESIGN.md`, routes/components, Figma links), ask **"Which design phase are you in?"** with the table below, highlight the natural next phase, and stop for the user's pick.
2. **Phase or intent given:** Read **only** the matching phase guide.

| Phase | Trigger | Focus | Guide |
|---|---|---|---|
| `1. discover` | `$elvtd discover` | Seeded direction, dual-track refs & `DESIGN.md` lock | [01-discover.md](./phases/01-discover.md) |
| `2. wireframe` | `$elvtd wireframe` | Simple multi-layout grayscale wireframes (Page Rhythm) | [02-wireframe.md](./phases/02-wireframe.md) |
| `3. explore` | `$elvtd explore` | Skip Lo-Fi into seeded parallel Hi-Fi directions | [03-explore.md](./phases/03-explore.md) |
| `4. review` | `$elvtd review` | Blind subagent critic loop (B&W + `1440`/`768`/`390`) + `impeccable` & a11y | [04-review.md](./phases/04-review.md) |
| `5. ship` | `$elvtd ship` | Lock winner into production UI kit | [05-ship.md](./phases/05-ship.md) |
| `6. figma` | `$elvtd figma` | Starter-safe bidirectional Figma MCP sync | [06-figma.md](./phases/06-figma.md) |

- **On-demand UX & interaction craft (`$elvtd ux`):** Read [`UX_INTERACTION_CRAFT.md`](./UX_INTERACTION_CRAFT.md) directly anytime to audit/apply Tier 1 defaults, recommend product-matched Tier 2 patterns for `DESIGN.md`, or implement specific named UX/interaction patterns.

## Shared System Defaults

Apply every rule below across all phases unless the user explicitly logs an exception under `## Overrides` in `DESIGN.md`:

- **Pre-build lock:** Lock `DESIGN.md` (UI kit, typography, color/value tokens) before generating Hi-Fi code.
- **Typography:** Load `>= 4` weights (`400`, `500`, `600`, `700`) for the Main typeface and pair a distinct Display typeface; reject `Inter`, `Geist`, `Instrument Serif`, and `Impact` by default. Default to `16px` body, unitless `line-height`, proportional `em` tracking (`-2%` = `-0.02em`, tight negative tracking on `40px+` headings), normal word spacing, `>= 1.25x` scale steps, `<= 65ch` measure, `tabular-nums` on aligned numbers, and natural wrapping with zero fixed-height text clipping.
- **Spacing & UI/UX system:** Use semantic tokens on a `4px` base / `8px` primary grid (`4–8px` related, `12–16px` siblings, `24–32px` groups, `48–96px` sections) with parent-controlled `gap`, non-compounded `padding`, strict proximity hierarchy (`group gap > inner gap`), and WCAG touch targets (`>= 44px` mobile / `>= 24px` web). Consult [`UI_DESIGN_SYSTEM.md`](./UI_DESIGN_SYSTEM.md) when setting spacing/type scales, building components, refining layout density, or mapping Figma variables.
- **Interaction & UX craft:** Apply Tier 1 Always-On Defaults silently and pitch product-matched Tier 2 Contextual Recommendations during `discover` / `ship` (logging accepted picks under `Interaction & UX Patterns` in `DESIGN.md`, or exceptions under `## Overrides`) per [`UX_INTERACTION_CRAFT.md`](./UX_INTERACTION_CRAFT.md).
- **Color (60/30/10 + perceptually uniform OKLCH value):** Allocate 60% dominant base surface, 30% secondary surface/structural ink, and 10% deliberate accent, keeping genuine light-to-dark value contrast (`OKLCH ΔL >= 0.20`) on gradients and surface steps.
- **Equal edges & clean shell:** Share one outer container width and gutter from `header` through a unified closing `footer`. Align text to consistent vertical grid lines, keep image aspect ratios uniform per row, and separate sections with open space or full-width ground shifts rather than hairlines, boxed grounds, or floating overlays.
- **Hero above the fold:** Frame the hero within the first viewport (`100svh`) across desktop (`1440`), tablet (`768`), and mobile (`390`)—H1 (`<= 3` lines), concise lead, max 2 actions, text first on mobile, and real product/subject visuals that end whole above the fold or bleed full-width cleanly.
- **Viewport-fit visuals, 3D models & ornaments (all sections):** Across **every section**, scale every 3D model, canvas, diagram, or focal visual proportionally to the active viewport (`width` and `height`) so the subject stays unclipped across `1440`, `768`, and `390` (unless an intentional full-bleed background crop). Reserve real layout flow space for decorative/attached graphics so modules stay whole and clear of copy and controls across widths and zoom.
- **Open canvas & flat hierarchy:** Render full-bleed atmospheric 3D, shaders, and outer ornaments directly on the open section ground—separate from contained editorial/UI columns—using minimal framing and single-layer surfaces. Lead straight with the primary H1 and direct copy without filler tags or eyebrows.
- **Plain editorial copy:** Write headings, labels, and UI copy in natural language; reserve code-style punctuation (`//`, middle dots, leading hyphens) strictly for briefs requesting a code aesthetic.
- **Silent protocol:** Keep design seeds, subpattern derivation math, score thresholds, and internal critic-loop mechanics out of UI copy and user-facing design discussions (surface critic findings only when reporting a review plateau).
- **Delegate craft & a11y:** Hand off UX critique, anti-slop distilling, polish, motion, hardening, and accessibility checks to **`impeccable`** and **`web-design-guidelines`** (if missing, prompt user to install via `npx skills add pbakaus/impeccable -g` and `npx skills add vercel-labs/agent-skills -s web-design-guidelines -g`).
