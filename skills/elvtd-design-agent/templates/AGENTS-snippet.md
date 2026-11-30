<!-- ELVTD-DESIGN-AGENT:START -->
## Design & Frontend Workflow (`elvtd-design-agent`)

When designing, prototyping, or auditing interactive web apps, landing pages, or Figma-linked UI in this repository, **activate and follow the `elvtd-design-agent` skill** (paired with `impeccable` and `web-design-guidelines`):

1. **Adaptive Entry**: Jump straight to the stage matching what the user provides (blank idea -> Intake, URLs/screenshots -> Dual-Track Reference extraction, Figma frame -> cached MCP context pull, existing coded UI -> Audit & Elevate). If Figma MCP is absent or unused, ask for screenshots or build directly without Figma.
2. **Pre-Build Lock**: Lock `DESIGN.md` (UI kit anchor such as `shadcn/ui` or `daisyUI`, Main typeface >= 4 weights + Display typeface, OKLCH value palette, Page Rhythm cadence) before building Hi-Fi code.
3. **Skip Lo-Fi & Parallel Exploration**: Go from a grayscale Page Rhythm wireframe directly into **2-3 parallel Hi-Fi directions** (`/dir-a`, `/dir-b`, `/dir-c`) using `elvtd-direction-builder` subagents so directions stay genuinely distinct.
4. **Strict Defaults, Explicit Overrides**: Reject `Inter`, `Geist`, `Instrument Serif`, `Impact`, `<4` main weights, flat-value gradients (`OKLCH ΔL < 0.18`), cliché AI copy, redundant eyebrow pills, and consecutive duplicate Page Rhythm sections unless explicitly logged under `## Overrides` in `DESIGN.md`.
5. **Automatic Pre-Review Gate**: Before presenting directions, automatically run `check-all.mjs`, `grayscale-audit.mjs` (visual Color | Grayscale check), `impeccable`, and `web-design-guidelines` via a fresh-context `elvtd-design-critic` subagent and fix violations.
6. **On-Demand Bidirectional Figma Sync**: Never auto-push unasked. Cache Figma reads locally to protect Starter plan quotas, hide the dev toolbar (`?clean=1`) before Code-to-Canvas captures, and diff-patch incoming Figma edits back into clean code.
<!-- ELVTD-DESIGN-AGENT:END -->
