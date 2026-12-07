# Phase 3 — Explore (Seeded Parallel Hi-Fi Directions)

Skip Lo-Fi styling. Branch directly from `DESIGN.md` and **the chosen wireframe layout** into **2–3 genuinely distinct interactive Hi-Fi directions**, honoring **Shared System Defaults** in [`SKILL.md`](../SKILL.md).

## Steps

1. **Seed & Differentiate Hypotheses:** Keep the task's primary seed for **Direction A** (faithful synthesis of `DESIGN.md` + Aesthetic/Usability references) and generate fresh distinct seeds for **Direction B** and **Direction C** so unconstrained choices diverge genuinely rather than collapsing into palette swaps:
   - **Direction A:** Faithful synthesis anchored on `DESIGN.md`.
   - **Direction B:** Inverted surface polarity + distinct Display typeface + seed-derived tonal accent and reordered Page Rhythm.
   - **Direction C:** Bold interactive-forward focal composition (asymmetrical or split spotlight with seed-derived radii, texture, and expressive motion).
   Pre-load shared fonts in root layout/HTML before dispatching builders so parallel workers stay isolated.

2. **Dispatch Parallel Subagents:** Spawn **2–3 isolated builder subagents in parallel**—one per direction—each owning only its own output path/route (e.g., `src/directions/dir-a/`, `dir-b/`, `dir-c/`). Apply the `4px/8px` spacing and typography defaults from [`../UI_DESIGN_SYSTEM.md`](../UI_DESIGN_SYSTEM.md) plus Tier 1 interaction/motion/reliability defaults and any `DESIGN.md` Tier 2 patterns from [`../UX_INTERACTION_CRAFT.md`](../UX_INTERACTION_CRAFT.md), require real working interactivity (tabs, toggles, previews, state changes), place real product/subject visuals in the hero, size every 3D model and focal visual across **all sections** to fit cleanly inside the device viewport (`1440`, `768`, `390`) without clipping, stack text first on mobile, and keep any direction switcher collapsed to a non-intrusive corner toggle by default. *(If subagent tools are unavailable, build each direction sequentially in isolated passes.)*

3. **Enter Blind Review Gate:** Transition directly into [`04-review.md`](./04-review.md) before presenting final directions to the user.

**Done when:** 2–3 genuinely differentiated interactive Hi-Fi directions exist in isolated routes/folders and are handed straight to `04-review.md`.
