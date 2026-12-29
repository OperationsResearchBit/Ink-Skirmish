# Cosmetic visibility and shareable battle reports

Date: 2026-12-29
Status: product design and validation plan only. No runtime code, ink mechanics, wallet, payment, account, or analytics implementation changed.

## Executive decision

DeepSeek identifies a real weakness in the previous monetization plan: a cosmetic is not valuable merely because it exists in a catalogue. It must be visible during play, recognizable in a screenshot, and persistently attributable to a player. Ink Skirmish's most visible surface is the drawn order itself, so ink appearance is a stronger first premium category than hidden banner or menu chrome.

Adopt a strict separation between **ink type** (simulation semantics) and **ink style** (render-only appearance). Explore an end-of-match Battle Report as a shareable acquisition artifact, but validate screenshot recognition and voluntary sharing before funding a large cosmetic catalogue.

This is not an approval to ship paid styles. The live renderer, skin catalogue, persistence model and capture/export capabilities must be audited first.

## 1. Separate simulation semantics from appearance

| Layer | Examples | Commercial rule |
|---|---|---|
| Ink type / order semantics | Existing crayon, pencil, powder types and any associated timing, width, movement, collision or effect | Free and available under the existing gameplay rules; never paywalled |
| Ink style / render treatment | Watercolor wash, sumi-e, blueprint, neon, grain, edge bleed, shimmer | May be earned with coins or sold as a clearly cosmetic entitlement |
| Paper / map presentation | Parchment, grid paper, chalkboard | Cosmetic; preserve terrain and objective contrast |
| Banner / profile / end-card frame | Heraldry, insignia, report border | Cosmetic; secondary to in-match visibility |

Do not assume the named ink types currently have the gameplay properties suggested in outside commentary. Audit the actual source before describing their mechanics. The table is a taxonomy, not a claim about current implementation.

### Non-negotiable visual invariants

Changing style must not change:
- stroke geometry, path coordinates or hitboxes;
- semantic width, collision width or any width used by the resolver;
- movement speed, timing, delay, range, damage, guard, blast or contact;
- target acquisition, order priority or hidden-information exposure;
- contrast needed to distinguish attack from defense, team ownership, objectives and feedback.

The renderer must consume an already-resolved semantic stroke and apply appearance without mutating the authoritative order. Prefer a render-only style descriptor (palette, texture, opacity treatment, edge treatment) with no access to simulation parameters.

A/B or snapshot tests should compare the same semantic stroke under each style and assert identical geometry, hitbox, timing and resolver inputs. A screenshot difference is expected; a simulation difference is a release blocker.

## 2. First cosmetic candidates

Start with two or three styles, not a large catalogue:
1. **Watercolor Wash** — soft pigment pooling and controlled edge bleed.
2. **Sumi-e** — expressive brush texture, with a strict mask that preserves semantic stroke bounds and team readability.
3. **Blueprint** — fine drafting texture and restrained technical accents.

These are working art directions. Each must be tested at phone scale, on both teams' maps, over every relevant terrain and background. Opponent visibility is a feature, but it must not reveal more information than the underlying order already reveals.

Do not add animation or shimmer until reduced-motion, visual noise and low-end-device costs are assessed. Never use hue alone to distinguish teams or attack from defense.

## 3. Battle Report: shareable artifact hypothesis

A post-match report could carry the game's identity beyond the browser and give players a reason to display their cosmetics. It is a hypothesis, not an assumed growth loop.

### Proposed card content

- Ink Skirmish name/mark and match outcome.
- Both teams' drawn attack and defense strokes, using the actual match record where available.
- A compact map thumbnail and key objective result.
- Player-selected cosmetic styles and report frame.
- Optional short match code or share URL only if the service can safely support it.
- Clear attribution and a small site URL / game mark.

Do not fabricate a replay from the final board. If historical stroke data is unavailable, show only a truthful final-state summary and label it as such. Never include recovery codes, wallet tokens, private identifiers, opponent account details, hidden orders, or personal data. The default should be an explicit player-initiated export/share action, not automatic publication.

### Feasibility audit before building

Inspect whether the server/client currently retain:
- both teams' submitted stroke geometry after resolution;
- team/style metadata at the time of the match;
- match outcome and objective result;
- safe, non-identifying attribution labels;
- a stable match record that can be rendered after the match ends.

If the required data is not available, first design a privacy-minimal match summary contract. Do not add durable match-history storage merely to make a card if a safe transient result payload is sufficient.

### Card acceptance tests

