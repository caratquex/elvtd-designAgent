# Stage 5 — Automatic Pre-Review Gate (Unslop, Grayscale & UX Audit)

**Mandatory Gate:** Never present Hi-Fi directions (`/dir-a`, `/dir-b`, `/dir-c`) or an elevated page until this automated gate runs cleanly and fixes any blocking errors.

## Step-by-Step Automatic Gate

### 1. Deterministic Code Validation
Run all static validators in one command:
```bash
node <skillDir>/scripts/check-all.mjs <targetRepo>
```
Checks enforced strictly (unless overridden in `DESIGN.md`):
- **Typography:** zero `Inter`, `Geist`, `Instrument Serif`, `Impact`; Main typeface `>= 4` weights; Display + Main pairing present.
- **Gradients:** every CSS/Tailwind gradient satisfies `OKLCH ΔL >= 0.18` (ideally `>= 0.25`).
- **Anti-Slop & Page Rhythm:** zero cliché AI copy, zero redundant eyebrow pills, zero 2023/2025/2026 slop tells, zero consecutive duplicate `data-rhythm` + `data-layout` sections.

### 2. Headless Grayscale Value Audit
Boot the dev/preview server cleanly in the background (or target running localhost URL) and capture Color + Grayscale comparison sheets for each direction on both Desktop (`1440px`) and Mobile (`390px`):
```bash
node <skillDir>/scripts/grayscale-audit.mjs --url http://localhost:5173/dir-a --out .design-agent/audits --name dir-a --viewport both
```
*(`grayscale-audit.mjs` automatically appends `?clean=1` so the floating `DevBar` is hidden from captures and luminance statistics!)*

### 3. Fresh-Context Critique (`elvtd-design-critic`)
Spawn **`elvtd-design-critic`** (read-only, fresh context) passing:
- `check-all.mjs --json` output
- `.design-agent/audits/*-audit.json` luminance telemetry (`p5`, `p50`, `p95`, `dynamicRange`, `flatSections`)
- Paths to `*-desktop-compare.png` and `*-mobile-compare.png` so the critic **reads and inspects the Color | Grayscale images visually**
- Instructions to apply **`impeccable` critique/distill lenses** (remove redundant text/pills/nested cards, *"let the layout do the explaining"*) and **`web-design-guidelines`** checks (semantic HTML, focus rings, contrast, responsive stability, interactive states).

### 4. Auto-Fix & Re-Verify
1. Patch every `P0` / validator error reported by `check-all.mjs` or `elvtd-design-critic`.
2. Re-run `check-all.mjs` (and `grayscale-audit.mjs` on touched routes) to confirm `PASS`.
3. Present the directions to the user with:
   - Route links (`/dir-a`, `/dir-b`, `/dir-c`)
   - Concise summary of how each direction differs (Typography + Surface Polarity + Page Rhythm)
   - Auto-Audit & Grayscale Value Summary (`dynamicRange`, validators `PASS`, key Impeccable/UX checks passed).
