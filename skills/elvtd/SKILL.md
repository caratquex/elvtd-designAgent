---
name: elvtd
description: >-
  Interactive 6-phase design workflow for web apps and landing pages: dual-track
  references & DESIGN.md lock (discover), Page Rhythm grayscale wireframes
  (wireframe), 2-3 parallel Hi-Fi directions skipping Lo-Fi (explore), grayscale
  value audit delegating craft & a11y to Impeccable and web-design-guidelines
  (review), UI kit extraction (ship), and Starter-safe bidirectional Figma MCP
  sync (figma). Use when designing, wireframing, exploring, reviewing, or
  syncing UI with Figma.
---

# ELVTD — Interactive Design Workflow

A lean, phase-based design router pairing ELVTD workflow discipline with **`impeccable`** (anti-slop, craft & steering) and **`web-design-guidelines`** (accessibility & UX compliance).

## Interactive Phase Routing

1. **No explicit phase given** (e.g., `$elvtd` or *"help me design this"*):
   - Briefly scan the workspace (`DESIGN.md`, routes/components, Figma links if any).
   - Ask the user **"Which design phase are you in?"** using the 6-phase menu below and highlight the natural next phase. Never auto-run blindly.
2. **Explicit phase or clear intent given** (e.g., `$elvtd explore`, *"wireframe this"*, *"sync with figma"*):
   - Skip the menu and read **only** the matching phase file below.

| Phase | Trigger | Focus | Guide |
|---|---|---|---|
| `1. discover` | `$elvtd discover` | Dual-track refs (*Aesthetic* vs. *Usability*) & lock `DESIGN.md` | [01-discover.md](./phases/01-discover.md) |
| `2. wireframe` | `$elvtd wireframe` | **Page Rhythm** cadence & grayscale layout structure | [02-wireframe.md](./phases/02-wireframe.md) |
| `3. explore` | `$elvtd explore` | Skip Lo-Fi → build **2–3 parallel Hi-Fi directions** | [03-explore.md](./phases/03-explore.md) |
| `4. review` | `$elvtd review` | B&W / OKLCH value check + delegate to `impeccable` & `web-design-guidelines` | [04-review.md](./phases/04-review.md) |
| `5. ship` | `$elvtd ship` | Lock winning direction → extract UI Kit & production polish | [05-ship.md](./phases/05-ship.md) |
| `6. figma` | `$elvtd figma` | Standalone bidirectional Figma MCP pull/push at any stage | [06-figma.md](./phases/06-figma.md) |

## Non-Negotiable ELVTD Guardrails

Default rules below apply strictly unless the user explicitly logs an exception under `## Overrides` in `DESIGN.md`:

- **Pre-build lock:** Never generate Hi-Fi directions until `DESIGN.md` locks the UI kit, typography, and color/value strategy.
- **Typography discipline:** Main typeface loads `>= 4` weights (`400/500/600/700`) paired with an expressive Display typeface. **Reject `Inter`, `Geist`, `Instrument Serif`, and `Impact`** unless overridden by user request.
- **Color discipline (60/30/10 + OKLCH value):** Allocate color with the **60/30/10 rule** (60% dominant base surface, 30% secondary surface/structural ink, 10% deliberate accent) and keep genuine light-to-dark brightness contrast on gradients and layered surfaces (`OKLCH ΔL >= 0.20`).
- **Restraint on copy & containers:** Zero redundant text, secondary tags, or eyebrows—let the layout do the explaining. Never nest containers inside containers, and minimize containers/cards overall (especially in the hero section).
- **No unsolicited code-like wording:** Avoid code-like decorative text or separators (`//`, middle dot `·`, leading `-`) in UI headings, labels, and copy unless the user explicitly asks for that aesthetic.
- **Delegate, don't duplicate:** Hand off anti-slop distilling, UX critique, micro-polish, motion, and accessibility checks directly to **`impeccable`** and **`web-design-guidelines`** (if absent, tell the user: `npx skills add pbakaus/impeccable -g` and `npx skills add vercel-labs/agent-skills -s web-design-guidelines -g`).
