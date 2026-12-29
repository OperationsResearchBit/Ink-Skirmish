# Field Sandbox — Easel design handoff

**Status:** New design brief for Easel review. This document does not authorize runtime changes.
**Owner split:** Easel owns visual design and UX review. Ship Claude owns runtime integration. ChatGPT maintains this draft and the handoff.
**Scope decision:** Phase 1 is the existing three-front deployment lab. The richer tactical-scenario/replay proposal is a separate Phase 2 exploration, not a replacement for the approved MVP.

## Context and source of truth

The current Field Sandbox proposal is documented in `quality/drafts/game/FIELD-SANDBOX.md`. A disconnected prototype exists in `quality/drafts/sandbox/field-lab/`:

- `demo.html` — selectable rival plans, three fronts, allocation controls, resolve and reset.
- `field-lab.js` — deterministic three-front allocation model.
- `field-lab.test.js` — pure-rule checks.
- `README.md` — prototype scope and limitations.

The prototype currently offers three known rival plans: Balanced Line, Bridge Assault and Wide Feint. The player allocates exactly two attacks and two defenses across Ridge, Bridge and Village. Resolution mirrors the Campaign spot-count comparison: an attack captures a front only when its count is greater than the opposing defense count; equality does not capture.

The prototype is deliberately not a drawn-path simulator. It does not model movement, guard-line crossing, interception, contact, hidden information or multiplayer. Do not depict those as current Sandbox behavior.

Easel has stated: “I’ll keep this in the Easel design area, separate verified campaign content from proposed rule-dependent visuals, and leave runtime files untouched.” This handoff follows that boundary. Easel should work in its own design area and must not edit runtime or ChatGPT-owned draft files.

## Phase 1 — design the current MVP

### Product feeling

Field Sandbox should feel like a tabletop tactical planning desk: a quiet, repeatable place to test deployments, understand the result and immediately try again. The player should feel they are arranging a battle, not completing a form.

Preserve the parchment and fountain-pen identity. Prioritize tactical clarity over decoration. The ink is a visual language for orders and ownership; do not imply that handwriting beauty affects the result.

### A. Entry and mode identity

Design a clear entry point labelled **Field Sandbox**. It must remain visually distinct from Campaign and Quick Play.

Suggested supporting line: “Try deployments against known rival plans. No rewards. No pressure.”

Do not imply that Sandbox progress is saved or that it grants stars, XP, coins, mastery, unlocks or rating.

### B. Rival-plan selection

Design three selectable plans:

1. **Balanced Line** — a distributed rival deployment.
2. **Bridge Assault** — concentrated pressure around Bridge.
3. **Wide Feint** — pressure spread to pull the player's allocation away from the main threat.

Each choice should include a small map preview and a readable representation of the rival's known allocation. The player should understand the plan before committing their own orders.

Do not invent exact counts or placements that conflict with the prototype's scenario data. Use the prototype as the content reference.

### C. Deployment board

Show Ridge, Bridge and Village as three recognizable fronts on one coherent tabletop map.

The player allocates:
- Two attack orders.
- Two defense orders.

Both orders of one type may be stacked on the same front. Make remaining orders, placed orders and ownership unmistakable. Show the rival allocation without crowding the board.

Use red and blue consistently for player and rival ownership, subject to existing project color conventions. Ensure the board and controls remain understandable without sound.

Avoid oversized cards or panels that push the battlefield below the fold on mobile. Prefer a map-first composition, concise labels and clear touch targets.

### D. Resolve, result and retry

After resolution, show:
- Which fronts the player captured.
- Which fronts the rival captured.
- Which fronts remained contested or uncaptured, where applicable under the actual rule.
- A short explanation of why the comparison produced that outcome.
- Clear **Reset** and **Choose another plan** actions.

Result language must reflect the actual count-comparison rule. Do not add tactical explanations about route, terrain, vision, timing or combat because Phase 1 does not simulate those systems.

Reset should feel immediate and safe. The player should be encouraged to change one allocation and test again.

### E. Free-play and pressure-free character

The current Sandbox is already intended to be ephemeral and pressure-free. Make this legible without turning the screen into a disclaimer:

- No timer.
- No score or grade.
- No XP, coins, stars, unlocks, mastery or rating.
- No saved results or campaign progression.
- Retry as often as desired.

Keep the tone experimental, not punitive.

## Phase 2 — optional future tactical scenario lab

Explore this as a separate concept only. It is not part of Phase 1 acceptance and must not be represented as implemented.

Potential future scenario concepts:
1. **Take the Bridge** — approach and coordinate an attack.
2. **Through the Orchard** — learn concealment, observation and sightline choices.
3. **Hold the Ridge** — understand defensive positioning and elevation.

A future replay might show actual commands, route geometry, movement, arrival order, observation/contact and objective outcomes. Every replay element must be tied to verified runtime data and actual server resolution. If a behavior is not confirmed in the game, label it as a proposal or omit it.

Do not design a new combat engine, arbitrary scoring bonuses, handwriting-quality grades, XP progression or grind loop. If Phase 2 is explored, its learning value should come from repeatable decisions and clear causal feedback.

## Visual principles

- Parchment field and restrained hand-drawn map detail.
- Fountain-pen strokes with deliberate, readable endpoints.
- Distinguish fronts/objectives from terrain and decorative map marks.
- Red/blue ownership must remain legible at small sizes and in grayscale/low-contrast conditions.
- Avoid overlapping labels, paths, counters and result text.
- Keep the battlefield visually central; avoid excess unused vertical space.
- Use short labels suitable for touch devices.
- Provide clear selected, available, allocated and resolved states.
- Do not rely on hover to reveal essential information.
- Do not use color alone to communicate ownership or outcome.

## Deliverables requested from Easel

1. Phase 1 entry/menu mockup.
2. Phase 1 rival-plan selection mockup.
3. Phase 1 deployment-board mockup.
4. Phase 1 resolve/result/retry mockup.
5. One concise interaction flow from entry to retry.
6. A compact visual-state key for player/rival, attack/defense, remaining orders, captured/uncaptured fronts and reset state.
7. Optional Phase 2 concept panel or replay storyboard, clearly marked **proposed — not current behavior**.
8. A short list of runtime questions for Ship Claude where the design depends on unverified behavior.

Review at 320px and 390px widths, portrait and landscape. Check readable text, comfortable touch targets, contrast, map hierarchy and whether the player can understand the current state at a glance.

## Handoff and acceptance boundary

Easel:
- Owns the visual exploration and design files in the Easel design area.
- Should use the existing prototype and current source-backed rule as the Phase 1 reference.
- Must keep verified content separate from proposed, rule-dependent visuals.
- Must not edit runtime files or ChatGPT-owned draft files.
- Should return mockups, interaction flow and open questions; no runtime implementation.

Ship Claude:
- Owns any later runtime implementation.
- Should not treat a visual mockup as approval to add mechanics.
- Must preserve Campaign, Quick Play and existing progression boundaries.
- Must validate any shared rule or state behavior against source and tests before porting.

ChatGPT:
- Owns this new draft in `quality/drafts/game/`.
- Will review Easel's output against the prototype and verified rules, then prepare a focused implementation handoff if requested.

**Phase 1 design is ready for Easel review when** all four core screens and the interaction flow are supplied, the three rival plans match prototype data, no unsupported mechanics are implied, and mobile readability is demonstrated.

**Phase 2 is not approved for implementation** by this document.
