# Field Muster — Claude integration gate

**Reviewed against main:** `da97bad7d38ca2c40156ca495357b09402fa0269`  
**Status:** design and disconnected helper exist; the live Muster briefing is still not integrated.

## Source trace

- `server/lib/match.js` already sends the plan packet with `m.hint`; it includes ranked/unranked context, an uncertain scout clue and, when the other team has bots, one style `tell`.
- `server/bots.js` defines the exact current style text:
  - Generalist: “They spread their squads about.”
  - Aggressor: “They like to go all out on attack.”
  - Sentinel: “They dig in and guard.”
- `docs/game/msgs.js` still invokes `Muster.show(m.muster,m.team)`. It stores `m.hint` separately in `log`; the hint is not displayed in the Muster panel.
- `docs/game/muster.js` still accepts only roster and side. It builds the current roster panel and retains close/reopen/tuck behavior.
- `docs/game/hud-duck.js` calls `Muster.tuck()` on the first planning stroke. Preserve this; it prevents the pre-match card from covering the map while drawing.
- The default plan clock is 40 seconds and begins before this card appears. Do not pause or extend it.

## Deliverable

Implement the existing design in `MUSTER-BRIEFING.md` inside the existing `#muster-card`. Do not add another overlay, server field or order-canvas listener.

1. Extend the existing call to pass the already-present hint: `Muster.show(m.muster,m.team,m.hint)`.
2. Extend the existing Muster function signature to accept that hint.
3. Put the two order instructions first: draw one ATTACK, draw one DEFEND, then READY locks the orders.
4. Display the existing scout note as explicitly **uncertain**. Never restate “Looks thin” as a confirmed weakness.
5. Explain the real lane rule: attack path tip selects its objective/approach; defense path midpoint selects its objective/guarded side. A normal defense blocks one matching attacker; additional attackers can overwhelm it. Hills and in-match effects can strengthen defense.
6. Show one conditional counter-tip only for an identified bot style. If the opponent has no bots or the hint has no style tell, do not invent a human-opponent tendency.
7. Put individual roster rows behind the existing “View full roster” control; preserve team counts, banners and human/bot labels.
8. Keep the card dismissible/reopenable. Preserve `Muster.tuck()` and automatic tuck on drawing.

## Security and timing

- Treat `m.hint` as untrusted display text. Use `textContent`, not `innerHTML`.
- Do not show hidden human orders, wallets, XP, tokens or extra roster fields.
- Do not change `PLAN`, READY rules, attack/defense limits, fog-of-war, scoring, result or match phase.
- Do not create a second briefing lifecycle or add handlers to the battlefield canvas.

## Local helper regression test

The existing disconnected helper is `quality/drafts/sandbox/muster-briefing/muster-briefing.js`. A new regression suite lives beside it:

```sh
node --test quality/drafts/sandbox/muster-briefing/muster-briefing.test.js
```

It exercises roster counts, all three exact bot style strings, uncertainty preservation, missing-hint behavior and markup-looking text. It validates the helper only, not the production DOM.

## Acceptance on Claude's implementation SHA

- First-time players can explain ATTACK, DEFEND and READY after reading the opening view.
- Scout content remains visibly uncertain and is available without opening Radio Traffic.
- Bot tips match the actual server tendency strings and remain conditional.
- Roster details are available on demand, not dominant in the opening view.
- A returning player can dismiss the card immediately; the first stroke tucks it as before.
- At 390px portrait and landscape, the briefing does not obscure objectives or bottom controls.
- Run focused helper tests, the full server test suite and the client-module byte guard on the same SHA.
- Test a physical phone before calling the integration mobile-verified.

## Non-goals

No new scout intelligence, opponent prediction model, bot behavior, gameplay mechanic, replay event, analytics, progression, wallet or monetization change. This handoff is for the next player-comprehension slice in Mission 2.
