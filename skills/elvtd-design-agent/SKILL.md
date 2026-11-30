---
name: elvtd-design-agent
description: >-
  Orchestrate high-craft interactive web apps and landing pages from intake to
  locked design system, Page Rhythm grayscale wireframe, 2-3 parallel Hi-Fi
  directions (skipping Lo-Fi), automated anti-slop and grayscale value audit
  gates (integrating Impeccable and Vercel web-design-guidelines), on-demand
  bidirectional Figma MCP sync, and final UI Kit extraction. Use when designing,
  prototyping, elevating, or auditing web interfaces or Figma-linked UI.
---

# ELVTD Design Agent

Structured, taste-enforced workflow for interactive web apps and landing pages—built around pre-build design system locking, **Page Rhythm (Visual Cadence)** wireframing, skipping Lo-Fi straight into **2–3 parallel Hi-Fi directions**, automatic deterministic + visual B&W audit gates, and **on-demand bidirectional Figma MCP sync**.

---

## 1. Adaptive Entry Detection (Start at the Right Stage)

Inspect what the user gives you in their first prompt and jump directly to the matching entry stage—never force redundant steps:

| User Input Signal | Entry Stage | Action |
|---|---|---|
| Blank idea / product concept only | **Stage 1 (Intake)** | Propose 2–3 Aesthetic & Usability directions or ask 2 concise clarifying questions; draft `.design-agent/brief.json`. |
| URLs, screenshots, moodboard, or inspiration links | **Stage 1 → 2** | Spawn `elvtd-reference-scout` (if multi-source) to extract **Aesthetic DNA** vs. **Usability Patterns** into `brief.json`, then lock `DESIGN.md`. |
| Figma file / selection link | **Stage 1/2 (Figma Pull)** | Check `references/06-figma-sync.md` (use cached read / Community bridge first), pull design context & variables, map into `DESIGN.md`, then build interactive web prototype. |
| No Figma / Figma unavailable | **Graceful No-Figma** | Ask user for reference screenshot(s) **or** build directly from brief without Figma. |
| Existing coded app or landing page | **Stage 5 (Audit & Elevate)** | Run `scripts/check-all.mjs`, `scripts/grayscale-audit.mjs`, and `elvtd-design-critic` (`impeccable` + `web-design-guidelines`), then propose targeted elevation or 2–3 Hi-Fi redesign directions. |

---

## 2. Subagent Topology (Parallel Exploration & Fresh-Eyes Review)

Leverage specialized subagents cleanly defined in `./agents/`:

1. **[elvtd-reference-scout](./agents/elvtd-reference-scout.md)** *(read-only, optional)* — Splits multi-URL / screenshot inputs into Aesthetic DNA vs. Usability Patterns without polluting main context. Notes login-walled links needing user screenshots.
2. **[elvtd-direction-builder](./agents/elvtd-direction-builder.md)** *(write-enabled, spawn **2–3 in parallel**)* — Each instance owns one isolated directory (`src/directions/dir-a/`, `dir-b/`, `dir-c/`). Receives locked `DESIGN.md` + `/wireframe` + its unique creative brief so directions never collapse into lazy palette swaps.
3. **[elvtd-design-critic](./agents/elvtd-design-critic.md)** *(read-only, fresh context)* — Runs `scripts/check-all.mjs` + `scripts/grayscale-audit.mjs`, inspects Color & Grayscale PNGs visually, applies `impeccable` critique + `web-design-guidelines`, and returns a strict `PASS`/`FAIL` report with `file:line` fixes.
4. **[elvtd-asset-smith](./agents/elvtd-asset-smith.md)** *(write-enabled, opt-in only)* — Invoked only when the project calls for bespoke procedural graphics (via the sibling `elvtd-asset-forge` skill).

*Sequential Fallback:* If running in an environment without subagent spawning, execute each direction and the critic pass sequentially in isolated steps—keeping the critic evaluation strictly objective using the deterministic validator outputs and rendered grayscale screenshots.

---

## 3. Core Workflow Stages (Playbooks in `./references/`)

Load only the reference file needed for the current stage:

1. **Multi-Source Reference Intake** → [01-references.md](./references/01-references.md)
   - Any inspiration source works (Godly, Cosmos, Are.na, Savee, Behance, Refero, Lapa Ninja, Siteinspire, Mobbin, Awwwards, The FWA, live sites, screenshots, Figma frames).
   - Separate **Aesthetic References** (color mood, type voice, graphic motifs) from **Usability References** (IA, flows, ergonomics).
   - Ask for screenshots if a reference URL is behind a login wall.
