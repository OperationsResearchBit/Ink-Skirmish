# DeepSeek industry-ideas review — product decisions

Date: 2026-12-29
Status: research and product direction only. No runtime code or combat rules changed.

## Executive decision

DeepSeek's strongest insight is that Ink Skirmish should monetize its hand-inked identity and build social replay value around its simultaneous-order bluffing. Its weakest suggestions are paid progression boosts, paid access to asynchronous multiplayer, and changing the reward economy before retention and balance are measured.

Keep these workstreams separate:

1. **Release and mode quality:** finish 1.0, then ship the Field Sandbox and continue Campaign improvements.
2. **Commercial product:** build a small direct-to-consumer cosmetic collection with secure fulfilment.
3. **Long-term engagement:** test readable feints, asynchronous play, and seasonal events only after the core loop is reliable.

The order matters. Do not let a new live-ops system or payment provider delay the release gates.

## Decision matrix

| Proposal | Decision | Timing | Reason |
|---|---|---|---|
| Readable feint / bluff action | Research and prototype | After 1.0 combat freeze | Strong fit for simultaneous hidden orders; requires clear counterplay and explicit costs |
| Decoy arrow / fake order | Reject for now | Not scheduled | Risks making the drawing interface lie about what was committed |
| Ink colour / hesitation as player tells | Research only | Later | Potentially interesting social tells, but easy to misread and difficult to validate |
| Async Duel | Architecture discovery | After core mode work | Broadens availability, but needs persistent turn state, expiry, notifications and abandonment rules |
| Paid Async Duel | Reject | Not planned | Splits the multiplayer community and paywalls a core social feature |
| D2C cosmetic storefront | Accept | Monetization mission | Browser-native distribution and strong visual identity fit |
| Starter pack with coins + XP boost | Reject as proposed | Not planned | XP boost sells progression speed and risks making spending feel like a competitive shortcut |
| Premium cosmetic bundle | Accept | First paid product | One clear, non-consumable purchase is simpler to fulfil and support |
| Season pass | Defer | After repeatable content pipeline exists | Requires reliable event cadence, transparent expiry and ongoing fulfilment |
| Permanent XP multiplier | Reject | Not planned | Paid progression advantage and economy inflation |
| Reward-table A/B test | Defer | After analytics baseline | Changing rewards before measuring retention could inflate currency without improving play |
| Ink Tides visual event | Accept as future event | After 1.0 and basic telemetry | Strong art identity; can be enjoyable without altering combat rules |
| Cosmetic drop-rate boosts | Defer / likely avoid | Later | Avoid opaque odds and pressure loops; direct transparent cosmetic sales are better suited to this game |
| Drawing/ink physical combat effects | Defer | Separate combat research | Current skins should remain appearance-only until a deliberate balance project approves gameplay effects |

## Bluffing: preserve trust in the drawing surface

Ink Skirmish's distinctive tension comes from players committing attack and defense strokes before the opponent's orders are revealed. That is already a bluffing system; it does not need arbitrary fake inputs to become one.

A future feint proposal must answer:

- What exact order is committed, and what does the opponent see?
- Does a feint consume the normal attack or defense budget?
- What can the opponent do to detect or counter it?
- What is the cost of a failed feint?
- Does it change path geometry, contact, capture, guard or damage?
- Can a player understand the result from the replay without sound?

**Preferred prototype:** a named, explicit feint order with a visible commitment and a documented resolution. Do not make ordinary attack strokes secretly fake. Keep ink colours and hesitation timing cosmetic / non-authoritative unless evidence shows they create fair, learnable information.

No feint mechanic is approved for 1.0.

## Async Duel: product and architecture boundary

Async Duel should be free if built. It is a community-growth mode, not a paid convenience tier.

Before implementation, inspect the current match state and server lifecycle. A viable design needs:

- Durable match ID and server-owned state snapshots.
- Per-player turn status and immutable locked-order records.
- Deadline, expiry, cancellation and abandoned-game policies.
- Reconnect/recovery and duplicate-submit protection.
- Notifications that do not reveal hidden opponent orders.
- A server-authoritative resolution point after both submissions.
- Data retention, deletion and abuse/rate-limit policy.
- A clear distinction between a player who has not submitted and a player who submitted an empty/invalid order.

Do not store secrets in browser local storage or trust a client timestamp to decide whether a turn is late. Do not begin implementation until the state model, hosting/persistence cost and notification path are understood.

## First paid product: transparent cosmetic collection

Keep the existing earned-currency catalogue unchanged. The first paid SKU should be a new non-consumable collection, not a starter pack that combines currency, XP and a time-limited boost.

Working SKU: `founders-field-kit-v1`.

Suggested contents: one exclusive banner treatment, one matching heraldic emblem and one supporter insignia. Exact art, price and terms need owner approval. No coins, XP, combat effects, extra information, matchmaking preference, ad removal or exclusive mode access.

Use a hosted checkout and server-verified fulfilment. Never grant on browser redirect or client success message. Keep paid entitlements separate from the coalesced earned-currency wallet and support refund, chargeback, retry, idempotency and recovery.

The detailed technical design remains `PREMIUM-COSMETIC-COMMERCE-DESIGN.md`. This review does not select a provider or authorize live payment implementation.

## Ink Tides: first event concept

Ink Tides should be a visual and community event, not a temporary combat-balance patch.

A low-risk first event could include:
- A temporary map treatment / title screen / menu presentation.
- One free event challenge with a clearly stated objective.
- A community-wide participation milestone.
- One optional premium cosmetic collection that remains clearly described.
- A final illustrated dispatch showing community progress.

Do not use randomized paid drops, expiring paid currency, streak pressure, or event-exclusive combat power. Keep the first event manually scheduled and small; do not build a full live-ops platform to run one event.

## Metrics before tuning

Establish a baseline before reward changes or A/B tests:

- New-player tutorial completion.
- First Quick Play completion.
- Matches started / completed / abandoned.
- Rematch rate and sessions per returning player.
- Campaign chapter starts / completions.
- Sandbox starts / resets / completed experiments.
- Queue wait and two-client match completion.
- Purchase view → checkout start → verified purchase funnel.
- Refund / chargeback rate and support contacts.

Do not optimize solely for session length or spend. A healthy outcome is more players understanding the game, finishing matches, returning voluntarily and supporting it without competitive advantage.

Do not change the 50-coin / 40-XP win reward on DeepSeek's suggestion alone. First obtain a cohort baseline and model inflation, sinks, and time-to-cosmetic unlock.

## Team handoff

**Claude — gameplay and runtime**
1. Keep the Field Sandbox as the next new mode after 1.0.
2. Preserve the current simultaneous-order bluffing; do not add feints to frozen combat.
3. Prepare an Async Duel architecture assessment only after the mode work is stable.
4. Keep ink skin effects cosmetic unless a separate balance proposal is approved.

**Monetization/design**
1. Continue the Founder's Field Kit product and secure fulfilment design.
2. Draft Ink Tides as a no-combat-change event.
3. Define analytics events and privacy-minimal baseline metrics.
4. Do not implement coin/XP bundles, XP multipliers, paid Async Duel, or randomized paid drops.

## Evidence and references

The supplied DeepSeek summary cites talks by title and year, but the talk metadata, exact quotations, and attributed pricing advice should be independently checked before being repeated in public marketing or design documentation. The product decisions above are based on fit with Ink Skirmish's current systems, not on treating every reported GDC takeaway as a verified fact.
