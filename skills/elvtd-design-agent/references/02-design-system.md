# Stage 2 — Pre-Build Design System Lock (`DESIGN.md`)

**Lock the design system before generating any Hi-Fi UI.** Unanchored LLMs drift toward generic defaults across components and directions.

## 1. Anchor on a Real UI Library

Pick and record `UI_KIT` in `DESIGN.md` before writing layout code:
- **Interactive Web / SaaS / Landing Pages:** `shadcn/ui` (clean Radix/Base-UI + Tailwind v4 primitives) or `daisyUI` (when themeable semantic utility components fit best).
- **Mobile / Cross-platform:** `iOS HIG` or `Material 3` patterns when targeting mobile-feel web apps.
- If the target repository already uses a UI component library, detect and lock onto it rather than inventing duplicate primitives.

## 2. Typography Rules (Strict by Default)

Query curated non-slop pairings first:
```bash
node <skillDir>/scripts/query-data.mjs --fonts "<mood or keywords>"
```

1. **Main Typeface (Body + UI + Subheadings):**
   - Must load **at least 4 distinct weights** (`400, 500, 600, 700` or a variable range covering `400..700`) so hierarchy works through crisp weight contrast without messy color hacks.
2. **Display Typeface (Hero & Editorial Anchor):**
   - Choose an expressive Display typeface reflecting the project's soul (e.g., warm human serif like `Hedvig Letters Serif` / `Fraunces`, technical grotesque like `Space Grotesk` / `Syne`, or digital matrix accent like `Doto`).
3. **Banned Default Fonts (Hard Error unless Overridden):**
   - `Inter`, `Geist`, `Instrument Serif`, `Impact`.

## 3. Color & Grayscale Value Rules (OKLCH)

- AI palettes fail most often when colors share identical brightness—so gradients and layered cards collapse into flat mid-gray in black-and-white.
- Define surfaces with deliberate **lightness (`L`) tiers**:
  - `--surface-base` vs. `--surface-elevated` (`|ΔL| >= 0.03` or clear hairline border)
  - `--surface-contrast` for intentional Contrast Breaks (`|ΔL| >= 0.65` against base)
- **Gradients:** Every CSS/Tailwind gradient must span real light-to-dark value transition (`OKLCH ΔL >= 0.25` target, `>= 0.18` hard minimum).

## 4. Explicit User Overrides (`## Overrides`)

Never weaken defaults on your own. Only when the user explicitly requests an exception (e.g., *"use Inter for client brand compliance"*), add an entry under `## Overrides` in `DESIGN.md`:
- `- allow-font: Inter`
- `- allow-flat-gradient: hero-ambient` (or `all`)
- `- allow-slop-rule: <rule-id>`
- `- allow-single-typeface: true`
