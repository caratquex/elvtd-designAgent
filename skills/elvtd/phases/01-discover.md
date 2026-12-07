# Phase 1 — Discover & System Lock

Expand creative direction with a structured random seed and dual-track references, then lock `DESIGN.md` per **Shared System Defaults** in [`SKILL.md`](../SKILL.md).

## Steps

1. **Classify References (Dual-Track):** Tag every input by role—explicit user brand rules and references always win; never blend visual mood with ergonomics:
   - **Aesthetic** *(surface polarity, type voice, OKLCH value mood, graphic motifs)*: any site, gallery, or screenshot (Godly, Cosmos, Are.na, Savee, Behance, Dribbble, Siteinspire, Lapa Ninja).
   - **Usability** *(IA, navigation ergonomics, scannability, interactive flows)*: Mobbin, Refero, Awwwards, live apps, docs, or Figma flows.
   - Ask the user for screenshots if any link hits a login wall; save accessible reference screenshots so Phase 4's critic can rank against them.

2. **Seed Unconstrained Creative Direction:** One seed per design task (reuse verbatim if a `DESIGN SEED` was injected by a hook; regenerate only for a genuinely new project):

   ```bash
   node -e "console.log(require('crypto').randomBytes(96).toString('base64url').replace(/[^A-Za-z0-9]/g,'').slice(0,96))"
   ```
   *(Unix fallback: `LC_ALL=C head -c 2048 /dev/urandom | LC_ALL=C tr -dc 'A-Za-z0-9' | head -c 96`)*

   Study the string's subpatterns to derive concrete choices for everything unconstrained by the user:
   - **Palette (60/30/10 OKLCH):** Map hex-like substrings or digit triplets to base temperature and accent hue; build a true light-to-dark tonal ramp (`OKLCH ΔL >= 0.20`).
   - **Typography voice:** Angular letters (`Z X K W N`) lean grotesque/geometric; round (`O C Q G`) lean humanist/editorial serif; vertical (`I l H M`) lean architectural/condensed; digit runs invite clean tabular numerals. Explore freely across Google Fonts, Fontshare, independent foundries, or brand fonts—propose 2–3 fresh pairings honoring `SKILL.md`'s baseline (`>= 4` Main weights `400/500/600/700` + distinct Display voice; reject banned defaults unless overridden). *Non-exhaustive examples only:* `Plus Jakarta Sans + Hedvig Letters Serif + Doto`, `DM Sans + Fraunces`, `IBM Plex Sans + Space Grotesk`, `Work Sans + Syne`, `Manrope + Newsreader`, `Outfit + Bricolage Grotesque`.
   - **Spatial rhythm, radii & surface feel:** Number runs suggest spacing rhythm and border-radius scale; streaks suggest directional ground contrast or sweep; alternation suggests tight vs. airy Page Rhythm pacing.
   - **Apply judgment:** Never sacrifice accessibility, contrast, or product fit to the seed. Keep the seed silent per `SKILL.md`.

3. **Write Root `DESIGN.md`:** Anchor on the project's chosen UI kit (`shadcn/ui`, `daisyUI`, `Material 3`, `iOS HIG`, or existing repo kit) and default `4px/8px` spacing + responsive type scale in [`../UI_DESIGN_SYSTEM.md`](../UI_DESIGN_SYSTEM.md). Also check [`../UX_INTERACTION_CRAFT.md`](../UX_INTERACTION_CRAFT.md) Tier 2 triggers for the product type and propose the 2–5 most relevant patterns in plain language before locking:

   ```markdown
   # DESIGN.md
   - **UI Kit:** <chosen kit>
   - **Main Typeface:** <Family> (weights: 400, 500, 600, 700)
   - **Display Typeface:** <Family>
   - **Color System (60/30/10 + OKLCH):** 60% Base `oklch(...)`, 30% Secondary/Ink `oklch(...)`, 10% Accent `oklch(...)` (Gradients `ΔL >= 0.20`)
   - **Rhythm, Radii & Surface Feel:** <spacing cadence, radius scale, surface/motion cues>
   - **Aesthetic DNA:** <3–5 concrete traits>
   - **Usability Model:** <IA + primary user flow>
   - **Interaction & UX Patterns:** <opted-in Tier 2 patterns, or "defaults only">

   ## Overrides
   - none
   ```

**Done when:** Every provided reference is classified (or login-walled URLs flagged for screenshots), unconstrained direction is seeded and translated into structured tokens, root `DESIGN.md` satisfies every **Shared System Default** in `SKILL.md`, and the user confirms `DESIGN.md` before moving to `wireframe`.
