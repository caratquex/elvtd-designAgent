---
name: elvtd-asset-forge
description: >-
  Opt-in procedural asset generator skill for projects that need bespoke visual
  graphics, tracking overlays, seeded geometric line systems, or tactile
  symbol-halftone filters instead of generic stock or muddy AI illustrations.
  Activate ONLY when the project explicitly benefits from custom visual assets.
---

# ELVTD Asset Forge (Opt-In Only)

**Scope rule:** This skill is **strictly optional per project**. Never generate decorative graphic clutter when clean typography, product screenshots, and negative space are stronger. Activate this skill (or invoke the `elvtd-asset-smith` subagent) only when a project's aesthetic calls for bespoke procedural graphics or stylized image treatments.

---

## Included Zero-Backend Starter Generators (`./tools/`)

Open any HTML file directly in a browser (or serve locally) to interactively tune parameters and export production-ready `.svg` / `.png` files into your project's `public/assets/` or `src/assets/` folder:

1. **[trace-lines.html](./tools/trace-lines.html)** — *Image Tracking Overlay*
   - Auto-detects high-contrast regions or lets you drag custom tracking bounding boxes with telemetry labels and connecting guide lines.
   - Exports **Composite PNG**, **Transparent Overlay PNG**, or **Vector SVG**.
2. **[connected-lines.html](./tools/connected-lines.html)** — *Seeded Radial Line Network*
   - Deterministic seeded (`mulberry32`) geometric origin-to-node vector generator (`organic`, `balanced`, or `orbital` distribution; `square`, `landscape`, or `portrait` framing).
   - Exports clean **Vector SVG** and **Transparent PNG**.
3. **[symbol-halftone.html](./tools/symbol-halftone.html)** — *Tactile Symbol & Halftone Filter*
   - Maps image luminance onto crisp selectable geometric symbols (`plus`, `square`, `diagonal`, `concentric`, `target`, `dot`) with threshold, scale, and transparent-alpha controls.
   - Exports **Vector SVG** and **PNG**.

---

## Vibe-Coding a Custom Project Asset Generator

When none of the 3 starter generators match the project's aesthetic DNA:
1. Inspect `DESIGN.md` and `.design-agent/brief.json` for exact OKLCH palette colors, line weight, and surface mood.
2. Build a small, single-file local HTML/Canvas/SVG micro-tool in `.design-agent/tools/<asset-name>.html` featuring:
   - Deterministic `seed` input (so results are reproducible across revisions)
   - Palette selectors locked to `DESIGN.md` tokens
   - Both **SVG** (prefer vector for crisp scaling) and **Transparent PNG** download buttons
3. Export final production assets into `public/assets/` or `src/assets/` and save the seed + parameters in `.design-agent/assets.json`.
