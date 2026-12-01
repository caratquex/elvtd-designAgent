---
name: elvtd
description: >-
  Six-phase web UI workflow. Use when locking DESIGN.md (discover), planning
  Page Rhythm wireframes (wireframe), building parallel Hi-Fi directions
  (explore), running grayscale value and Impeccable audits (review), extracting
  a UI kit (ship), or syncing frames via Figma MCP (figma).
---

# ELVTD

Phase router for web apps and landing pages, delegating craft and accessibility to **`impeccable`** and **`web-design-guidelines`**.

## Phase Routing

1. **No explicit phase given:** Scan workspace (`DESIGN.md`, routes/components, Figma links), ask **"Which design phase are you in?"** with the table below, highlight the natural next phase, and stop for the user's pick.
2. **Phase or intent given:** Read **only** the matching phase guide.

| Phase | Trigger | Focus | Guide |
|---|---|---|---|
| `1. discover` | `$elvtd discover` | Dual-track refs and `DESIGN.md` lock | [01-discover.md](./phases/01-discover.md) |
| `2. wireframe` | `$elvtd wireframe` | Simple multi-layout grayscale wireframes (Page Rhythm) | [02-wireframe.md](./phases/02-wireframe.md) |
| `3. explore` | `$elvtd explore` | Skip Lo-Fi into parallel Hi-Fi directions | [03-explore.md](./phases/03-explore.md) |
| `4. review` | `$elvtd review` | B&W value check + `impeccable` & `web-design-guidelines` | [04-review.md](./phases/04-review.md) |
| `5. ship` | `$elvtd ship` | Lock winner into production UI kit | [05-ship.md](./phases/05-ship.md) |
| `6. figma` | `$elvtd figma` | Starter-safe bidirectional Figma MCP sync | [06-figma.md](./phases/06-figma.md) |

## Shared System Defaults

Apply every rule below across all phases unless the user explicitly logs an exception under `## Overrides` in `DESIGN.md`:

- **Pre-build lock:** Lock `DESIGN.md` (UI kit, typography, color/value tokens) before generating Hi-Fi code.
- **Typography:** Load `>= 4` weights (`400`, `500`, `600`, `700`) for the Main typeface and pair a distinct Display typeface; reject `Inter`, `Geist`, `Instrument Serif`, and `Impact` by default. Keep tight negative tracking on `40px+` display headings, `>= 1.25x` scale steps, `>= 13px` minimum text, and `<= 65ch` body measure.
- **Color (60/30/10 + OKLCH value):** Allocate 60% dominant base surface, 30% secondary surface/structural ink, and 10% deliberate accent, keeping genuine light-to-dark value contrast (`OKLCH ΔL >= 0.20`) on gradients and surface steps.
- **Equal edges & clean shell:** Share one outer container width and gutter from `header` through a unified closing `footer`. Align text to consistent vertical grid lines, keep image aspect ratios uniform per row, and separate sections with open space or full-width ground shifts rather than hairlines, boxed grounds, or floating overlays.
- **Hero above the fold:** Frame the hero within the first viewport (`100svh`) across desktop (`1440`), tablet (`768`), and mobile (`390`)—H1 (`<= 3` lines), concise lead, max 2 actions, text first on mobile, and real product/subject visuals that end whole above the fold or bleed full-width cleanly.
- **Open canvas & flat hierarchy:** Render hero content directly on the open canvas with minimal card framing and single-layer surfaces (flat, unnested containers). Lead straight with the primary H1 headline and direct copy so layout explains the product without filler tags or eyebrows.
- **Plain editorial copy:** Write headings, labels, and UI copy in natural language; reserve code-style punctuation (`//`, middle dots, leading hyphens) strictly for briefs requesting a code aesthetic.
- **Delegate craft & a11y:** Hand off UX critique, anti-slop distilling, polish, motion, hardening, and accessibility checks to **`impeccable`** and **`web-design-guidelines`** (if missing, prompt user to install via `npx skills add pbakaus/impeccable -g` and `npx skills add vercel-labs/agent-skills -s web-design-guidelines -g`).
