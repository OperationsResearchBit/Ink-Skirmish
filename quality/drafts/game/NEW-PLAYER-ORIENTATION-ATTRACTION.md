# New-player orientation as the player-attraction moment

**Status:** design and runtime handoff; not a live UI change  
**Owner:** ChatGPT design/specification; Claude owns runtime implementation  
**Scope:** Mission 2 — Codex battlefield, new-player orientation and command loop

## Product decision

Player attraction belongs inside the first-run orientation. Do not create a separate marketing mission or bolt a promotional screen in front of the game. The orientation should make the player want to command this particular ink army, understand the first two orders, and begin a match with confidence.

The live Field Muster briefing already teaches the two orders and lane rules. This proposal improves the *presentation and conversion path around that existing briefing*; it does not replace the rules explanation or invent new mechanics.

## Player promise

**Command your ink army. Draw two orders. See the battle unfold.**

Use this as a short, memorable promise, not a claim that every battle is fully player-controlled in real time. The player is making the important planning decisions through the existing Attack, Defend and Ready loop.

## Orientation sequence

### 1. Make the battlefield desirable (first glance)

- Lead with the actual game board and recognizable ink/tabletop art, not a wall of feature text.
- Show the two sides, a few readable squads, objective markers and one strong attack/defense stroke.
- Use the existing parchment/ink visual language and existing team colors. Do not introduce a competing art style or alter team identity.
- Keep the image composition calm: one focal objective, one attack stroke, one defense stroke. Avoid cluttered arrows, tiny labels or fake UI controls.
- Headline: **Command your ink army.**
- Supporting line: **Plan your attack. Hold your ground. Watch the battle unfold.**

### 2. Explain the two orders (the first useful instruction)

Reuse the live Field Muster wording and semantics:

- **ATTACK:** draw a line toward the spot you want to capture; the tip selects the spot and the approach side selects the lane.
- **DEFEND:** draw a line to guard a spot; the middle of the line selects both spot and side.
- **READY:** lock in your plan.

Do not imply that a stroke directly selects an individual enemy unit or that a player can issue real-time movement commands. Do not reveal hidden enemy positions.

### 3. Give a small first-match nudge

- Encourage the player to draw one attack and one defense, then tap READY.
- Keep the live scout note clearly labelled as uncertain intelligence; do not turn it into a promise or guaranteed counter.
- Keep conditional bot-style advice secondary to the two core orders.
- Keep the full roster available on demand, not expanded over the battlefield by default.
- Once the player starts drawing, preserve the existing tuck behavior so the board is clear. Make the Muster reopen affordance discoverable.

### 4. Close the loop after the first battle

- The result should explain the outcome in plain language and make the next action obvious.
- Offer **Play again** as the natural next step where the existing result screen supports it.
- Do not claim progression, rewards or unlocks unless the existing game state confirms them.
- Invite the player to share/invite only where the product already has a real, working path. Do not show dead-end social buttons.

## Copy set

Use concise copy that can fit at phone width:

| Placement | Copy |
|---|---|
| Orientation headline | Command your ink army. |
| Orientation subhead | Plan your attack. Hold your ground. Watch the battle unfold. |
| Attack label | ATTACK — choose the spot and the side you approach from. |
| Defend label | DEFEND — choose the spot and side your line guards. |
| Ready label | READY — lock in your plan. |
| First-match nudge | Draw one attack and one defense, then tap READY. |
| Roster affordance | Meet the squads (on demand) |
| Reopen affordance | Field Muster |

Preserve the existing more precise lane explanation in the expanded rules. These short labels are an entry point, not a replacement for the full explanation.

## Visual hierarchy

1. Battlefield art / real board state.
2. Headline and one-sentence player promise.
3. ATTACK, DEFEND and READY.
4. Scout note and conditional tip.
5. Roster details on demand.

The board must remain the hero. The orientation should feel like a field briefing, not an advertisement covering the game.

## Guardrails

- No changes to combat, capture, timing, rewards, wallet, rank, progression or matchmaking.
- No paid advantage and no cosmetic treatment that implies a gameplay advantage.
- No new onboarding gate that prevents returning players from entering a match.
- No forced animation, sound dependency or autoplay video.
- Respect reduced motion and narrow/short screens.
- Keep touch targets usable; do not cover Attack, Defend or Ready.
- Preserve uncertainty language for scout intelligence.
- Do not duplicate the existing briefing with a second competing tutorial panel.
- Claude owns all runtime files under `docs/`; this file is a handoff only.

## Acceptance criteria

### Source and behavior

- [ ] Reuses the existing Field Muster and current order semantics.
- [ ] First-run presentation makes the player fantasy and visual identity clear before asking for input.
- [ ] A new player can identify ATTACK, DEFEND and READY without sound.
- [ ] Player can enter a match without completing a long tutorial or reading the full roster.
- [ ] Existing tuck/reopen behavior remains intact.
- [ ] No hidden-information leak or inaccurate claim about combat control.
- [ ] Returning-player path remains fast.

### Device and comprehension

- [ ] Physical phone portrait: headline, order labels and primary controls are readable and tappable.
- [ ] Physical phone landscape: board remains visible; briefing can scroll or collapse without trapping input.
- [ ] Test at least five genuinely new players; target at least four of five to start and complete a first match unaided.
- [ ] At least four of five can explain what Attack and Defend do, and identify why a failed attack did not capture its target.
- [ ] Record confusion, time to first order, match-start rate and match-completion rate. Do not treat views or clicks alone as proof of successful onboarding.

## Preview of the intended first impression

```text
FIELD MUSTER

COMMAND YOUR INK ARMY.
Plan your attack. Hold your ground.
Watch the battle unfold.

ATTACK   Draw toward the spot you want to capture.
DEFEND   Draw to guard a spot.
READY    Lock in your plan.

Scout report: [existing uncertain scout note]

Draw one attack and one defense, then tap READY.
[Meet the squads]
```

This is a hierarchy/copy preview, not a claim that the exact layout is implemented.

## Evidence status

- The live runtime already has `docs/game/muster-brief.js` and `docs/game/muster.js`; the briefing explains the two orders, lane rules, scout note and conditional bot advice, and the roster is on demand.
- This proposal does not change those runtime files.
- Real-phone portrait/landscape orientation, new-player comprehension and attraction-to-match conversion remain unverified.
- Use `quality/PLAYTEST.md` for physical-device records and keep emulation evidence separate.
