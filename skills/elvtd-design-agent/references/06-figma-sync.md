# Stage 6 — Bidirectional Figma MCP Sync (Starter-Safe & On-Demand)

Supports full round-trip design collaboration (**Figma ⇄ Code**) while protecting **Starter / Free Figma plan** quotas (20 official read calls/month) and handling environments without Figma cleanly.

---

## 3-Tier Connection Strategy

### Tier 1 (Preferred on Starter / Free Plans): Community Plugin Bridge
When configured (`figma-console-mcp` or `claude-talk-to-figma-mcp` connected to a local Figma Desktop plugin):
- Read node trees, Auto Layout, text, styles, and variables with **no monthly official API quota cap**.
- Programmatically write frames, Auto Layout containers, design variables, and updates straight onto your open Figma Desktop canvas.
- Setup instructions: see `docs/figma-mcp-setup.md`.

### Tier 2 (Quota-Protected): Official Remote Figma MCP (`https://mcp.figma.com/mcp`)
When using Figma's official remote server (`figma` MCP tools):
- **Mandatory Local Cache (`.design-agent/figma-cache/`):**
  - Before calling `get_design_context` or `get_variable_defs` on a `fileKey` + `nodeId`, check `.design-agent/figma-cache/<fileKey>-<nodeId>.json`.
  - **Never re-read the same unchanged frame twice.** Save every response immediately to `.design-agent/figma-cache/`.
  - Ask the user to select the exact **parent frame** (rather than scraping an entire page tree node-by-node) so 1 call captures the full context.
- **Reserve Official Calls for `generate_figma_design` (*Code to Canvas*):**
  - Remember: official MCP read quotas follow the **owner plan of the Figma file** (20/mo on Starter/Drafts). Keep reads minimal and save quota for high-leverage Code-to-Canvas frame captures.

### Tier 3 (Graceful No-Figma Fallback)
If neither Figma MCP server is connected/authenticated—or the user doesn't have a Figma file:
- **Never block the workflow.**
- Ask the user for reference screenshot(s) **or** proceed directly to build from prompt + `DESIGN.md` + dual-track references.

---

## On-Demand Push Rule (Code → Figma)

**Never push to Figma automatically during exploration.** Wait until the user explicitly asks (e.g., *"push Direction A & B to Figma"*, *"send the winner + UI kit to Figma"*):
1. Ensure local dev server is running.
2. Always navigate to the clean capture URL **`?clean=1`** (e.g., `http://localhost:5173/dir-a?clean=1`) so the sandbox `DevBar` is hidden and never captured into Figma layers.
3. Capture via `generate_figma_design` (Official MCP) **or** create structured frames via `use_figma` / Tier 1 Community bridge (`create_frame` + variables).
4. Record the target Figma URL + timestamp in `.design-agent/brief.json`.

## Pulling Figma Canvas Edits Back to Code (Figma → Code)

When the user edits a pushed frame in Figma and shares the updated selection link/node:
1. Fetch the updated selection once and cache it as a new snapshot under `.design-agent/figma-cache/`.
2. Compare against the previous cached snapshot / existing React code: update **copy, spacing, token values, and section order** cleanly—**preserving** existing React state hooks, animations, and event handlers rather than blindly overwriting interactive components with flat static markup.
3. Re-run `scripts/check-all.mjs` + `scripts/grayscale-audit.mjs` after syncing to confirm Figma edits didn't break typography, gradient value contrast, or accessibility.
