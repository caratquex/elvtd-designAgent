# Phase 3 — Explore (Skip Lo-Fi → 2–3 Parallel Hi-Fi Directions)

Skip intermediate Lo-Fi styling. Branch directly from the locked `DESIGN.md` + grayscale wireframe into **2–3 genuinely distinct, interactive Hi-Fi directions**.

## 1. Differentiate Truly (Never Palette-Swap)

Assign each direction a clear design hypothesis:
- **Direction A:** Faithful synthesis of the user's Aesthetic + Usability references.
- **Direction B:** Contrast shift (inverted surface polarity, distinct Display typeface, re-ordered Page Rhythm).
- **Direction C:** Bold / interactive-forward exploration (asymmetrical or bento focal spotlight, expressive motion).

Pre-load any shared fonts in root layout/HTML before parallel generation so directions don't collide on root config files.

## 2. Dispatch Parallel Subagents

- When subagent tools are available, spawn **2–3 isolated builder subagents in parallel**—giving each subagent:
  1. Only its own isolated output path/route (e.g. `src/directions/dir-a/`, `dir-b/`, `dir-c/`).
  2. `DESIGN.md` + the locked wireframe structure.
  3. Its distinct Display font, OKLCH value palette, and Page Rhythm variation.
- *(Fallback if subagents aren't available: build each direction in isolated sequential passes with the same strict separation.)*

## 3. Execution Standards

- Build **real working interactivity** (tabs, toggles, previews, state transitions)—never dead boxes.
- Follow the **60/30/10 color rule** and keep gradients high-contrast in OKLCH lightness (`ΔL >= 0.20`).
- Strip redundant text, secondary tags, and eyebrows—let layout and crisp hierarchy speak.
- Never nest containers inside containers, and minimize card/container framing—especially in the hero section.
- Avoid code-like aesthetic text or punctuation (`//`, middle dot `·`, `-`) unless explicitly requested by the user.

**Next step:** Automatically run **Phase 4 (`review`)** before presenting final directions to the user.
