# Phase 4 — Review (Blind Subagent Critic Loop & Companion Audit)

Building is not done until an **independent blind critic subagent** scores the rendered design **`9.0/10` or higher** against our ELVTD studio bar, followed by companion code/a11y verification.

## Blind Critic Loop (Mandatory)

1. **Capture Real Viewports + Grayscale:** Render the live design in a real browser (Playwright, preview/DevTools MCP, or `impeccable shot`) and save screenshots for iteration `N` (e.g., `.design-review/iter-N/`):
   - **Desktop** (`1440x900`), **Tablet** (`768x1024`), **Mobile** (`390x844`), **every section containing a 3D model or major focal visual**, a **B&W grayscale** capture (`filter: grayscale(100%)` or desaturated), **breakpoint/wrap + browser-zoom checks** beside decorative graphics, and—when matching a target comp—an **overlay/grid diff, 1:1 typography/detail crops, and DOM bounding-box + computed-font telemetry** (via project script or an installed visual-diff/inspection skill).
2. **Spawn a Fresh Blind Critic Subagent:** Launch a brand-new subagent every iteration (strongest available vision-capable model) whose prompt contains **ONLY**:
   - `Read <screenshot paths> — that is all you get: rendered screenshots only. No code, no implementation details, no earlier iterations or critiques.`
   - **Objectivity Ladder (highest rung available):** If professional reference screenshots exist from Phase 1 (user-supplied Aesthetic/Usability inspiration), include those image paths and ask the critic to rank every design (references + candidate) by craft and taste. Otherwise use the studio-bar baseline alone.
   - The canonical critic prompt **verbatim** from [`../CRITIC_PROMPT.md`](../CRITIC_PROMPT.md)—even for target-comp reviews. Never substitute custom checklists, append rationale, or mention `9.0/10`; attach the target comp and diff/crop artifacts directly.
3. **Apply Fixes & Steer:** When score `< 9.0/10`, fix every gap the critic flagged—guided by `DESIGN.md` (and the design seed for unconstrained choices), invoking **`impeccable`** (`distill`, `polish`, `clarify`, `bolder`, `quieter`, `layout`, `typeset`) when targeted craft steering helps. When matching a user-supplied target screenshot/comp, log region-by-region visual deltas (and deliberate a11y overrides) before recapturing so local drift is rechecked alongside overall composition. Verify all **Shared System Defaults** in [`SKILL.md`](../SKILL.md) (unless overridden in `DESIGN.md`) and zero consecutive `data-rhythm` + `data-layout` duplicates.
4. **Repeat with Fresh Eyes:** Recapture screenshots (`iter-N+1`) and spawn a **new** fresh critic subagent until score `>= 9.0/10`.
5. **Plateau Guard:** If the score fails to improve for **3 consecutive iterations**, or after **6 iterations total**, stop spinning and report the plateau plus the final critique to the user.

## Final Code & Accessibility Pass

Once visual review passes `>= 9.0/10` (or hits plateau), run **`web-design-guidelines`** (semantic HTML, keyboard/focus states, contrast ratios, form labels, `file:line` fixes), verify Tier 1 runtime/interaction defaults plus any `DESIGN.md` Tier 2 patterns from [`../UX_INTERACTION_CRAFT.md`](../UX_INTERACTION_CRAFT.md), and fix any blocking issues. Keep the seed, internal score threshold, and critic procedure silent when presenting clean results per `SKILL.md`.

**Done when:** Every presented direction clears an independent blind critic score `>= 9.0/10` (or hits the plateau guard cleanly reported), passes every `SKILL.md` Shared System Default and `web-design-guidelines`, and a concise direction comparison is ready for the user.
