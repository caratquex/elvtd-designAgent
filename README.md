# ELVTD (`elvtd`)

A lean, pure-Markdown, **6-phase interactive design skill** for AI coding agents. Combines **seeded creative direction**, **Page Rhythm** wireframing, **parallel Hi-Fi exploration**, and a **blind studio-bar subagent critic loop** while delegating craft steering and a11y directly to **`impeccable`** and Vercel **`web-design-guidelines`**.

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
| **1. Discover** | `$elvtd discover` | Separates **Aesthetic** vs. **Usability** references, generates a random design seed to expand unconstrained palette/type/rhythm choices, and locks **`DESIGN.md`**. |
| **2. Wireframe** | `$elvtd wireframe` | Builds **3 bare-bones grayscale wireframe versions** (**Centered**, **Split-Screen / 2-Column**, **F-Shape / Asymmetrical**) using **Page Rhythm** (`opening`, `focal`, `supporting`, `contrast-break`, `closer`) and equal outer edges. |
| **3. Explore** | `$elvtd explore` | Skips Lo-Fi and spawns **2–3 parallel subagents** with distinct seeds to build genuinely differentiated, interactive Hi-Fi directions from the chosen wireframe. |
| **4. Review** | `$elvtd review` | Captures `1440`/`768`/`390` + B&W screenshots and runs a **fresh-context blind critic subagent loop** ([`CRITIC_PROMPT.md`](./skills/elvtd/CRITIC_PROMPT.md)) until studio bar (`>= 9.0/10`) with plateau guard, paired with **`impeccable`** and **`web-design-guidelines`**. |
| **5. Ship** | `$elvtd ship` | Locks the winning direction into reusable UI Kit primitives, production `DESIGN.md`, and continuous polish via **`impeccable`**. |
| **6. Figma** | `$elvtd figma` | Standalone bidirectional Figma MCP sync at any phase (Starter-safe community bridge, cached official remote MCP, or graceful screenshot/direct fallback). |

You can also invoke **`$elvtd ux`** anytime on demand to audit/apply always-on UX & interaction defaults or get tailored pattern recommendations logged into `DESIGN.md`.

---

## Extras in This Repository

- **[`UI_DESIGN_SYSTEM.md`](./skills/elvtd/UI_DESIGN_SYSTEM.md)** — Disclosed `4px/8px` spacing & typography token system, responsive type scale, CSS custom properties, Figma variable mapping, and viewport-fit framing rules for 3D models/focal visuals across all sections.
- **[`UX_INTERACTION_CRAFT.md`](./skills/elvtd/UX_INTERACTION_CRAFT.md)** — Two-tier UX & interaction craft guide separating silent always-on defaults (perception, ergonomics, continuity, reliability) from trigger-based contextual recommendations (touch physics, optimistic/local-first state, faceted discovery, AI interaction).
- **[`tools/`](./tools/)** *(kept outside `skills/` so there is zero agent context bloat)* — Standalone, zero-backend browser utilities (`trace-lines.html`, `connected-lines.html`, `symbol-halftone.html`) for generating custom SVG/PNG visuals when a project calls for them.
- **[`docs/figma-mcp-setup.md`](./docs/figma-mcp-setup.md)** — Starter/Free plan setup for community plugin-bridge MCP (`figma-console-mcp` / `claude-talk-to-figma-mcp`) and official `mcp.figma.com` quota caching.
