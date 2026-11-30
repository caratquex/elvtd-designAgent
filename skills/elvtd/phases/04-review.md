# Phase 4 — Review (B&W Value Check + Impeccable & Vercel Audit)

Verify structural hierarchy, tonal contrast, and craft before presenting work—ideally in a **fresh-context read-only subagent** so review stays unbiased.

## 1. ELVTD-Specific Checks

1. **Grayscale Value Inspection:** View rendered directions in B&W (`filter: grayscale(100%)` or desaturated capture) on desktop and mobile:
   - Do focal points, primary CTAs, and nested surface tiers pop cleanly without color?
   - Does every gradient show real light-to-dark value separation (`OKLCH ΔL >= 0.20`), or did it flatten into uniform gray?
2. **Typography & Rhythm Audit:**
   - Confirm zero banned defaults (`Inter`, `Geist`, `Instrument Serif`, `Impact`) unless explicitly listed under `## Overrides` in `DESIGN.md`.
   - Confirm Main typeface loads `>= 4` weights (`400/500/600/700`) and adjacent `<section>` tags don't repeat `data-rhythm` + `data-layout`.
3. **Defaults Compliance (Unless Overridden in `DESIGN.md`):**
   - **60/30/10 color balance** respected across base surface, secondary/ink, and accent.
   - Zero redundant text, secondary tags, or eyebrows.
   - Zero nested containers and minimal card/container usage (especially in the hero section).
   - Zero unsolicited code-like wording or decorative punctuation (`//`, middle dot `·`, `-`).

## 2. Delegate Directly to Companion Skills

Never reinvent review rules already solved better by installed skills—invoke them directly:
1. **`impeccable`**:
   - Run **`critique`** for UX/visual heuristic review.
   - Run **`distill`** to cut redundant text, duplicate tags, and unnecessary chrome (*"let the layout do the explaining"*).
   - Apply targeted steering (`polish`, `clarify`, `bolder`, `quieter`, `layout`, `typeset`) where critique flags weakness.
2. **`web-design-guidelines`**:
   - Audit semantic HTML, keyboard/focus states, contrast ratios, form labels, and responsive stability; fix reported `file:line` issues.

**Next step:** Fix any blocking findings, summarize how the directions differ + B&W/audit status concisely, and ask the user which direction wins (or move to **Phase 5 `ship`** / **Phase 6 `figma`**).
