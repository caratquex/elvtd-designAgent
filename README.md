# ELVTD (`elvtd`)

A lean, pure-Markdown, **6-phase interactive design skill** for AI coding agents. Designed to complement **`impeccable`** (anti-slop craft & steering) and Vercel **`web-design-guidelines`** (accessibility & UX audit) without duplicating them.

---

## Install Globally

Install `elvtd` alongside its two companion skills using the open `skills` CLI:

```bash
npx skills add caratquex/elvtd-designAgent -g
npx skills add pbakaus/impeccable -g
npx skills add vercel-labs/agent-skills -s web-design-guidelines -g
```

---

## How It Works (Interactive 6-Phase Router)

Invoke **`$elvtd`** openly to have the agent inspect your project and ask **"Which design phase are you in?"**, or jump straight into any phase:

| Phase | Trigger | What It Does |
|---|---|---|
| **1. Discover** | `$elvtd discover` | Separates **Aesthetic** vs. **Usability** references (any site/screenshot/Figma) and locks **`DESIGN.md`** (UI kit, `>=4`-weight Main + Display typography, OKLCH value tiers). |
| **2. Wireframe** | `$elvtd wireframe` | Structures pages via **Page Rhythm** (`opening`, `focal`, `supporting`, `contrast-break`, `closer`) and varied layout archetypes in grayscale first. |
| **3. Explore** | `$elvtd explore` | Skips Lo-Fi and spawns **2–3 parallel subagents** to build genuinely distinct, interactive Hi-Fi directions. |
| **4. Review** | `$elvtd review` | Verifies B&W / OKLCH gradient value contrast (`ΔL >= 0.20`), typography rules, and Page Rhythm, then delegates critique & distilling directly to **`impeccable`** and **`web-design-guidelines`**. |
| **5. Ship** | `$elvtd ship` | Locks the winning direction into reusable UI Kit primitives, production `DESIGN.md`, and continuous polish via **`impeccable`**. |
| **6. Figma** | `$elvtd figma` | Standalone bidirectional Figma MCP sync at any phase (Starter-safe community bridge, cached official remote MCP, or graceful screenshot/direct fallback). |

---

## Extras in This Repository

- **[`tools/`](./tools/)** *(kept outside `skills/` so there is zero agent context bloat)* — Standalone, zero-backend browser utilities (`trace-lines.html`, `connected-lines.html`, `symbol-halftone.html`) for generating custom SVG/PNG visuals when a project calls for them.
- **[`docs/figma-mcp-setup.md`](./docs/figma-mcp-setup.md)** — Starter/Free plan setup for community plugin-bridge MCP (`figma-console-mcp` / `claude-talk-to-figma-mcp`) and official `mcp.figma.com` quota caching.
