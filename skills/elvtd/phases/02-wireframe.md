# Phase 2 — Page Rhythm & Grayscale Wireframe

Lock spatial hierarchy and pacing in neutral grayscale before introducing color.

## Page Rhythm Reference

| Role (`data-rhythm`) | Weight | Density | Job |
|---|---|---|---|
| `opening` | 5 / 5 | Low–Med | Immediate clarity, primary visual centerpiece, clear action |
| `focal` | 5 / 5 | Medium | Flagship interactive showcase, workflow, or key proof |
| `supporting` | 3 / 5 | Med–High | Scannable capabilities, specs, architecture, or pricing |
| `contrast-break` | 2 / 5 | Low | Surface inversion, metric strip, or manifesto pause to reset focus |
| `closer` | 4 / 5 | Low | Decisive final action and grounded footer |

**Layout Archetypes (`data-layout`):** `split-screen`, `centered`, `2-column`, `f-shape`, `asymmetrical`, `bento`, `editorial-full-bleed`, `sticky-scroll`, `ticker-strip`, `comparison-matrix`.

## Steps

1. **Sequence the Cadence:** Assign each section a `data-rhythm` role and `data-layout` archetype. Rotate layouts so consecutive sections never repeat `role + layout` or stack identical layouts back-to-back, and place at least one `contrast-break` on pages with `>= 4` sections.
2. **Build Grayscale Wireframe:** Render directly inside the project's existing stack (`neutral-50` to `neutral-900`), keeping the hero section open per **Shared System Defaults** in [`SKILL.md`](../SKILL.md).

**Done when:** Every `<section>` carries `data-rhythm` and `data-layout` with valid cadence, the grayscale wireframe renders cleanly in the target repo, and the user approves structure before skipping Lo-Fi into `explore`.
