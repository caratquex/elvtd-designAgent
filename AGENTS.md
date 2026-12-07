# Repository Contributor Guide (`elvtd-designAgent`)

This repository distributes the portable **`elvtd`** pure-Markdown design skill (`skills/elvtd/`), standalone browser graphic utilities (`tools/`), and Figma MCP documentation (`docs/`).

## Conventions

- **Pure Markdown, zero bloat:** Keep `skills/elvtd/` strictly Markdown (`SKILL.md` + `CRITIC_PROMPT.md` + `UI_DESIGN_SYSTEM.md` + `UX_INTERACTION_CRAFT.md` + `phases/*.md`) with zero Node scripts, npm dependencies, or bundled project templates.
- **Delegate, don't duplicate:** Rely on companion skills `impeccable` (anti-slop craft, critique, polish, hardening) and `web-design-guidelines` (a11y & UX audit) rather than re-writing overlapping rules inside `skills/elvtd/`.
- **Design-native terminology:** Use **Page Rhythm (Visual Cadence)** with roles `opening`, `focal`, `supporting`, `contrast-break`, `closer`.
- **Keep `tools/` outside `skills/`:** Standalone HTML generators live in `tools/` so `npx skills add` installs only the lean skill folder.
- **Strict defaults with explicit `DESIGN.md` overrides:** `Inter`, `Geist`, `Instrument Serif`, and `Impact` stay rejected by default unless the user explicitly logs an exception under `## Overrides` in a target project's `DESIGN.md`.
