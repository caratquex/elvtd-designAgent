# Phase 6 — Bidirectional Figma MCP Sync (Independent & Starter-Safe)

Pull Figma frames into code or push coded prototypes/UI kits back to Figma at **any** phase, while protecting Starter/Free plan quotas (`20 official calls/month`).

## Connection Tiers (Auto-Detect)

1. **Tier 1 (Preferred on Starter/Free): Community Plugin Bridge** (`figma-console-mcp` / `claude-talk-to-figma-mcp`)
   - Connects over local WebSocket to Figma Desktop with unlimited read/write access to frames, Auto Layout, and variables. See `docs/figma-mcp-setup.md` for config.
2. **Tier 2 (Quota-Protected): Official Remote Figma MCP** (`https://mcp.figma.com/mcp`)
   - Remember: read quota follows the **file owner's plan** (`20/mo` on Starter/Drafts).
   - **Mandatory Local Cache:** Save every read (`get_design_context`, `get_variable_defs`) to `.design-agent/figma-cache/<fileKey>-<nodeId>.json`. Never re-read an unchanged frame.
   - Ask the user to select the parent frame so 1 read captures full context.
3. **Tier 3 (No Figma / Unavailable): Graceful Fallback**
   - Never block progress—ask the user for screenshot(s) or continue building directly without Figma.

## Pulling Figma → Code

- **Initial build:** Pull design context + variables (cache immediately), map into `DESIGN.md`, then implement using the project's real UI kit and Page Rhythm structure.
- **Syncing canvas edits back:** Fetch the updated frame snapshot once, diff against the previous snapshot/code, and patch **copy, spacing, tokens, and layout order**—preserving working React state, hooks, and interactions instead of overwriting components with static HTML.

## Pushing Code → Figma (On-Demand Only)

- **Never auto-push unasked.** Push only when the user explicitly requests it.
- Hide any dev/route toolbars before capturing (`?clean=1` or clean preview route).
- Use `generate_figma_design` (*Code to Canvas*) on Tier 2 or `create_frame` / `use_figma` on Tier 1/write-enabled MCP, then record the Figma link for round-trip edits.
