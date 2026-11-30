# DESIGN.md — {{PROJECT_NAME}}

> Source-of-truth design contract. Lock this **before** building Hi-Fi directions, and update it with the extracted token/component system once a direction wins.

## 1. Project Overview
- **Project:** {{PROJECT_NAME}}
- **Target Audience:** _Define primary users and their intent._
- **Core Job-to-be-Done:** _What should a visitor understand and do within 5 seconds?_
- **Entry Mode:** _adaptive (blank | references | figma | existing-code)_

## 2. Taste Dials
- `DESIGN_VARIANCE`: `6` *(1 = conservative corporate, 10 = bold editorial/avant-garde)*
- `VISUAL_DENSITY`: `5` *(1 = airy gallery whitespace, 10 = dense cockpit)*
- `MOTION_INTENSITY`: `5` *(1 = still, 10 = expressive physics & scroll choreography)*
- `UI_KIT`: `{{UI_KIT}}` *(shadcn | daisyui | material-3 | ios-hig | custom)*

## 3. Typography
- **Main Typeface:** `Plus Jakarta Sans`
- **Main Weights:** `400, 500, 600, 700` *(minimum 4 weights required by default)*
- **Display Typeface:** `Fraunces`
- **Accent Mono (optional):** `IBM Plex Mono`

## 4. Color & Value System (OKLCH)
- **Lightness Strategy:** Ensure every gradient and surface pairing maintains clear grayscale/OKLCH value separation (`ΔL >= 0.25` ideal, `>= 0.18` hard minimum).
- **Primary Surface:** `oklch(0.985 0.004 85)`
- **Elevated Surface:** `oklch(0.955 0.008 85)`
- **Contrast Surface (for Contrast Breaks):** `oklch(0.165 0.014 255)`
- **Primary Ink:** `oklch(0.18 0.015 255)`
- **Muted Ink:** `oklch(0.46 0.012 255)`
- **Accent:** `oklch(0.56 0.16 250)`

## 5. Page Rhythm Cadence
1. `opening` (`split-screen`) — Clear proposition and interactive visual proof.
2. `contrast-break` (`ticker-strip`) — Grounding metrics or trust band.
3. `focal` (`sticky-scroll` or `bento`) — Primary product capability showcase.
4. `supporting` (`f-shape`) — Structured workflow & detail breakdown.
5. `contrast-break` (`editorial-full-bleed`) — Inverted-surface thesis or proof pause.
6. `closer` (`centered`) — Single-focus action + clean footer.

## 6. Component Library & Assets
- **UI Kit Anchor:** `{{UI_KIT}}`
- **Optional Asset Forge:** `off` *(enable only if bespoke tracking, geometric line, or symbol-halftone assets are needed)*
- **Winning Direction:** _TBD after `/dir-a`, `/dir-b`, `/dir-c` review_

## Overrides
<!--
Explicit user-requested exceptions ONLY. Never add overrides unless the user specifically asks for an exception.
Supported syntax:
- allow-font: Inter
- allow-flat-gradient: hero-backdrop
- allow-slop-rule: slop-2025-editorial-template
- allow-single-typeface: true
-->
- none
