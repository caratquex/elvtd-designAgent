# Stage 7 — Lock Winner → Full UI Kit (`/ui-kit`) & Continuous Refinement

Once the user selects a winning Hi-Fi direction (e.g., `/dir-b`), convert its visual choices into a permanent, reusable system before building additional pages or states.

## 1. Extract the System into `DESIGN.md`

Update `DESIGN.md` so it shifts from exploration brief to production specification:
- Lock exact **Main** (all 4+ weights), **Display**, and **Accent Mono** typefaces + scale (`h1`..`caption`, line heights, letter spacing).
- Document finalized **OKLCH color tokens** (`--surface-base`, `--surface-elevated`, `--surface-contrast`, `--ink-primary`, `--ink-muted`, `--accent-*`, semantic states) with measured `L` values.
- Lock **UI Kit primitives** (`Button` variants, `Input`, `Card`, `Badge`, `Dialog`/`Tabs` anchored on `shadcn/ui` or `daisyUI`).
- Record any optional **Asset Forge** presets/seeds in `.design-agent/assets.json` so bespoke graphics stay consistent on inner pages.

## 2. Populate `/ui-kit` Route (Live Interactive Component Gallery)

Build out `src/routes/UiKit.tsx` showing live interactive instances from the winning direction:
1. Typography scale specimen (every weight from 400 to 700+ and Display hierarchy)
2. OKLCH surface, ink, and gradient swatches (showing live B&W readability via the `DevBar` toggle)
3. Core interactive UI primitives (`Button` states, form controls, tabs, cards, navigation) using the locked `UI_KIT`
4. Page Rhythm section archetypes extracted as reusable layout blocks

## 3. Multi-Page Expansion & Refinement Loop

When building subsequent pages (pricing, docs, product details, dashboard views) or refining the winner:
- Enforce the locked `DESIGN.md` tokens across every new component.
- Use `impeccable` steering skills (`/polish`, `/clarify`, `/harden`, `/animate`, `/distill`) to elevate micro-interactions, empty/error states, and copy clarity.
- Re-run `check-all.mjs` + `grayscale-audit.mjs` on every newly built route before handoff (and push `/ui-kit` or new pages to Figma on demand when requested).
