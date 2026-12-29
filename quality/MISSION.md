# Ink Skirmish mission tracker

This is the product and gameplay mission, including sustainable commercial operation.

## Mission

- `drafts/game/MOBILE-BATTLEFIELD-BLANK-DESK-INVESTIGATION.md`: screenshot-backed Android/Facebook in-app-browser rendering blocker. The live runtime now includes a 2D presentation fallback in commit `becab514b62efba4545929b572a485396615a4eb`: `gl2d.js` is loaded before `cloth-gl.js`, and a null WebGL context selects `flatGL()` to draw the existing hidden `src` canvas onto the visible canvas. Source review and remaining risks are recorded in `drafts/game/LIVE-2D-FALLBACK-REVIEW.md`. This appears to address the leading null-WebGL failure mode, but the exact relationship to the user's Codespaces fix, GitHub Pages deployment state, and physical Android/Facebook/mobile-wrapper behavior are not yet verified. The fallback still needs a null-2D-context guard, DPR/fit and legacy-browser checks, plus separate handling for shader/link failure and post-startup context loss. Earlier screenshots confirm the blank-desk symptom; they do not prove the cause. Claude owns the runtime change; ChatGPT has not modified `docs/` or `quality/easel/`.

1. **Minimal architecture boundaries** — preserve classic scripts, hitboxes/scaling, capture rules, equal deployment budget, max two bonds and phase isolation. No file splits before 1.0.
2. **Codex battlefield, new-player orientation and command loop** — make ATTACK, DEFEND and READY unmistakable; teach drawing, acknowledge and lock orders; explain blocked/breakthrough outcomes without sound; validate first-match comprehension. The opening orientation is also the player-attraction moment: introduce the fantasy of commanding an ink army, establish the battlefield's visual identity, and give players a clear reason to start their first match. Keep attraction inside orientation rather than creating a disconnected marketing mission. Measure whether the first impression leads to a match start and whether players understand the first two orders. See `drafts/game/NEW-PLAYER-ORIENTATION-ATTRACTION.md` for the visual hierarchy, copy set, guardrails and Claude handoff. **Current status:** the Field Muster two-order briefing is live; attraction-focused presentation is a design handoff only. Next gate: Claude reviews/implements the presentation within existing Muster, then physical-phone and five-new-player comprehension/conversion tests.
3. **War Council and army customization** — inspect and field a dot, choose one active synergy, distinguish battle effects from personality-only synergies, and validate touch at 390px.
4. **Balance existing personalities and rosters** — run trained/new simulations (10,000 matches; trained win rate <=52%), measure haste/synergy/doctrine, resolve owner-harming effects, and confirm appearance never changes outcomes.
5. **Sustainable monetization** — build a fair commercial model around premium cosmetics, supporter purchases, and (after payment safeguards) optional coin packs. Preserve free competitive fairness; no paid combat power. Follow `drafts/game/MONETIZATION-MISSION.md`. The source audit is complete in `drafts/game/MONETIZATION-AUDIT.md`; a disconnected collection preview is in `drafts/sandbox/storefront-preview/`. Source audits for ink-type/style separation and Battle Report data are complete. Next: Claude integrates the narrow own-side skin treatment into the existing report, then validate screenshot recognition and voluntary sharing before selecting premium SKUs. Provider/schema/fulfilment design remains required before any owner-approved payment implementation.
6. **Field Sandbox mode** — ship an open, repeatable deployment lab alongside the existing Campaign. Players choose a known rival plan, place two attacks and two defenses across Ridge/Bridge/Village, resolve and reset. No player skill progression, mastery, drawing abilities, coins, XP, stars, wallet changes, or saved results. Follow `drafts/game/FIELD-SANDBOX.md`.
7. **Ink Tides live event** — after 1.0 and mode stability, run a bounded, manually operated community event with temporary visual treatment, a free challenge, a verified community milestone and an illustrated dispatch. Optional cosmetics only; no combat changes, random paid drops or pressure mechanics. Follow `drafts/game/INK-TIDES-EVENT.md`.
8. **Readable bluffing systems** — research explicit, counterable feints only after the 1.0 combat freeze. Preserve trust in the ordinary drawing interface; do not make normal attack arrows secretly fake. Follow `drafts/game/INDUSTRY-IDEAS-REVIEW.md`.
9. **Async Duel** — assess durable turn state, order locking, deadlines, recovery, notifications and abandonment rules after current mode work. If built, keep the social mode free. Follow `drafts/game/INDUSTRY-IDEAS-REVIEW.md`.

