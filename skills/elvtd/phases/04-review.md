# Phase 4 — Review (B&W Value Check + Impeccable & Vercel Audit)

Run unbiased verification before presenting directions—preferably inside a **fresh-context read-only critic subagent**.

## Steps

1. **B&W Value Audit:** Inspect desktop and mobile renders in grayscale (`filter: grayscale(100%)` or desaturated capture). Verify focal points, primary CTAs, and surface tiers separate clearly without color, and confirm gradients span clear lightness contrast (`OKLCH ΔL >= 0.20`).
2. **System & Rhythm Check:** Verify every **Shared System Default** in [`SKILL.md`](../SKILL.md) (unless explicitly listed under `DESIGN.md` `## Overrides`) and confirm Page Rhythm sections have zero consecutive `role + layout` duplicates.
3. **Delegate to Companion Skills:**
   - Invoke **`impeccable`**: run `critique` (heuristic UX review), `distill` (strip excess prose/chrome so layout explains), and targeted steering (`polish`, `clarify`, `bolder`, `quieter`, `layout`, `typeset`) where needed.
   - Invoke **`web-design-guidelines`**: audit semantic HTML, focus/keyboard states, contrast ratios, form labels, and responsive behavior (`file:line` fixes).
4. **Fix Blocking Issues:** Apply fixes for every failed check and re-verify before presenting directions.

**Done when:** Every direction passes B&W visual inspection, all `SKILL.md` Shared System Defaults, `impeccable` critique/distill, and `web-design-guidelines` with blocking findings resolved and a concise comparison of directions ready for the user.
