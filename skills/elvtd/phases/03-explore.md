# Phase 3 — Explore (Parallel Hi-Fi Directions)

Skip Lo-Fi styling. Branch directly from `DESIGN.md` and **the chosen wireframe layout** into **2–3 genuinely distinct interactive Hi-Fi directions**, honoring **Shared System Defaults** in [`SKILL.md`](../SKILL.md).

## Steps

1. **Define Distinct Hypotheses:** Differentiate each direction by Display typeface pairing, surface value polarity, and Page Rhythm variation:
   - **Direction A:** Faithful synthesis of Aesthetic + Usability references.
   - **Direction B:** Inverted surface polarity + distinct Display typeface + reordered Page Rhythm.
   - **Direction C:** Bold interactive-forward focal composition (asymmetrical or split spotlight with expressive motion).
   Pre-load any shared fonts in root layout/HTML before dispatching builders so parallel workers stay isolated.

2. **Dispatch Parallel Subagents:** Spawn **2–3 isolated builder subagents in parallel**—one per direction—each owning only its own output path/route (e.g., `src/directions/dir-a/`, `dir-b/`, `dir-c/`). Require real working interactivity (tabs, toggles, previews, state changes), real product/subject visuals in the hero, and text-first stacking on mobile. *(If subagent tools are unavailable, build each direction sequentially in isolated passes.)*

3. **Run Audit Gate:** Transition directly into [`04-review.md`](./04-review.md) before presenting final directions to the user.

**Done when:** 2–3 genuinely differentiated interactive Hi-Fi directions exist in isolated routes/folders and are handed straight to `04-review.md`.