- `drafts/game/EASEL-NEXT-QUEUE.md`: source-checked priority queue for Easel. Adds Claude's `quality/easel/inapp-notice.js` (commit `c45ccb1`) as a P0 companion recovery path for Facebook in-app browser users, while keeping the blank battlefield renderer as the underlying P0 defect. Notice is not live; runtime loader integration and physical Facebook/Android link tests remain outstanding. Battle Report contrast, own-order skin, Field Reel and Army Codex follow in order; Codex plate trigger remains deferred.

## Current review experiments

- `drafts/sandbox/contact-strokes/`: visible-target Hunt and route Intercept interaction; no hidden-position reveal.
- `drafts/sandbox/command-feedback/`: sound-off copy for drawing, acknowledgment, lock-in, blocked, breakthrough, capture, and missed attack. Presentation only; authoritative events must drive it.
- `drafts/sandbox/balance-gate/`: aggregate trained-cohort gate helper. Draws count as half a win in this draft; confirm the canonical simulator's convention before using it. It consumes simulation results and does not run matches.
- `drafts/sandbox/documentary-hud/`: map-first parchment HUD preview with explicit snapshot updates, pointer ghosting, action pills, and illustrative counters. It is not live-bound or integrated.
- `drafts/sandbox/campaign-reels/`: documentary field-dispatch preview for the four existing campaign chapters. It shows chapter maps and briefings only; no historical match replay or remote progress is claimed.
- `drafts/sandbox/muster-briefing/`: staged pre-match briefing with the existing scout hint and rule-grounded lane advice; roster details are on demand. It is not integrated.
- `drafts/sandbox/stroke-confirmation/`: working interaction preview for suppressing redundant first-placement toasts while preserving replacement, error, READY and battle-result messages. Presentation model only; not integrated.
- `drafts/sandbox/flank-angle/`: distance-based final-60px approach-angle geometry preview; no combat bonus is applied.
- `drafts/sandbox/ink-economy/`: illustrative path-length cost/delay comparison; coefficients are not tuned and no order is charged.
- `drafts/sandbox/sightline-intelligence/`: fog-safe presence/observation report aging; no hidden position, identity, health, or order is shown.
- `drafts/sandbox/strategy-prototypes.test.js`: Node regression checks for flank-angle geometry, path-cost math, fog-safe report expiry, and interception victim-selection alternatives. Twelve assertions pass; this is prototype validation, not match-balance evidence.
- `drafts/sandbox/interception-order/`: compares first-arrival and slowest-first victim selection without changing combat or capture outcomes. `drafts/game/ARRIVAL-ORDER-REVIEW.md` records Claude's server-test evidence and the design trade-off.

