# UI Design System — Spacing & Typography

Apply [`SKILL.md`](./SKILL.md) **Shared System Defaults** (`DESIGN.md` lock, font baseline, open canvas, flat hierarchy, **perceptual uniformity** via `OKLCH ΔL >= 0.20`, and **visual rhythm** via `Page Rhythm` + spacing cadence) and any existing project design system first; otherwise use these tokens and defaults to structure spacing, typography, and layout. Optical balance and accessibility override rigid math.

## 1. Spacing System (`4px` Base / `8px` Grid)

Prefer multiples of `8` for layout and `4` for tight adjustments (optional `20px`, `40px`, `80px` when needed; `2px` only for optical alignment or hairline component borders).

| Token | Value | Typical usage |
|---|---:|---|
| `space/0` | `0px` | No gap |
| `space/2xs` | `4px` | Closely related content, compact icon-label gaps |
| `space/xs` | `8px` | Label-to-input, title-to-description |
| `space/sm` | `12px` | Compact padding, dense components |
| `space/md` | `16px` | Standard component padding and field gaps |
| `space/lg` | `24px` | Card padding, content groups |
| `space/xl` | `32px` | Group separation |
| `space/2xl` | `48px` | Section separation |
| `space/3xl` | `64px` | Large sections |
| `space/4xl` | `96px` | Major page sections |
| `space/5xl` | `128px` | Spacious marketing sections |

### Padding, Gap & Proximity

- Control sibling spacing from the parent with flex/grid `gap`; use `padding` for container insets, keeping padding symmetric by default and flat across wrappers to avoid compounded whitespace.
- Enforce **proximity hierarchy** so separation between groups always exceeds gaps inside them (`4–8px` tightly related, `12–16px` sibling elements, `24–32px` distinct groups, `48–96px` major sections).
- On narrow viewports, tighten section gaps and horizontal page padding before shrinking readable text or interactive target sizes; on wide screens, constrain content width rather than padding alone.

### Responsive Spacing & Component Recipes

| Element | Mobile | Desktop |
|---|---:|---:|
| Page horizontal padding | `16–24px` | `32–64px` |
| Card padding / Grid gap | `16px` / `12–16px` | `16–24px` |
| Button horizontal padding / Form field gap | `16px` | `16–24px` |
| Product UI section gap | `32–48px` | `48–96px` |
| Marketing section gap | `48–64px` | `80–128px` |

| Component | Default baseline |
|---|---|
| Icon + label / Title + description | `8px` (`4px` compact) / `4–8px` |
| Form label + input / Input + help text | `8px` / `4–8px` (`16–24px` between field groups) |
| Button | `12px` vertical, `16px` horizontal padding; `8px` icon gap |
| Card | `16–24px` padding; `8px` text gap; `16–24px` group gap |
| List row / Modal | `12–16px` v, `16px` h / `16–24px` mobile, `24–32px` desktop padding |
| Section heading + content | `16–24px` gap |

## 2. Typography System

Use `16px` as default body size and pair `DESIGN.md` Main (`>= 4` weights) + Display faces cleanly. Keep semantic heading levels true to document structure independent of visual scale.

| Style | Size | Line height | Tracking | Suggested weight |
|---|---:|---:|---:|---:|
| Display XL | `96px` | `96px` (`1.0`) | `-0.04em` | `600–700` |
| Display | `64px` | `72px` (`1.125`) | `-0.03em` | `600–700` |
| Heading 1 | `48px` | `52px` (`1.08`) | `-0.025em` | `600–700` |
| Heading 2 | `32px` | `40px` (`1.25`) | `-0.015em` | `600–700` |
| Heading 3 | `24px` | `32px` (`1.33`) | `-0.01em` | `600` |
| Heading 4 | `20px` | `28px` (`1.40`) | `-0.005em` | `500–600` |
| Body L | `18px` | `28px` (`1.56`) | `0` | `400` |
| Body M | `16px` | `24px` (`1.50`) | `0` | `400` |
| Body S | `14px` | `20px` (`1.43`) | `0` | `400` |
| Caption | `12px` | `16px` (`1.33`) | `+0.01em` | `400–500` *(short legible labels only)* |

### Leading, Tracking, Kerning & Measure

