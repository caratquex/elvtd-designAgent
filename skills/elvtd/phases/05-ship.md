# Phase 5 — Ship (Winner Lock & Production UI Kit)

Systemize the user's selected Hi-Fi direction into reusable production primitives and finalize `DESIGN.md`.

## Steps

1. **Finalize `DESIGN.md`:** Upgrade `DESIGN.md` from exploration brief to production specification—locking exact Main (all `>=4` weights), Display, and Accent type scale (`h1`–`caption`, line-height, tracking), finalized 60/30/10 OKLCH surface/ink/accent tokens, semantic `4px/8px` CSS tokens from [`../UI_DESIGN_SYSTEM.md`](../UI_DESIGN_SYSTEM.md), finalized `Interaction & UX Patterns`, and UI kit component variants.
2. **Extract Reusable UI Kit:** Promote shared primitives (`Button`, `Input`, `Card`, `Badge`, `Tabs`, `Dialog`) aligned to [`../UI_DESIGN_SYSTEM.md`](../UI_DESIGN_SYSTEM.md) component recipes from the winning direction into the project's component library (and an interactive `/ui-kit` gallery if useful). Prune discarded exploration routes only if the user requests it.
3. **Harden & Polish via Companion Skills:**
   - Delegate production finish directly to **`impeccable`**: `harden` (error/empty/loading/i18n states), `adapt` (responsive breakpoints), `animate` (purposeful motion + reduced-motion), `clarify`, and `polish`.
   - Verify Tier 1 continuity/reliability defaults (`idempotency`, `race condition` guards, `focus management`, `scroll restoration`, `graceful degradation`) from [`../UX_INTERACTION_CRAFT.md`](../UX_INTERACTION_CRAFT.md) and surface any late Tier 2 architecture recommendations (`FSM`, `state persistence`, `local-first`/`offline-first`) when complexity warrants them.
   - Run **`web-design-guidelines`** across newly built production routes.

**Done when:** `DESIGN.md` reflects final production tokens, shared UI components are extracted from the winning direction, and `impeccable` + `web-design-guidelines` checks pass on shipped pages.