- `drafts/sandbox/progression-sprites/`: disconnected vector preview for earned coins, competitive ladder, painter XP, achievements and veteran status. The SVG sprite sheet is 1,436 bytes; `demo.html` is a small preview. `drafts/game/PROGRESSION-ICON-SPRITES.md` records the existing live visuals and integration guardrails. No runtime, wallet or combat changes; real-device legibility remains untested.
- `drafts/sandbox/storefront-preview/`: disconnected Founder's Field Kit storefront concept, 1,897-byte single-file HTML preview. It has no wallet or checkout connection and does not grant products.
- `drafts/sandbox/field-lab/`: playable Field Sandbox prototype with three known rival plans, two attack/two defense allocation, deterministic Campaign-style spot-count resolution, reset and seven rule assertions. It is not linked from the game and does not save progress.
- `drafts/game/FIELD-SANDBOX.md`: shippable Sandbox mode scope, Campaign separation, acceptance tests and Claude runtime handoff.
- `drafts/units/ARMY-CODEX-INSPECTION-COPY.md`, `codex-copy-1.js` through `codex-copy-5.js`, `inspect-copy.js`, and `codex-copy.test.js`: 37 visual descriptions keyed to the live `SIG` registry, plus a Node registry-parity test and a source-verified Army shelf hook. Draft only; Claude must integrate through the existing classic-script loader and verify mobile layout. No unit stats or combat effects change.
- `drafts/game/CAMPAIGN-FIELD-REEL-INTEGRATION.md`, `reel.js`, and `reel-button.js`: revised, defensive field-dispatch helpers for the four existing chapters, including invalid-data handling, accessible dialog/focus behavior, reduced-motion handling and a sibling-button integration pattern. Follow-up review adds a locked-chapter disclosure guard: only show a reel when the existing campaign menu considers that chapter unlocked. Illustrative objective map only, not a replay. Draft only; no runtime button or progress changes are live.
- `drafts/game/FLANK-ANGLE-SYSTEM.md`, `INK-ECONOMY.md`, and `SIGHTLINE-INTELLIGENCE.md`: research proposals with release-freeze boundaries and validation requirements.
- `drafts/game/STROKE-CONFIRMATION-HIERARCHY.md`: remove duplicate success feedback so the on-map target/side label stays readable; preserve meaningful error and replacement feedback.
- `drafts/game/MONETIZATION-MISSION.md` and `MONETIZATION-AUDIT.md`: commercial roadmap and source audit.

- `drafts/sandbox/battle-report-skins/`: disconnected visual study of Ink/Crayon/Pencil/Powder on a result card; `skin-comparison.html` is 1,957 bytes and compares identical attack/defense semantics. Enemy paths remain simplified. It is illustrative, not connected to live match data.
- `drafts/game/INK-STYLE-AND-BATTLE-REPORT-AUDIT.md`: source audit confirms Ink/Crayon/Pencil/Powder are existing render-only line skins and an opt-in Battle Report PNG already exists. The report currently uses neutral gray strokes; a disconnected style-preserving preview is available. No runtime or match-history changes.
- `drafts/game/BATTLE-REPORT-SKIN-INTEGRATION.md`: narrow Claude handoff for applying the player's existing skin to their own report strokes only; preserves simplified opponent paths, solid/dashed semantics, transient result data and opt-in export. Runtime integration and all tests remain outstanding.
- `drafts/sandbox/codex-plate/`: self-contained Codex lightbox prototype and a two-order tutorial illustration. The helper is 1,811 bytes, classic JS, same-origin asset-only, native-dialog based, catches malformed URLs, associates its caption accessibly, and respects reduced motion; `node --check` plus six mocked-DOM smoke checks pass; native browser and device accessibility tests remain open; the SVG plate is 2,945 bytes. Sandbox only; no runtime entry point or compressed production WebP is included.
- `drafts/game/CODEX-PLATE-AND-LIGHTBOX.md`: records the art team's vellum/gold/crimson/cobalt palette, prevents accidental changes to live team colors, grounds the first tutorial plate in existing Attack Village / Defend Bridge guidance, and hands Claude a safe lightbox integration brief. Direct/Flank/Envelopment remain concept art only until authoritative mechanics exist.
- `drafts/game/COSMETIC-VISIBILITY-AND-BATTLE-REPORT.md`: separates free ink-type simulation semantics from render-only paid/earned ink styles; defines simulation invariants, an opt-in privacy-safe Battle Report hypothesis, validation gates, and a source-audit handoff. No live renderer or match-history changes.
- `drafts/game/PREMIUM-COSMETIC-COMMERCE-DESIGN.md`: secure one-time cosmetic purchase, webhook, entitlement, refund and recovery design; no provider or runtime integration selected.
- `drafts/game/INDUSTRY-IDEAS-REVIEW.md`: decisions on feints, Async Duel, starter packs, XP multipliers, D2C cosmetics, reward experiments and live ops.
- `drafts/game/INK-TIDES-EVENT.md`: bounded community event concept with free participation and optional cosmetic sales.
- `drafts/sandbox/ink-tides/`: disconnected event landing-page preview with watercolor map treatment and an explicitly illustrative community objective; no live event data or rewards.
- `drafts/game/PERSONALITY-ENGAGEMENT-REVIEW.md`: review of Claude's contact geometry helper, current player-level strategy-dot scope, resolver integration gap, and required tests.
- These experiments are review material, not integrated game features or completed gameplay missions.

