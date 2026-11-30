# Phase 2 — Page Rhythm & Grayscale Wireframe

Lock spatial structure, scannability, and visual weight transitions in neutral grayscale before introducing brand color.

## 1. Page Rhythm (Visual Cadence) Roles

| Role (`data-rhythm`) | Weight | Density | Job |
|---|---|---|---|
| `opening` | 5 / 5 | Low–Med | 5-second clarity, primary visual centerpiece, clear action. |
| `focal` | 5 / 5 | Medium | Flagship interactive showcase, product workflow, or key proof. |
| `supporting` | 3 / 5 | Med–High | Scannable features, architecture breakdown, specs, or pricing. |
| `contrast-break` | 2 / 5 | Low | Surface inversion, metric strip, or manifesto pause to reset focus. |
| `closer` | 4 / 5 | Low | Decisive final CTA + grounded footer. |

## 2. Layout Archetypes (`data-layout`)

Rotate archetypes deliberately so adjacent sections feel paced rather than repetitive:
`split-screen`, `centered`, `2-column`, `f-shape`, `asymmetrical`, `bento`, `editorial-full-bleed`, `sticky-scroll`, `ticker-strip`, `comparison-matrix`

## 3. Cadence Rules

1. Tag every `<section>` with `data-rhythm="..."` and `data-layout="..."`.
2. **Never repeat identical adjacent `role + layout`**, and avoid stacking the same `data-layout` back-to-back.
3. Include **at least one `contrast-break`** whenever a page has `>= 4` sections.
4. Keep the **hero section open** with minimal containers and zero nested boxes.

## 4. Build in Target Stack

Build a fast, clean **grayscale wireframe route/view** directly inside the user's project framework (`neutral-50`..`neutral-900`, zero decorative gradients, zero marketing fluff).

**Next step:** Review the Page Rhythm with the user, then skip Lo-Fi completely and move to **Phase 3 (`explore`)**.
