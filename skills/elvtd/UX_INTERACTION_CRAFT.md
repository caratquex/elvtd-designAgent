# UX & Interaction Craft

Apply alongside [`SKILL.md`](./SKILL.md) and [`UI_DESIGN_SYSTEM.md`](./UI_DESIGN_SYSTEM.md).

- **Tier 1 — Always-On Defaults:** Apply silently across `wireframe`, `explore`, `review`, and `ship` unless overridden under `## Overrides` in `DESIGN.md`.
- **Tier 2 — Contextual Recommendations:** Never force globally. When a product trigger matches (during `$elvtd discover`, `$elvtd ship`, or on-demand `$elvtd ux`), propose only the 2–5 highest-leverage patterns in plain language and log opted-in choices under `- **Interaction & UX Patterns:**` in `DESIGN.md`.
- **Visual, Typography & Scaling Defaults:** Consult [`UI_DESIGN_SYSTEM.md`](./UI_DESIGN_SYSTEM.md) for `Visual rhythm`, `Perceptual uniformity`, `Optical alignment`, `Optical centering`, `Optical sizing`, `Overshoot`, `Baseline alignment`, `Tabular figures`, `Kerning`, `Dynamic Type`, and `Situational impairment`.

## 1. Always-On Defaults (Tier 1)

### 1.1 Visual Perception & Attention

- **Figure-ground segregation:** Separate interactive foreground controls and surfaces cleanly from background layers via tonal contrast, elevation, or open space.
- **Visual weight:** Calibrate size, contrast, color, and density so primary actions and focal modules visibly outrank secondary UI.
- **Pop-out effect:** Reserve the 10% accent color or distinct shape cues for primary CTAs and critical alerts so they register pre-attentively.
- **Attentional capture:** Restrain unprompted motion, pulsing badges, and sudden overlays; reserve abrupt shifts for urgent user-relevant state changes.
- **Change blindness:** Anchor status updates, inline saves, and micro-transitions near the triggering control so users never miss state changes.
- **Inattentional blindness:** Surface critical validation, errors, and active status inside the user's current focal area rather than distant corners.

### 1.2 HCI, Cognition & Information Architecture

- **Affordance:** Make clickable, draggable, and editable elements unmistakably interactive at rest without exploratory hovering.
- **Natural mapping:** Align control placement, slider axes, step direction, and keyboard shortcuts with spatial and real-world expectations.
- **Gulf of execution:** Expose direct, discoverable controls matched to user intent so goals never require obscure multi-step commands.
- **Gulf of evaluation:** Pair every action with immediate, legible system feedback showing what happened and what state changed.
- **Mode error:** Avoid silent input modes; make active modes (edit, draw, select, filter) visually obvious with a one-step exit (`Esc` / toggle).
- **Premature commitment:** Prefer reversible actions, live previews, drafts, and undo over irreversible gates before users have context.
- **Information scent:** Write specific link labels, nav items, and metadata cues so users accurately predict what lies behind every click.
- **Semantic distance:** Use the user's domain language in labels and controls rather than internal schema or engineering jargon.
- **Progressive disclosure:** Keep primary surfaces focused on core decisions; place secondary options and advanced controls behind clean triggers.

### 1.3 Ergonomics & Interaction Precision

- **Fitts's law:** Size targets comfortably (`>= 44px` mobile / `>= 24px` web per [`UI_DESIGN_SYSTEM.md`](./UI_DESIGN_SYSTEM.md)) and keep frequent sequential actions close.
- **Steering law:** Avoid narrow hover corridors and brittle cascading hover menus; prefer click-toggled panels or generous safe-aim paths.
- **Hover intent:** Delay or debounce non-critical hover cards and preview popovers so casual cursor pass-throughs never flicker open.
- **Hysteresis:** Add directional threshold buffers on scroll-triggered headers, sticky swaps, and boundary toggles so states do not flicker.

### 1.4 Motion, Responsiveness & Continuity

*(Delegate motion tuning & `prefers-reduced-motion` to `impeccable animate`; keyboard/a11y verification to `web-design-guidelines`.)*

- **Perceived latency:** Acknowledge triggers immediately (`< 100ms` visual press/pending feedback) so interactions feel instant regardless of backend duration.
- **Frame pacing:** Animate compositor-only properties (`transform`, `opacity`) to sustain even frame intervals without micro-stutter.
- **Interruptible animation:** Allow active transitions, drawers, and tab switches to redirect smoothly mid-flight on new input without locking or snapping.
- **Spatial continuity:** Preserve directional and positional relationships across route, drawer, and step changes so users stay oriented.
- **Object constancy:** Keep visual identity intact when an element expands, moves, or filters across layout transitions instead of jarring swaps.
- **Scroll anchoring:** Size media and skeletons upfront and anchor visible content offsets during async loads to prevent layout jumps.
- **Scroll restoration:** Restore prior scroll positions cleanly when returning through feeds, lists, and detail routes.
- **Focus management:** Direct keyboard and screen-reader focus deliberately on modal open/close, route change, and item deletion, restoring focus on exit.

