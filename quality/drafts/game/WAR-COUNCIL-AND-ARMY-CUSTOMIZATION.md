# War Council and army customization — source audit and implementation handoff

**Status:** source audit and design handoff; no runtime code changed  
**Mission:** 3 — War Council and army customization  
**Reviewed main SHA:** `350e5a487c36c3bcc8c6798fba772bca405cd83b`  
**Runtime owner:** Claude  
**ChatGPT scope:** source review, QA definition and disconnected preview only

## Decision

Do not build another menu. The live game already has the main War Council pieces:

- The HUD tray has **My dots**, with Attacker and Guard detail pages.
- The Army Codex lets an unlocked unit be assigned to Attack or Guard.
- The War Council shows earned labels, trait drift, synergies, doctrine, terrain affinity, bonds and recent history.
- A discovered synergy can be selected; the server validates and saves the choice.

The missing work is player comprehension and device validation, not a new progression system. Make the distinction between direct battle effects and personality development unmistakable, while preserving the existing one-active-synergy rule.

## What is already live

| Surface | Source-grounded behavior | What is not established |
|---|---|---|
| My dots | `docs/game/menus.js` adds the tab; `docs/game/dots.js` renders Attacker/Guard pages through `dotDetails`. | No physical 390px touch test is recorded here. |
| Personality | `docs/game/ds.js` shows Recruit/Veteran, XP, origin-to-current trait values, earned labels, bonds and recent notes. | The player-facing meaning of each trait and the active synergy trade-off could be clearer. |
| Synergy selection | Every discovered synergy is rendered as a button; `server/lib/conn.js` routes the selection; `server/lib/strategy/synergies.js` validates and persists it. | The three combat effects are not explained by the current picker. |
| Unit fielding | `docs/units/vault-card.js` assigns an unlocked unit to Attack or Guard and stores `inkArmy`. Locked units retain XP gating. | This is not a six-unit battlefield deployment system. |
| Six-dot shelf | `docs/units/vault-formation.js` explicitly calls the six selected items a collection display. It stores `inkDeploy`. | Do not describe this as the squad deployed in a match. |
| Doctrine and affinity | The War Council presents a doctrine slot (300 XP gate) and one terrain affinity. | Do not imply a doctrine has a battle effect unless its effect is independently demonstrated. |

## The real synergy split

The source defines eight synergies. Three are in `FIGHT` and have direct battle effects in `server/lib/strategy/effects.js`; the other five nudge personality traits but do not receive a direct synergy bonus in that function.

### Direct battle synergies

| Synergy | Discovery condition | Direct effect when selected |
|---|---|---|
| **Anvil & Hammer** | A guard blocks while a partner's attack gets through. | On a linked attack, a small per-level chance gives the guard line one extra stop. The resolver reads `d.extra` as capacity 2 instead of 1. |
| **Breakthrough** | A linked pair gets through a guarded spot. | A linked attack arrives sooner: 1% per mastery level (up to 3%) normally; the current code applies a 1.5 multiplier when the attack has Road affinity (up to 4.5% at level 3). Verify this combined rate in the balance gate before using a numeric player-facing claim. |
| **Rallying Bond** | A linked pair both gets through while one of the pair is wounded. | A wounded linked attacker has a 2%-per-level chance to rally. The resolver then requires two guard capacity to stop that attacker instead of one. |

These are small, capped effects. Avoid words such as “double damage,” “guaranteed breakthrough” or “invincible.”

### Personality-development synergies

| Synergy | Discovery condition | Trait nudged |
|---|---|---|
| **Perfect Timing** | A linked pair both taps Attack and both get through. | Aggression |
| **Flexible Formation** | Your attack is stopped, your guard blocks, and your partner gets through elsewhere. | Independence |
| **Early Warning** | Your guard blocks while your partner attacks an unguarded spot. | Leadership |
| **Loose Command** | You lead a linked attack through while a teammate gets through alone elsewhere. | Independence |
| **Open Flank** | A teammate is stopped at a guarded spot and you get through an unguarded spot. | Independence |

These five have **no direct synergy battle bonus**. They advance the attacker's personality history through trait drift; a sufficiently trained dot can later qualify for the separate in-character personality haste rule. Do not label them as combat upgrades.

## Critical selection consequence to make explicit

The current code allows any discovered synergy to be chosen:

- `choose(w,id)` accepts any known, discovered synergy, not just the three in `FIGHT`.
- `active(dots)` returns the player's explicit choice first. Only when there is no explicit choice does it fall back to the most-practised entry from `FIGHT`.
- `boost()` has direct battle branches only for Anvil & Hammer, Breakthrough and Rallying Bond.