## Recent live-runtime progress (Claude-owned files)

- `docs/game/hud-duck.js` fades the top/action bars and calls `Muster.tuck()` when a planning stroke starts; `docs/game/muster.js` exposes the tuck/reopen behavior. The Field Muster opening briefing is now integrated in the live runtime (verified at `b5980eca282bcfafc1a29f5334301eeefc9ac34c`): it leads with the two orders, explains lane rules, labels scout information as uncertain, gives conditional advice for known bot styles, and keeps the full roster on demand. Claude previously reported a 390px headless Quick Play test for tuck/reopen with no page errors; real-phone, landscape, 5v5 and live-site orientation checks remain open.
- `docs/game/camp-menu.js` now presents campaign chapters as mission cards with spot counts, attack/defense budgets, and scout-report availability. The field-reel proposal builds on this existing menu information.
- Claude's `7c805b6` adds a server-side contact geometry model and tests, but the model is explicitly not wired into combat. The review found that current `rules.js` still resolves fights by objective/approach side and guard crossing; `contact.js` is not called. The stored strategy model has player-level attack/defense dots, not individual squad personalities. See the review before integration.

## Release-critical evidence before closing 1.0

- Current full server suite and 2,048-byte client-module guard pass on the same recorded SHA.
- Quick Play completes with drawn orders; two-client 5v5 reaches results.
- Physical-phone planning and match tests pass in portrait and landscape.
- Tested SHA is deployed; live match and wallet/Supabase persistence are verified.
- Four of five new players complete unaided and explain a failed attack.

## Current boundary and status

ChatGPT may edit `quality/drafts/units/`, `quality/drafts/game/`, and `quality/drafts/sandbox/`. Claude owns `docs/`, `server/`, `unity/` and `.github/`; Claude ports approved proposals into the game. The release checklist is authoritative for evidence; do not mark an item complete from a prototype or emulation alone.

No gameplay mission is marked complete by these sandbox commits. Mission 5 has an audit, disconnected storefront preview, and commerce design, but no payment integration, paid product, or storefront is live. Cosmetic visibility and Battle Report are validation proposals only. Mission 6 has a disconnected prototype and design handoff; a live Sandbox entry and mode are not implemented. Missions 7–9 are future design missions only; no event, bluffing mechanic or asynchronous mode is live.


## Current draft-owner handoff (2026-12-29)

- `drafts/game/WEBGL-TO-2D-PRESENTATION-HANDOFF.md`: source-checked P0 implementation brief for Claude. It defines the null-WebGL startup branch using the existing `src` painter and the existing `fit(W,H)` geometry, separates post-acquisition context loss from startup fallback, and lists renderer/interaction/release acceptance checks. This is a draft only; no `docs/` files changed and no Android device test is claimed.


## Live renderer fallback review (2026-12-29)

- `drafts/game/LIVE-2D-FALLBACK-REVIEW.md`: source review of the newly committed runtime 2D fallback. Confirms the loader order and visible-canvas presentation path; documents null-2D-context, DPR/geometry, `Array.prototype.at`, flat-rendering, and non-null WebGL failure gaps. No physical-device test is claimed. Next gate: verify both WebGL and fallback branches on the same SHA, then test the actual Android in-app browser and packaged mobile runtime; run syntax, full server and 2,048-byte client-module checks on that SHA.
