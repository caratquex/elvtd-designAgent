# Repository Contributor Guide (`elvtd-designAgent`)

This repository is the **source package** for the portable `elvtd-design-agent` skill pack (`skills/elvtd-design-agent/` + optional `skills/elvtd-asset-forge/`), not a target web application workspace.

## Architecture & Conventions

- **Zero runtime npm dependencies**: Every script under `skills/elvtd-design-agent/scripts/` and `bin/install.mjs` must run on pure Node.js `>=22.0.0` ESM using built-in modules (`node:fs`, `node:path`, `node:os`, `node:http`, `node:child_process`, native `WebSocket`, native `fetch`).
- **Self-contained skill folders**: Keep `data/`, `scripts/`, `references/`, `agents/`, and `templates/` inside `skills/elvtd-design-agent/` (and `tools/` inside `skills/elvtd-asset-forge/`) so copying the skill folder into any external repository via `bin/install.mjs` or `npx skills add` works completely standalone.
- **Design-native terminology**: Always use **Page Rhythm (Visual Cadence)** terminology with roles `opening`, `focal`, `supporting`, `contrast-break`, `closer` across all skills, data, templates, and docs.
- **Strict defaults with explicit `DESIGN.md` overrides**: Typography, OKLCH gradient contrast, and anti-slop checks fail strictly unless the target repository's `DESIGN.md` explicitly declares an entry under `## Overrides`.
- **Self-clean templates**: `skills/elvtd-design-agent/templates/sandbox/` must itself pass `check-all.mjs` cleanly (no banned fonts, no `<4` weights, no flat-value gradients, no slop copy or consecutive rhythm duplication).

## Verification Commands

- `npm test` — runs validator, headless Edge/Chrome CDP grayscale audit, sandbox scaffold, and cross-agent installer tests.
- `npm run check:self` — lists available curated font pairings and Page Rhythm cadences from `data/*.json`.
