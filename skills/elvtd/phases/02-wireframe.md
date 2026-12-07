# Phase 2 — Simple Multi-Layout Wireframes (Page Rhythm)

Lock spatial structure and pacing using bare-bones grayscale wireframes before exploring Hi-Fi color.

## Page Rhythm & Core Layouts

- **Roles (`data-rhythm`):** `opening` (immediate clarity and main visual), `focal` (flagship showcase or proof), `supporting` (scannable capabilities or specs), `contrast-break` (tonal inversion or whitespace pause), `closer` (final CTA unified with footer).
- **5 Core Layouts (`data-layout`):** `centered`, `2-column`, `f-shape`, `split-screen`, `asymmetrical` *(plus full-bleed stage when flagship photography/product anchors the hero)*.

## Steps

1. **Keep Wireframes Bare-Bones:** Render plain neutral blocks (`neutral-50` to `neutral-900`) with draft headlines, real-length copy slots, and labeled placeholder rectangles (`[Hero visual]`, `[Product demo]`) for ordinary media—or a **simplified grayscale silhouette** whenever type-to-subject interplay is central to the brief (unstyled type, open hero canvas, zero icons, shadows, color, or interactivity).
2. **Build 3 Layout Versions:** Render three simple switchable wireframe variants inside the project stack so layout structures can be compared quickly:
   - **Version A — Centered:** strong central axis and focused vertical cadence.
   - **Version B — Split-Screen / 2-Column:** side-by-side copy and visual balance.
   - **Version C — F-Shape / Asymmetrical:** left scan rail with staggered or offset visual weight.
3. **Apply Cadence & Equal Edges:** Tag every `<section>` with `data-rhythm` and `data-layout`. Rotate archetypes so adjacent sections differ cleanly, include at least one `contrast-break` on `>= 4`-section pages, unify CTA + footer into one closing section, keep one outer container width/gutter top to bottom per **Shared System Defaults** in [`SKILL.md`](../SKILL.md), and apply IA, ergonomics, and visual-weight defaults (`information scent`, `progressive disclosure`, `natural mapping`, `figure-ground segregation`, `visual weight`, `Fitts's law`) from [`../UX_INTERACTION_CRAFT.md`](../UX_INTERACTION_CRAFT.md).

**Done when:** 3 simple grayscale wireframe versions render cleanly with a lightweight switcher, every section obeys Page Rhythm cadence and equal outer edges, and the user picks 1 winning layout (or section mix) before moving to `explore`.