- The card accurately represents the resolved match, not an invented replay.
- Opponent hidden orders are never exposed before the match is resolved.
- Players can preview before exporting or sharing.
- Export is opt-in and contains no wallet/recovery credentials or private identifiers.
- Card remains legible at common social preview sizes and 390px mobile width.
- Cosmetic frame changes pixels only; all match facts remain identical.
- A player can use a default free frame and still share a complete card.
- The game mark and URL remain readable without obscuring the battle strokes.

## 4. Validation before catalogue investment

Do not build a broad cosmetic store before testing whether the product is visible and valued.

Run a small, consent-aware usability study with representative players:
1. Show otherwise identical battle screenshots with default and candidate styles.
2. Ask participants to identify the style without being told where to look.
3. Ask which strokes belong to which team and which orders are attack/defense.
4. Check whether cosmetic texture reduces tactical comprehension.
5. Let players preview a report card and offer an optional share/export action.
6. Measure actual voluntary exports/shares, not stated intent alone.

Suggested initial decision gates (product targets, not existing telemetry):
- At least 4/5 test players can identify the style in a screenshot without prompting.
- At least 4/5 can still identify team and order semantics correctly.
- No style causes a meaningful drop in attack/defense or objective comprehension.
- Report-card export is discoverable without interrupting match completion.
- Measure real export/share rate per eligible completed match; set a scale-up threshold only after a baseline sample is collected.

If style recognition fails, improve visibility or drop the style. If card sharing is negligible, do not assume a report frame will drive acquisition. Reassess the product proposition with player interviews and actual purchase intent before pivoting to ads.

## 5. Starter packs and rewarded trials

### Starter pack

Defer. DeepSeek's proposed exclusive style + coins + XP boost bundles three different value propositions. The XP boost contradicts the current no-paid-progression-advantage principle and can distort the earned economy. If a bundle is later tested, limit it to one new cosmetic plus a transparent amount of optional earned-currency equivalent only after coin-pack safeguards are live. Do not include an XP multiplier.

### Rewarded cosmetic trial

A time-limited, opt-in cosmetic preview could be tested later, but it is not automatically a low-risk feature. It introduces an ad provider, consent/privacy requirements, age and regional handling, reward verification, fraud prevention, platform-policy checks and a new dependency. Never show ads during planning, active battle or results. Do not implement until the owner approves an ad model and the product can measure whether the trial converts without harming trust.

The suggestion to fall back to rewarded video and coin packs if sharing is weak is not proven. Ads monetize only with sufficient eligible traffic, fill, acceptable user experience and compliant implementation; coin packs depend on an economy players value. Validate both independently rather than treating them as guaranteed alternatives.

## 6. Revised product order

1. Audit the existing ink-type and ink-skin implementation, renderer, semantic width, hitboxes and order serialization.
2. Define the render-only style contract and invariant tests.
3. Prototype two or three styles with free/default comparison; test opponent readability at phone scale.
4. Audit available post-match data and privacy boundaries.
5. Prototype an opt-in Battle Report using only verified match facts.
6. Measure style identification, tactical comprehension, report exports/shares and qualitative reactions.
7. Only then decide whether to launch a small paid style collection and one paid report frame.
8. Evaluate starter packs, coin packs or rewarded cosmetic trials separately, after their own economic and compliance review.

This sequence is a validation order, not permission to delay Release 1.0. Discovery and disconnected prototypes can proceed in quality drafts; live renderer, commerce, ad, analytics and match-history changes remain separately approved runtime work.

## Team handoff

**Claude — source and runtime audit**
- Locate actual ink type definitions, current line skins, render pipeline and all code paths that consume stroke width/geometry/timing.
- Confirm which properties are semantic and which are purely visual; do not infer gameplay effects from cosmetic names.
- Locate the exact post-match data available to both clients and identify whether submitted strokes survive resolution.
- Report concrete files, data contracts, constraints and tests. Do not modify runtime code in this audit.

**Art/product**
- Create two or three render-only style studies on identical recorded strokes.
- Create a Battle Report layout using verified data only.
- Test screenshot recognition and readability before expanding the catalogue.

**Monetization**
- Keep the first premium-product proposal open pending validation of ink-style visibility and entitlement persistence.
- Do not add XP boosts or assume rewarded ads / coin packs are a guaranteed fallback.
- Keep current earned-currency items available under their existing unlock paths.

## Relationship to other documents

This document refines the product sequence in `MONETIZATION-MISSION.md` and the industry review in `INDUSTRY-IDEAS-REVIEW.md`. It does not supersede the secure fulfilment requirements in `PREMIUM-COSMETIC-COMMERCE-DESIGN.md`. No live feature is implemented by this document.