2. **Pre-Build Design System Lock** → [02-design-system.md](./references/02-design-system.md)
   - Scaffold workspace if needed (`node scripts/scaffold-sandbox.mjs --target . --ui-kit shadcn|daisyui`).
   - Query curated non-slop font pairings (`node scripts/query-data.mjs --fonts <mood>`).
   - Lock `DESIGN.md` **before** writing Hi-Fi UI: UI kit anchor (`shadcn/ui`, `daisyUI`, `Material 3`, `iOS HIG`), **Main typeface (>= 4 weights)** + **Display typeface**, banned slop defaults (`Inter`, `Geist`, `Instrument Serif`, `Impact`), and OKLCH luminance strategy.
3. **Page Rhythm & Grayscale Wireframe** → [03-page-rhythm.md](./references/03-page-rhythm.md)
   - Query cadences (`node scripts/query-data.mjs --rhythm <type>`).
   - Compose `/wireframe` using **Page Rhythm** roles (`opening`, `focal`, `supporting`, `contrast-break`, `closer`) and varied layout archetypes (`split-screen`, `centered`, `2-column`, `f-shape`, `asymmetrical`, `bento`, `editorial-full-bleed`, `sticky-scroll`, `ticker-strip`, `comparison-matrix`).
4. **Skip Lo-Fi → Parallel Hi-Fi Directions** → [04-hifi-explore.md](./references/04-hifi-explore.md)
   - Never spend cycles on intermediate Lo-Fi styling. Branch directly from `/wireframe` into **2–3 finished Hi-Fi directions** (`/dir-a`, `/dir-b`, `/dir-c`) via parallel `elvtd-direction-builder` subagents.
5. **Automatic Pre-Review Gate** → [05-auto-audit-gate.md](./references/05-auto-audit-gate.md)
   - **Mandatory before showing directions to the user:**
     1. Run `node scripts/check-all.mjs <target>` (typography, OKLCH gradient `ΔL`, anti-slop & Page Rhythm repetition).
     2. Start dev/preview server cleanly and run `node scripts/grayscale-audit.mjs --url <http://localhost:PORT/dir-x> --out .design-agent/audits --name dir-x`.
     3. Spawn fresh-context `elvtd-design-critic` to inspect `-compare.png` (Color | Grayscale), apply `impeccable` critique/distill, and check `web-design-guidelines`.
     4. Auto-fix any errors and re-run until clean, then present the directions with a concise audit & B&W value summary.
6. **Bidirectional Figma MCP Sync (Starter-Safe & On-Demand)** → [06-figma-sync.md](./references/06-figma-sync.md)
   - **Never auto-push unasked.** Push only when the user asks (2–3 directions or winner + UI Kit).
   - Prioritize **Community Plugin Bridge** (`figma-console-mcp` / `claude-talk-to-figma-mcp`) on Starter/Free plans, cache official `mcp.figma.com` reads in `.design-agent/figma-cache/`, append `?clean=1` before Code-to-Canvas captures so `DevBar` is hidden, and gracefully fall back to screenshots or direct builds when Figma isn't available.
7. **Lock Winner → Full UI Kit & Refine** → [07-uikit-extract.md](./references/07-uikit-extract.md)
   - Once the user selects a direction, populate `/ui-kit`, update `DESIGN.md` with finalized OKLCH tokens/typography/components, and build out remaining pages/states against that locked system.

---

## 4. Non-Negotiable Rules & Overrides

- **Strict by default**: Banned fonts (`Inter`, `Geist`, `Instrument Serif`, `Impact`), `< 4` main font weights, flat-value gradients (`OKLCH ΔL < 0.18`), cliché AI copy, redundant eyebrow pill badges, and consecutive duplicate `data-rhythm`+`data-layout` sections are rejected automatically.
- **Explicit user overrides only**: Never add overrides on your own. Only when the user explicitly requests an exception (e.g., *"client requires Inter"*), record it under `## Overrides` in `DESIGN.md` (`- allow-font: Inter`) so validators allow that specific case.
- **Optional Asset Forge**: Only activate the `elvtd-asset-forge` skill (and `elvtd-asset-smith`) when the project genuinely benefits from custom tracking overlays, seeded line systems, or symbol-halftone textures.
