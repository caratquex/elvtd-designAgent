# Phase 1 — Discover & System Lock (`DESIGN.md`)

Establish visual soul, UX structure, and hard constraints **before** building layouts or Hi-Fi screens.

## 1. Dual-Track Reference Intake

Separate inspiration by role—never blend beauty with usability into generic notes:
- **Aesthetic References** *(visual mood, type voice, color/value polarity, graphic motifs)*: Accept **any** source (Godly, Cosmos, Are.na, Savee, Behance, Dribbble, Siteinspire, Lapa Ninja, print/editorial shots, or screenshots).
- **Usability References** *(IA, navigation ergonomics, scannability, conversion flows)*: Accept **any** live app, Mobbin, Refero, Awwwards, docs site, or Figma flow.
- **Login walls / blank starts:** If a link is behind a login wall, ask the user for screenshots rather than guessing. If no references are given, propose 2–3 distinct Aesthetic + Usability directions first.

## 2. Choose Curated Non-Slop Typography

Strict defaults: **Main typeface requires `>= 4` weights (`400, 500, 600, 700`)** + distinct **Display typeface**. Never use `Inter`, `Geist`, `Instrument Serif`, or `Impact` unless explicitly overridden by the user in `DESIGN.md`.

| Mood | Main (`>=4` weights) | Display | Optional Accent |
|---|---|---|---|
| `ai-human` | Plus Jakarta Sans | Hedvig Letters Serif | Doto |
| `editorial-warm` | DM Sans | Fraunces | IBM Plex Mono |
| `technical-minimal` | IBM Plex Sans | Space Grotesk | JetBrains Mono |
| `studio-swiss` | Work Sans | Syne | Space Mono |
| `fintech-trust` | Manrope | Newsreader | IBM Plex Mono |
| `playful-consumer` | Outfit | Bricolage Grotesque | — |

## 3. Default System Guardrails (Strict Unless User Requests Otherwise)

- **60/30/10 Color Ratio:** 60% dominant base surface, 30% secondary surface and structural ink, 10% deliberate accent—paired with clear OKLCH light-to-dark value contrast (`ΔL >= 0.20`).
- **Zero Redundant Copy / Eyebrows:** Cut filler sub-tags, secondary tags, and eyebrow chips; let typography scale and layout hierarchy explain the product.
- **Minimal Containers & Zero Nesting:** Avoid container-inside-container nesting and minimize card/box framing overall, especially keeping the **hero section** open and breathable.
- **Natural Copy (No Unsolicited Code Aesthetics):** Do not use code-style decorative punctuation or wording (`//`, middle dot `·`, `-` prefixes) in headings, badges, or copy unless explicitly requested by the user.

## 4. Write & Lock `DESIGN.md`

Create `DESIGN.md` in the project root (using the repo's existing framework/UI kit):

```markdown
# DESIGN.md
- **UI Kit:** shadcn/ui | daisyUI | Material 3 | iOS HIG | custom
- **Main Typeface:** <Family> (weights: 400, 500, 600, 700)
- **Display Typeface:** <Family>
- **Color System (60/30/10 + OKLCH):** 60% Base `oklch(...)`, 30% Secondary/Ink `oklch(...)`, 10% Accent `oklch(...)` (Gradients `ΔL >= 0.20`)
- **Surface & Copy Rules:** Minimal containers/cards (especially in hero), zero nested containers, zero redundant tags/eyebrows, natural copy (no `//`, `·`, or `-` code-like decoration unless requested).
- **Aesthetic DNA:** <3-5 concrete traits from aesthetic refs>
- **Usability Model:** <IA + flow traits from usability refs>

## Overrides
<!-- Only add entries explicitly requested by the user (e.g., `- allow-font: Inter`) -->
- none
```

**Next step:** Confirm `DESIGN.md` with the user and offer to move to **Phase 2 (`wireframe`)**.