### 1.5 Reliability Baseline

*(Delegate edge/error/empty-state hardening to `impeccable harden`.)*

- **Idempotency:** Guard form submits, payments, and mutations against double-clicks and retries so repeated triggers execute once.
- **Race condition:** Cancel or ignore stale async responses (`AbortController` / request sequence check) so rapid typing or tab changes never desync UI state.
- **Graceful degradation:** Keep core reading, navigation, and form flows working cleanly if optional animations, 3D canvases, or external scripts fail.
- **Progressive enhancement:** Ship semantic HTML and baseline flows first, layering richer client-side interactions cleanly on top.

## 2. Contextual Recommendations (Tier 2)

### 2.1 Touch, Gesture, Carousel, Drawer & Canvas UI

*Recommend when building mobile touch flows, drag-and-drop, bottom sheets, carousels, or interactive canvases:*

- **Direct manipulation:** Let users drag, resize, scrub, or reorder objects directly on canvas rather than steering via detached form inputs.
- **Touch slop:** Require a small drag threshold (`~6–10px`) before promoting a touch press into a scroll or pan so taps never misfire.
- **Gesture disambiguation:** Lock axis or resolve competing touch gestures early (tap vs. horizontal swipe vs. vertical scroll).
- **Pointer capture:** Bind `setPointerCapture` during active drags and scrubbers so fast movement outside element bounds never drops control.
- **Pointer cancellation:** Handle `pointercancel` and interrupted touches cleanly by reverting uncommitted drags instead of leaving stuck state.
- **Input buffering:** Queue rapid sequential inputs arriving during brief uninterruptible transitions so fast user sequences are not dropped.
- **Velocity continuity:** Seed release transitions from gesture exit velocity rather than snapping to a fixed-duration ease curve.
- **Spring animation:** Use physics-driven stiffness, damping, and mass curves where natural tactile rebound fits (sheets, drags, playful cards).
- **Momentum scrolling:** Preserve native inertial deceleration across custom scrollers, drawers, and carousels without fighting OS physics.
- **Scroll snapping:** Lock horizontal carousels, slides, and media strips to crisp CSS scroll-snap alignment points.
- **Rubber-banding:** Apply subtle elastic resistance at scroll or drag boundaries on touch-first or tactile canvas surfaces.
- **Haptic feedback:** Pair subtle tactile vibration cues (on supported mobile/native shells) strictly with meaningful confirmations or detents.

### 2.2 Authenticated Apps, Dashboards, Editors & Multi-Step Flows

*Recommend when building SaaS workspaces, complex forms, editors, or operational tools:*

- **Optimistic UI:** Update low-risk toggles, reorders, and inline edits immediately before server confirmation, with clean rollback on failure.
- **Progressive rendering:** Stream critical shell layout and above-the-fold data incrementally as payloads resolve instead of full-page spinners.
- **State persistence:** Persist unsaved drafts, filter choices, tab picks, and workspace layout across reloads or sessions.
- **State restoration:** Rehydrate saved filters, scroll positions, expanded trees, and draft inputs seamlessly when returning to a view.
- **Resumption lag:** Add clear "where you left off" cues, draft recovery banners, and timestamps to cut mental recovery after interruptions.
- **Cognitive offloading:** Provide checklists, live previews, inline summaries, and saved presets so users need not memorize multi-step constraints.
- **Viscosity:** Reduce effort to revise existing work via inline editing, bulk actions, undo, and shortcuts rather than delete-and-recreate flows.
- **Finite-state machine (FSM):** Model multi-step wizards, upload pipelines, or playback/editor states as explicit states and transitions to eliminate impossible UI states.

### 2.3 Collaborative, Field & High-Resilience Apps

*Recommend when users work offline, on unreliable networks, or in multiplayer spaces:*

- **Local-first:** Store primary data on-device for instant reads/writes with automatic background synchronization.
- **Offline-first:** Architect critical capture, queue, and read flows to work end-to-end without connectivity and reconcile on reconnect.
- **Eventual consistency:** Communicate pending sync indicators and conflict handling clearly while distributed state converges.

### 2.4 Search, Catalogs, Docs & Directories

*Recommend when users browse large collections or explore unfamiliar topics:*

- **Information foraging:** Optimize scannable previews, result snippets, and cross-links so users judge trail value vs. effort quickly.
- **Faceted navigation:** Offer multi-attribute filters across independent dimensions with live counts and single-click clear.

### 2.5 AI, Copilot & Agent Workflows

*Recommend when integrating generation, copilots, or autonomous tool execution:*

- **Mixed-initiative UI:** Design turn-taking workspaces where both user and AI contribute, refine, and steer shared artifacts fluidly.
- **Adjustable autonomy:** Let users choose suggestion-only, approve-each-step, or bounded autonomous execution matched to task risk.
- **Trust calibration:** Surface provenance, reasoning previews, confidence/uncertainty cues, and action diffs so user trust matches real capability.
