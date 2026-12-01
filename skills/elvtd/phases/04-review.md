# Phase 4 — Review (Layout, B&W Value & Impeccable Audit)

Run unbiased verification before presenting directions—preferably inside a **fresh-context read-only critic subagent**.

## Steps

1. **Viewport, Edge & B&W Audit:** Inspect renders across **Desktop (`1440`)**, **Tablet (`768`)**, and **Mobile (`390`)**, checking both color and grayscale (`filter: grayscale(100%)` or desaturated captures):
   - **Hero & fold:** Hero fits the first screen cleanly at every width, mobile places text first, and no visual gets awkwardly sliced by the fold.
   - **Equal edges & overflow:** Consistent outer container width from `header` to unified `footer`, uniform image aspect ratios per row, and zero `overflow-x`.
   - **B&W value hierarchy:** Focal points, primary CTAs, surface tiers, and gradients (`OKLCH ΔL >= 0.20`) separate cleanly in grayscale.
2. **System & Rhythm Check:** Verify every **Shared System Default** in [`SKILL.md`](../SKILL.md) (unless listed under `DESIGN.md` `## Overrides`) and confirm Page Rhythm sections have zero consecutive `role + layout` duplicates.
3. **Delegate to Companion Skills:**
   - Invoke **`impeccable`**: run `critique` (heuristic UX review), `distill` (strip excess prose/chrome so layout explains), and targeted steering (`polish`, `clarify`, `bolder`, `quieter`, `layout`, `typeset`) where needed.
   - Invoke **`web-design-guidelines`**: audit semantic HTML, focus/keyboard states, contrast ratios, form labels, and responsive behavior (`file:line` fixes).
4. **Fix Blocking Issues:** Apply fixes for every failed check and re-verify before presenting directions.

**Done when:** Every direction passes `1440`/`768`/`390` fold and equal-edge checks, B&W value inspection, all `SKILL.md` defaults, `impeccable` critique/distill, and `web-design-guidelines` with blocking findings resolved and a concise direction comparison ready for the user.
