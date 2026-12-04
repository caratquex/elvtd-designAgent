# Phase 6 — Bidirectional Figma MCP Sync

Pull Figma frames into code or push coded routes/UI kits back to Figma at any phase while protecting Starter/Free quotas (`20 official calls/month`). Setup details live in `docs/figma-mcp-setup.md` inside the `elvtd-designAgent` repo.

## Connection Tiers

1. **Tier 1 — Community Plugin Bridge (Preferred on Starter/Free):** `figma-console-mcp` or `claude-talk-to-figma-mcp` over local WebSocket for unlimited read/write frames, Auto Layout, and variables.
2. **Tier 2 — Official Remote Figma MCP (`https://mcp.figma.com/mcp`):** Read quota follows the **file owner's plan** (`20/mo` on Starter/Drafts). Cache every read immediately in `.design-agent/figma-cache/<fileKey>-<nodeId>.json` and read parent frames rather than individual child layers.
3. **Tier 3 — No Figma MCP Connected:** Flag the missing Tier 1/2 MCP upfront (never scrape `figma.com` in a browser) and request exported PNG + Dev Mode font/spacing specs.

## Steps

- **Pull (Figma to Code):** Check `.design-agent/figma-cache/` first and never re-read an unchanged node. Pull exact fonts, tokens, and Auto Layout into `DESIGN.md` (per [`../UI_DESIGN_SYSTEM.md`](../UI_DESIGN_SYSTEM.md)) while pairing a rendered screenshot to preserve full-bleed floating visuals and optical effects; on canvas-edit pulls, diff against the previous snapshot and patch copy, spacing, tokens, and section order while preserving working React hooks and interactions.
- **Push (Code to Figma, on-demand only):** Push only when explicitly asked. Hide dev/route toolbars (`?clean=1` or clean preview route), push via `generate_figma_design` or Tier 1/write tools (binding `Spacing` variables & type styles per [`../UI_DESIGN_SYSTEM.md`](../UI_DESIGN_SYSTEM.md) where supported), and record the resulting Figma URL.

**Done when:** Official Figma reads are cached locally without redundant fetches, pulled edits preserve interactive code logic, or user-requested clean captures/frames succeed with the Figma link reported.
