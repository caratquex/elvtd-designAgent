# Phase 5 — Ship (Winner Lock → UI Kit & Refinement)

Once the user selects a winning Hi-Fi direction, systemize it into a permanent production design system before scaling across additional pages or states.

## 1. Finalize `DESIGN.md`

Upgrade `DESIGN.md` from exploration brief to source-of-truth specification:
- Lock exact **Main** (all 4+ weights), **Display**, and **Accent** fonts + type scale (`h1`–`caption`, line-height, tracking).
- Lock finalized **OKLCH tokens** (`--surface-base`, `--surface-elevated`, `--surface-contrast`, `--ink-primary`, `--ink-muted`, `--accent-*`) with verified contrast.
- Lock UI Kit primitives and component variants (`Button`, `Input`, `Card`, `Badge`, `Tabs`/`Dialog`) matching the project's chosen UI library.

## 2. Extract Reusable UI Kit

- Promote shared components out of the winning direction into the project's component library (`src/components/ui/` or an interactive `/ui-kit` reference view) so new pages reuse locked tokens and states automatically.
- Clean up discarded exploration routes only if the user asks to prune them.

## 3. Continuous Production Polish via `impeccable`

Hand off ongoing build-out and edge-case hardening directly to **`impeccable`**:
- `harden` (error states, empty states, loading, i18n, long text)
- `adapt` (mobile & container responsiveness)
- `animate` (purposeful motion & reduced-motion support)
- `polish` & `clarify` (final micro-copy and finish pass)
- Re-run **`web-design-guidelines`** on newly built production pages.
