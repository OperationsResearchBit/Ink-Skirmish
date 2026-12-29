# Field Muster — opening briefing and tactical advice

**Status:** design handoff for Claude. No live game files changed by this draft.

## Problem

The current FIELD MUSTER card appears when the plan message arrives. It immediately shows two compact columns of player rows, names, human/bot labels, tier/distinctions, and playstyle. The card has a close/reopen control, but its footnote only explains human versus bot labels. The useful plan hint is sent separately as `m.hint` and stored in `log`; it is not presented as the primary content of the muster card. Players therefore see a roster inventory before they receive an understandable tactical task.

The plan clock is already running (currently configured by `PLAN`, default 40 seconds). The UI should make the first decision easier without silently extending the match clock or changing order rules.

## Proposed first 8-second read

Make the first view a compact field briefing, not a roster wall.

1. **Your orders:** explain the two required actions with short numbered cards: draw one ATTACK line; draw one DEFEND line; then READY locks the orders.
2. **Scout note:** surface the exact `m.hint` string from the current plan message. Label it “uncertain” because the server itself says “Not certain.” Do not promote the suspected spot to a confirmed weakness.
3. **One tactical lesson:** show one sentence that explains the real attack/defense geometry and gives an actionable response.
4. **Roster on demand:** initially show team sizes and human/bot counts. Put individual player rows, banners, tiers, distinctions, and playstyles behind “View full roster.” Keep the roster available; just do not make it the first reading task.

The roster should remain dismissible and reopenable. A player who already knows the game should be able to close the briefing quickly and begin drawing.

## Tactical advice grounded in current rules

The authoritative rules in `server/lib/rules.js` say:

- An attack's objective is selected at its path tip.
- A defense's objective is selected at the middle of its path.
- The attack path's first approach near the objective sets its left/centre/right side.
- The defense path's middle sets the side it guards.
- A normal defense catches one attacker on its matching side; the team takes the objective when any attacker gets through. Hill/boost/strong effects can raise the blocking strength.

Use a clear baseline tip:

> **Mind the lane.** Your attack path chooses its approach side; your defense path chooses the side it guards. A defense catches an attack on its side, so vary the approach or coordinate another squad when a lane looks covered.

This is more useful than “spread out” as a universal prescription: stacking attackers can be valid counterplay against a defended lane, while another lane can also bypass a defense. Advice should explain the rule and let the player decide.

## Optional opponent tendency

The current plan packet already includes `m.hint`. Its server-generated text includes:
- a randomly selected “Looks thin at [spot]. Not certain.” scout clue;
- one of three bot tendencies when the opposing team has bots: spread out, attack aggressively, or defend.

Keep the whole note labelled **uncertain scout report**. When a tendency is present, offer one conditional counter-tip:
- **Aggressive AI:** keep a defense order available for a lane you cannot afford to leave open.
- **Sentinel AI:** vary the approach side instead of repeating one lane.
- **Generalist AI:** avoid leaving every objective uncontested; prioritize the objective that matters to your plan.

Do not present the tip as a guaranteed prediction. Human opponents' orders are hidden. The bot tendency describes the chosen style, not the exact order placement.

## Integration notes

- Pass the existing hint into the current muster display: `Muster.show(m.muster,m.team,m.hint)` in the plan-message handler.
- Add the briefing as the leading section of the existing `#muster-card`.
- Keep the existing safe roster projection. Do not expose wallets, XP, hidden orders, or more player data.
- Move the existing team columns into a collapsed roster region. Preserve banner previews and their human/bot labels.
- Use the current close/reopen pattern and preserve keyboard/touch access. The live HUD now exposes `Muster.tuck()` and `hud-duck.js` calls it when a drawing stroke starts; preserve that behavior.
- The briefing must not block the battlefield or the bottom HUD more than the current card, and it must not add a new listener to the order canvas.
- No new server field is required. Keep `m.hint` as untrusted display text and render it with `textContent`, not `innerHTML`.

## Acceptance checks

- A first-time player can explain ATTACK, DEFEND, and READY after reading the opening view.
- The scout hint is visible without opening the Radio drawer and is explicitly marked uncertain.
- The player can explain that attack and defense paths select approach/guard sides.
- Roster details are available but do not dominate the first screen.
- At 390px portrait and landscape, the briefing is readable without overlapping map or controls.
- A returning player can dismiss the briefing immediately.
- The existing plan timer, one-attack/one-defense limit, readiness lock, battle rules, and roster privacy remain unchanged.
- No recommendation claims to know hidden human orders or guaranteed weak spots.

## Claude handoff

Inspect `docs/game/muster.js`, `muster-render.js`, `muster-style-a.js`, `muster-style-b.js`, `msgs.js`, `server/lib/match.js`, and `server/lib/rules.js`. Port the compact briefing into the existing muster card and pass the already-existing plan `m.hint` into it. Keep the live runtime changes within the owner's current release boundary; do not add new server intelligence or change the plan duration as part of this UX pass.
