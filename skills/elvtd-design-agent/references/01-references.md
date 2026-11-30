# Stage 1 — Multi-Source Dual-Track Reference Intake

## Principle

Good design inspiration serves two different jobs. Never mix pure visual mood with real product ergonomics into one vague "looks cool" bucket.

| Track | Purpose | Example Sources (Not Limited To) | What to Extract |
|---|---|---|---|
| **Aesthetic References** | Visual soul, taste, color temperature, surface finish, typography voice | Godly, Cosmos, Are.na, Savee, Behance, Dribbble, Siteinspire, Lapa Ninja, editorial magazines, print posters, screenshots | Light/dark polarity, OKLCH value range, font pairing contrast, border/shadow restraint, whitespace proportion, visual motifs |
| **Usability References** | Real-world UX ergonomics, information architecture, scan order, conversion clarity | Mobbin, Refero, Awwwards, live SaaS & devtools apps, documentation sites, Figma flows, user screenshots | Navigation structure, 5-second comprehension, section rhythm, interactive control placement, mobile stacking, form/empty states |

## Handling Different Inputs

1. **Public URLs / Multiple Links**:
   - Spawn `elvtd-reference-scout` (read-only) to inspect links without flooding the main orchestrator context.
2. **Login-Walled Sites (e.g., Pinterest, Mobbin, Dribbble, private Figma)**:
   - Do **not** hallucinate layout details if a fetch fails or hits an auth wall.
   - Tell the user which URLs were blocked and ask them to drop screenshots (tagged *Aesthetic* or *Usability*), or proceed with the accessible refs.
3. **Screenshots / Images**:
   - Inspect visually and write concrete traits into `.design-agent/brief.json` under `aestheticReferences` and/or `usabilityReferences`.
4. **No References Provided (Blank Start)**:
   - Briefly propose 2–3 distinct Aesthetic + Usability reference directions aligned with the product's audience (or ask at most 2 sharp questions) so the user can approve before locking `DESIGN.md`.

## Output Artifact

Save structured findings to `.design-agent/brief.json` (template: `../templates/brief.json`).
