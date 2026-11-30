# Stage 3 — Page Rhythm (Visual Cadence) & Grayscale Wireframe

If every section on a page has the same layout width, card count, and density, visitors lose focus halfway down. Structure pages using **Page Rhythm (Visual Cadence)** in a fast grayscale wireframe before touching Hi-Fi colors.

## 1. The 5 Page Rhythm Roles

| Role (`data-rhythm`) | Visual Weight | Density | Purpose |
|---|---|---|---|
| `opening` | 5 / 5 | Low–Medium | Instant 5-second clarity, primary visual anchor, and clear entry CTA. |
| `focal` | 5 / 5 | Medium | Flagship interactive showcase, live product proof, or core narrative centerpiece. |
| `supporting` | 3 / 5 | Medium–High | Scannable capabilities, specs, architecture rows, or comparison details. |
| `contrast-break` | 2 / 5 | Low | Intentional polarity, scale, or whitespace pause (inverted surface band, metric strip, editorial thesis) to reset visual fatigue. |
| `closer` | 4 / 5 | Low | Decisive final action + crisp structured footer. |

## 2. Layout Archetypes (`data-layout`)

Rotate archetypes deliberately from `../data/rhythm-patterns.json`:
- `split-screen`, `centered`, `2-column`, `f-shape`, `asymmetrical`, `bento`, `editorial-full-bleed`, `sticky-scroll`, `ticker-strip`, `comparison-matrix`

Query proven cadences anytime:
```bash
node <skillDir>/scripts/query-data.mjs --rhythm "<product type>"
```

## 3. Anti-Repetition Constraints (Validated by `check-slop.mjs`)

1. **Tag every top-level `<section>`** with `data-rhythm="..."` and `data-layout="..."`.
2. **Never repeat identical adjacent `role + layout`** (`ERROR` in `check-slop.mjs`).
3. **Avoid consecutive identical `data-layout`** unless justified by deliberate step storytelling (`WARN`).
4. **Insert at least one `contrast-break`** whenever a page has `>= 4` sections (`WARN`).

## 4. Build `/wireframe` First

- Scaffold the sandbox if not already initialized:
  `node <skillDir>/scripts/scaffold-sandbox.mjs --target . --ui-kit shadcn`
- Implement `/wireframe` in pure neutral grayscale tones (`neutral-50` to `neutral-900`) so both you and the user can verify IA, layout contrast, and Page Rhythm pacing cleanly—then **skip Lo-Fi** completely and jump straight to parallel Hi-Fi exploration!
