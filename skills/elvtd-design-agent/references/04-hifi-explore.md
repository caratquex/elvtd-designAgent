# Stage 4 — Skip Lo-Fi → 2–3 Parallel Hi-Fi Directions

## Why Skip Lo-Fi?

Traditional `Wireframe -> Lo-Fi -> Hi-Fi` makes it difficult to judge real typography tension, surface contrast, and visual polish until too late. Once `DESIGN.md` and `/wireframe` are locked, skip Lo-Fi completely and generate **2–3 finished, interactive Hi-Fi directions** in parallel so the user can react to real final craft immediately.

## Parallel Subagent Dispatch (`elvtd-direction-builder`)

Spawn **2 or 3 isolated `elvtd-direction-builder` subagents simultaneously** inside the shared Vite + React + Tailwind v4 sandbox (or matching routes inside an existing repo):

| Direction | Route | Isolated Folder | How It Must Differ |
|---|---|---|---|
| **Direction A** | `/dir-a` | `src/directions/dir-a/` | **Faithful Reference Craft** — closest synthesis of the user's Aesthetic + Usability refs, balanced `DESIGN_VARIANCE`. |
| **Direction B** | `/dir-b` | `src/directions/dir-b/` | **Editorial / Contrast Shift** — inverted surface polarity (e.g., rich dark or warm archival paper), distinct Display typeface & Page Rhythm sequence. |
| **Direction C** | `/dir-c` | `/dir-c` (`src/directions/dir-c/`) | **Bold / Interactive-Forward** — higher `DESIGN_VARIANCE`, asymmetrical/bento focal geometry, optional procedural graphic/Asset Forge centerpiece if appropriate. |

### Rules for Genuine Differentiation (Anti-Palette-Swap Rule)

Never let Direction B and C look like Direction A with `accent` swapped from blue to green:
1. Give each builder a **different Display typeface pairing** (from `query-data.mjs --fonts`) and pre-load all required Google Fonts / Fontsource weights cleanly in root `index.html` / CSS *before* spawning builders so parallel builders never fight over shared root files.
2. Assign each builder a **distinct surface polarity & contrast break rhythm**.
3. Require **real interactive React components** (live tabs, interactive preview sliders, stateful toggles, working forms/filters)—never dead static mock boxes.
4. Keep builders **strictly isolated** to their own directory (`src/directions/dir-x/`) to avoid merge/edit collisions.

*(If an optional `elvtd-asset-smith` subagent is active for procedural graphics, dispatch it alongside the builders and drop its exported SVG/PNG paths into each builder's brief or patch them right after.)*