Therefore, choosing one of the five personality-development synergies **uses the one active slot** and means no direct battle synergy is selected. That can be a valid strategic/personality choice, but the current label “personality only” does not explain the consequence.

Recommended pre-selection disclosure:

> **Choose one active path.** Battle synergies give a small, capped battle effect. Personality paths develop your dot without a direct synergy battle bonus. Choosing a personality path replaces your active battle synergy.

Keep one active choice; do not silently turn the five personality paths into extra passive battle bonuses.

## Proposed presentation inside the existing My dots panel

Use the current parchment card, current Attacker/Guard tabs and existing data. No new top-level menu.

```text
WAR COUNCIL
[ ATTACKER ] [ GUARD ]

Attacker · Recruit · 125 XP
Leadership       48 → 48
Aggression       65 → 66
Independence     35 → 35
Support          42 → 42

ONE ACTIVE PATH
Choose one. Your choice replaces the previous path.

BATTLE EFFECTS
★ Breakthrough       3 / 6
  Linked attacks arrive slightly sooner.

  Anvil & Hammer     2 / 8
  A linked guard may stop one extra attacker.

  Rallying Bond      1 / 6
  A wounded linked attacker may take two guard
  stops to halt.

PERSONALITY DEVELOPMENT · NO DIRECT BATTLE BONUS
  Perfect Timing     2 / 6 · Aggression
  Flexible Formation 1 / 6 · Independence
  Early Warning      1 / 6 · Leadership
  Loose Command      0 / 6 · Independence
  Open Flank         0 / 6 · Independence

[ selected path is always clearly marked ]
```

The numbers above are illustrative layout content, not a real wallet snapshot. Production copy must bind to the actual wallet values and discovered records.

### Interaction and mobile guardrails

1. Keep the existing Attacker/Guard switch and one active selection.
2. Group the three battle synergies separately from the five personality-development synergies.
3. Show the active marker, mastery progress and partner on every discovered option.
4. Before a personality-only choice is committed, explain that it replaces the active battle synergy. Do not add a second active slot.
5. Preserve server validation and persistence. The client must not calculate or award a synergy.
6. Keep buttons at least 44px high; ensure the panel scrolls within the tray rather than covering Attack, Guard or READY.
7. Test 390px portrait, 320×568, and narrow landscape with touch, keyboard focus and text zoom.
8. Verify the council is unavailable during active skirmish/march states. `menus.js` gates Ability to planning but adds My dots in its general menu build; test actual visibility before deciding whether a phase gate is needed.
9. Keep the Codex's six-dot shelf labelled collection-only. Do not connect it to match deployment as part of this mission.

## Required validation

### Source and regression

- Keep the existing strategy tests in `server/test/dots.test.js`; they already cover discovery, drift, default battle-synergy selection, one explicit Breakthrough selection, invalid choices and capped effects.
- Run the supplemental source probe `node quality/drafts/sandbox/war-council-validation.test.js`. It asserts the three-versus-five classification, one-slot replacement behavior, all three selected battle-effect branches, invalid selection rejection and preview touch/disclosure markers. It is deliberately outside the default server test runner; it reads current server modules but does not edit them.
- Add regression coverage for selecting each personality-only synergy as the explicit active choice, and confirm the three direct battle effects are not simultaneously applied.
- Confirm a chosen synergy survives save/reload and the wallet response updates the marker.
- Confirm locked Codex units cannot be assigned to Attack or Guard; unlocked selection persists after reopening.
- Confirm the six-dot shelf remains collection-only.

### Player and device

- At 390px width, a player can inspect Attacker and Guard, assign an unlocked unit, identify the one active path, and explain the difference between the two synergy groups without help.
- Test a recruit with no discovered synergies, a player with only a personality synergy, and a player with both kinds discovered.
- Test long names, zero progress, max progress, missing partner text and malformed/unknown synergy IDs safely.
- Confirm touch targets, scrolling, focus and close/reopen behavior on a physical phone.
- Confirm the War Council is absent during a live skirmish and does not delay planning.

## Scope boundary

This handoff changes no combat rules, progression thresholds, XP, coins, wallets, unit stats, deployment rules, or paid features. Do not modify `docs/`, `server/`, `unity/` or `.github/` from this task. Claude owns any runtime implementation. The handoff and prototype are not evidence that the mission is complete.

## Current result

**Source audit: complete.** **Presentation handoff: prepared.** **Runtime clarity change: not implemented.** **390px and physical-device tests: not run.** **Mission 3 remains open** until the implementation and evidence gates above pass.
