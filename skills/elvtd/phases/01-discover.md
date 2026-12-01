# Phase 1 — Discover & System Lock

Establish references, typography, and `DESIGN.md` constraints adhering to **Shared System Defaults** in [`SKILL.md`](../SKILL.md).

## Steps

1. **Classify References (Dual-Track):** Tag every input by role—never blend visual mood with ergonomics:
   - **Aesthetic** *(surface polarity, type voice, OKLCH value mood, graphic motifs)*: any site, gallery, or screenshot (Godly, Cosmos, Are.na, Savee, Behance, Dribbble, Siteinspire, Lapa Ninja).
   - **Usability** *(IA, navigation ergonomics, scannability, interactive flows)*: Mobbin, Refero, Awwwards, live apps, docs, or Figma flows.
   - Ask the user for screenshots if any link hits a login wall; propose 2–3 Aesthetic + Usability directions first when no references are given.

2. **Select Curated Typography:** Pick a pairing whose Main typeface supports `>= 4` weights (`400`, `500`, `600`, `700`) plus a distinct Display voice:

   | Mood | Main (`>= 4` weights) | Display | Optional Accent |
   |---|---|---|---|
   | `ai-human` | Plus Jakarta Sans | Hedvig Letters Serif | Doto |
   | `editorial-warm` | DM Sans | Fraunces | IBM Plex Mono |
   | `technical-minimal` | IBM Plex Sans | Space Grotesk | JetBrains Mono |
   | `studio-swiss` | Work Sans | Syne | Space Mono |
   | `fintech-trust` | Manrope | Newsreader | IBM Plex Mono |
   | `playful-consumer` | Outfit | Bricolage Grotesque | — |

3. **Write Root `DESIGN.md`:** Anchor on the project's chosen UI kit (`shadcn/ui`, `daisyUI`, `Material 3`, `iOS HIG`, or existing repo kit):

   ```markdown
   # DESIGN.md
   - **UI Kit:** <chosen kit>
   - **Main Typeface:** <Family> (weights: 400, 500, 600, 700)
   - **Display Typeface:** <Family>
   - **Color System (60/30/10 + OKLCH):** 60% Base `oklch(...)`, 30% Secondary/Ink `oklch(...)`, 10% Accent `oklch(...)` (Gradients `ΔL >= 0.20`)
   - **Aesthetic DNA:** <3–5 concrete traits>
   - **Usability Model:** <IA + primary user flow>

   ## Overrides
   - none
   ```

**Done when:** Every provided reference is classified (or login-walled URLs flagged for screenshots), root `DESIGN.md` satisfies every **Shared System Default** in `SKILL.md`, and the user confirms `DESIGN.md` before moving to `wireframe`.
