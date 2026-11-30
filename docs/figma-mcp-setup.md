# Bidirectional Figma MCP Setup (Starter-Safe Guide)

`elvtd-design-agent` works seamlessly across **3 tiers** depending on your Figma plan and tooling.

---

## Tier 1 (Recommended on Figma Starter / Free Plans): Community Plugin Bridge

Figma's official cloud MCP enforces strict monthly read caps on Starter/Draft files (`20 calls / month`). A **local plugin-bridge MCP** communicates directly with a development plugin running inside **Figma Desktop** over WebSocket—giving you **unlimited read + write frame/Auto Layout/variable access** with zero monthly quota limits.

### Option A: `figma-console-mcp` (by Southleft)
1. Install / run via `npx`:
   ```json
   {
     "mcpServers": {
       "figma-console": {
         "command": "npx",
         "args": ["-y", "figma-console-mcp"]
       }
     }
   }
   ```
2. Open **Figma Desktop → Plugins → Development → Import plugin from manifest** and load the bridge plugin provided by `figma-console-mcp`.

### Option B: `claude-talk-to-figma-mcp` / `cursor-talk-to-figma-mcp`
```json
{
  "mcpServers": {
    "TalkToFigma": {
      "command": "bunx",
      "args": ["cursor-talk-to-figma-mcp@latest"]
    }
  }
}
```
Start the local WebSocket socket server (`bun socket` or `npx claude-talk-to-figma-mcp`), launch the companion Figma Desktop plugin, and join the channel ID.

---

## Tier 2: Official Remote Figma MCP (`https://mcp.figma.com/mcp`)

Already configured in many environments (`~/.gemini/config/mcp_config.json`, Claude Code official plugin, or Cursor MCP settings):
```json
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

### Important Quota Rules
- **Starter / Free plans & View/Collab seats:** **20 official read calls / month** (resetting on billing cycle).
- **Important caveat:** Quota follows the **plan that owns the Figma file**, not just your seat—a Dev/Full seat reading a file inside a Starter Drafts folder still hits the 20/month Starter limit.
- **Professional / Organization Dev or Full seat:** 200 calls/day.

### How `elvtd-design-agent` Protects Your Quota
1. Every official read (`get_design_context`, `get_variable_defs`) is immediately cached to `.design-agent/figma-cache/<fileKey>-<nodeId>.json`.
2. The agent checks the cache first and **never re-reads the same unchanged frame twice**.
3. Before calling `generate_figma_design` (*Code to Canvas*), always point at the clean capture URL (`?clean=1`) so the sandbox `DevBar` is hidden.
4. Pushes only happen **on demand** when you explicitly ask (never automatically).

---

## Tier 3: No Figma Available / No Figma Ref

If neither Figma MCP server is connected or you don't have a Figma design yet:
- Drop reference **screenshots** into the chat, OR
- Tell the agent to **build directly** from your prompt and `DESIGN.md` without Figma.