- **Unitless `line-height` starting ranges:** Hero/Display `1.0–1.15`, H1 `1.05–1.20`, H2 `1.10–1.30`, H3–H4 `1.20–1.40`, Body `1.40–1.60` (`~1.50`), Captions `1.30–1.50`. Never fix a text container height so wrapped or enlarged text clips.
- **Proportional tracking (`em`):** Figma `-2%` equals CSS `letter-spacing: -0.02em`, not `-2px`. Ranges: Display `-0.02em` to `-0.05em`, H1 `-0.015em` to `-0.03em`, H2 `-0.01em` to `-0.02em`, H3 `-0.005em` to `-0.015em`, Body `0` (`-0.005em` to `+0.005em`), Caption `0` to `+0.02em`. Adjust optically for condensed fonts, serifs, or non-Latin scripts.
- **Kerning, optical sizing, tabular figures & baseline alignment:** Keep normal word spacing, `font-kerning: normal`, and `font-optical-sizing: auto` (preferring optical display cuts on `40px+` headings); align text, inline icons, badges, and adjacent UI controls to a shared typographic **baseline alignment**; left-align UI paragraphs (avoid full justification); use **tabular figures** (`font-variant-numeric: tabular-nums`) on aligned numbers, tables, and live counters; and target `45–75` characters per line (`max-width: 65ch`) with natural mobile wrapping.
- **Responsive defaults (Mobile → Desktop):** Display `40/44px` → `64/72px`, H1 `32/40px` → `48/52px`, H2 `24/32px` → `32/40px`, Body M `16/24px`, Body S `14/20px`.

## 3. CSS Tokens & Figma Mapping

```css
:root {
  --space-0: 0; --space-2xs: 0.25rem; --space-xs: 0.5rem; --space-sm: 0.75rem;
  --space-md: 1rem; --space-lg: 1.5rem; --space-xl: 2rem; --space-2xl: 3rem;
  --space-3xl: 4rem; --space-4xl: 6rem; --space-5xl: 8rem;

  --font-display-xl: 6rem; --font-display: 4rem; --font-h1: 3rem;
  --font-h2: 2rem; --font-h3: 1.5rem; --font-h4: 1.25rem;
  --font-body-l: 1.125rem; --font-body-m: 1rem; --font-body-s: 0.875rem;
  --font-caption: 0.75rem;

  --leading-display: 1.125; --leading-h1: 1.083333; --leading-h2: 1.25; --leading-body: 1.5;
  --tracking-display: -0.03em; --tracking-h1: -0.025em; --tracking-h2: -0.015em; --tracking-body: normal;

  --page-padding: var(--space-xl); --card-padding: var(--space-lg); --section-gap: var(--space-3xl);
}

@media (max-width: 47.99rem) {
  :root {
    --font-display-xl: 2.5rem; --font-display: 2.5rem; --font-h1: 2rem; --font-h2: 1.5rem;
    --leading-display: 1.1; --leading-h1: 1.25; --leading-h2: 1.333333;
    --tracking-display: -0.02em; --tracking-h1: -0.015em; --tracking-h2: -0.01em;
    --page-padding: var(--space-md); --card-padding: var(--space-md); --section-gap: var(--space-xl);
  }
}
```

- **Figma mapping:** Store `space/2xs`–`space/5xl` as number variables in a `Spacing` collection, alias semantic layout variables (`layout/page-padding`, `card/padding`, `form/field-gap`), bind directly to Auto Layout padding/gaps, define composite typography styles (`family`, `size`, `weight`, `lineHeight`, `letterSpacing`), and maintain `desktop` / `mobile` modes.

## 4. Accessibility & Optical Exceptions

- **Touch targets & situational impairment:** Aim for `44pt` (iOS), `48dp` (Android), and `>= 24x24px` (WCAG 2.2 AA web minimum, preferring larger comfortable targets), accounting for **situational impairment** (bright glare contrast, one-handed thumb reach, or distracted use).
- **Dynamic Type, zoom & text-spacing resilience:** Support OS/browser scaling and **Dynamic Type** (`rem`-based typography and flexible containers that adapt hierarchy cleanly) and withstand WCAG text-spacing overrides (`1.5x` line-height, `2x` paragraph spacing, `0.12em` letter-spacing, `0.16em` word-spacing) without clipping, overlapping, or horizontal scroll.
- **Optical alignment, centering & overshoot:** Allow **optical alignment** and **optical centering** (nudging asymmetrical shapes like play triangles, irregular glyphs, and curved edges—honoring typographic **overshoot**—so visual balance matches cleanly while keeping underlying tokens intact); test non-Latin scripts directly rather than assuming Latin tracking/leading ratios.
