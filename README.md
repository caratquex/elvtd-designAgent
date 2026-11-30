# ELVTD Design Agent (`elvtd-design-agent`)

A **portable AI design agent skill pack** engineered to eliminate generic "AI slop" UI and give coding agents real design discipline—portable across **Antigravity / T3 Code**, **Claude Code**, **Cursor**, and **Codex**.

Inspired by the **ELVTD design workflow**, combined with `pbakaus/impeccable`, `vercel-labs/agent-skills` (`web-design-guidelines`), deterministic OKLCH/typography validators, headless grayscale audits, 4-subagent parallel orchestration, Starter-safe bidirectional Figma MCP sync, and optional procedural asset generators.

---

## Core Workflow

1. **Adaptive Entry** — Automatically detects your starting point:
   - *Blank idea* → proposes Aesthetic & Usability directions
   - *URLs / screenshots* → separates **Aesthetic DNA** from **Usability Patterns** (`elvtd-reference-scout`)
   - *Figma link* → pulls cached MCP context into code
   - *No Figma* → asks for screenshots or builds directly
   - *Existing coded UI* → runs full audit & proposes upgrades
2. **Pre-Build Design System Lock (`DESIGN.md`)** — Locks UI kit anchor (`shadcn/ui`, `daisyUI`, `Material 3`, `iOS HIG`), curated **Main (>= 4 weights) + Display** typography (`query-data.mjs`), and OKLCH value tiers *before* writing Hi-Fi code.
3. **Page Rhythm Grayscale Wireframe (`/wireframe`)** — Structures pages using intentional **Page Rhythm (Visual Cadence)** roles (`opening`, `focal`, `supporting`, `contrast-break`, `closer`) and varied layout archetypes (`split-screen`, `bento`, `f-shape`, `asymmetrical`, `editorial-full-bleed`, etc.).
4. **Skip Lo-Fi → 2–3 Parallel Hi-Fi Directions** — Dispatches isolated `elvtd-direction-builder` subagents in parallel across `/dir-a`, `/dir-b`, `/dir-c` inside a shared Vite + React + Tailwind v4 sandbox (or your existing repo framework) so directions differ genuinely in typography, surface polarity, and cadence.
5. **Automatic Pre-Review Gate** — Runs deterministic validators (`check-all.mjs`), headless Edge/Chrome CDP Color vs. Grayscale audits (`grayscale-audit.mjs`), and a fresh-context `elvtd-design-critic` (`impeccable` + `web-design-guidelines`) and fixes violations *before* presenting results.
6. **Bidirectional Figma MCP Sync (On-Demand)** — Starter-safe Tier 1 Community Bridge + cached Tier 2 Official Remote `mcp.figma.com` (`?clean=1` hides toolbar during Code-to-Canvas captures).
7. **Lock Winner → `/ui-kit` Extraction** — Distills your winning direction into reusable components and production `DESIGN.md` tokens.

---

## Quick Installation

### Option A: Universal Installer (Recommended — installs skills, subagents, rules & companion packs)

```bash
# Clone once anywhere (e.g. D:\design-agent)
git clone https://github.com/caratquex/elvtd-designAgent.git

# Install into any target web project repository
node elvtd-designAgent/bin/install.mjs --target /path/to/your-app --agents all
```

Flags:
- `--agents all|antigravity|claude|cursor|codex`
- `--no-asset-forge` (omit the optional Slide-8 procedural asset generators)
- `--skip-external` (skip `pbakaus/impeccable` and `vercel-labs/agent-skills`)
- `--dry-run` / `--uninstall`

### Option B: Direct via `skills` CLI

```bash
npx skills add caratquex/elvtd-designAgent
```

---

## Included Zero-Dependency CLI Tools (`skills/elvtd-design-agent/scripts/`)

Every validator and audit tool uses pure Node.js `>=22` ESM with **zero npm runtime dependencies**:

- `check-typography.mjs` — Blocks `Inter`, `Geist`, `Instrument Serif`, `Impact`, requires `>=4` main font weights, honors explicit `DESIGN.md` `## Overrides`.
- `check-gradients.mjs` — Computes OKLCH lightness spread (`ΔL`) across CSS and Tailwind gradients; rejects flat-value gradients (`ΔL < 0.18`) that flatten to muddy gray in B&W.
- `check-slop.mjs` — Catches cliché AI copy, redundant eyebrow pill labels, 2023/2025/2026 slop tropes, and consecutive duplicate Page Rhythm sections.
- `check-all.mjs` — Runs all three deterministic validators together (`--json` supported).
- `grayscale-audit.mjs` — Captures full-page Desktop (`1440px`) + Mobile (`390px`) screenshots via headless Chrome/Edge CDP, produces side-by-side **Color | Grayscale** PNG sheets, and computes per-section tonal dynamic range (`p95 - p5`).
- `query-data.mjs` — Local lookup over curated font pairings and Page Rhythm cadences.
- `scaffold-sandbox.mjs` — Scaffolds the Vite + React 19 + Tailwind v4 exploration sandbox (`/wireframe`, `/dir-a`, `/dir-b`, `/dir-c`, `/ui-kit`, with live B&W value toggle).

---

## Optional: `elvtd-asset-forge`

Zero-backend local HTML/Canvas/SVG generators inside [`skills/elvtd-asset-forge/tools/`](./skills/elvtd-asset-forge/tools/) (activated only when a project needs custom visuals):
- `trace-lines.html` — Image tracking bounding boxes & connecting overlays (PNG + SVG export)
- `connected-lines.html` — Deterministic seeded radial & node line networks (PNG + SVG export)
- `symbol-halftone.html` — Tactile SVG symbol / halftone image filter (PNG + SVG export)

---

## Development & Tests

```bash
npm test
npm run check:self
```
