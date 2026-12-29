# Claude next-mission queue — source-checked

**Reviewed against main:** `da97bad7d38ca2c40156ca495357b09402fa0269`  
**Purpose:** avoid redoing work Claude has already integrated and keep the mission sequence tied to release evidence.

## Recent runtime work already on main

| Area | Runtime commit | Current state |
|---|---|---|
| Army Shelf descriptions | [3a91647](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/3a91647f4c02b623e9bf76325ab7cd8391aa2891) | Copy loader and selected-unit blurb are integrated. Validate the 32 active `DOTS` catalogue entries; see `../units/ARMY-SHELF-LIVE-VALIDATION.md`. |
| Battle Report equipped skin | [f3966e3](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/f3966e3b952a505660ea937bbf40f910875f643e) | The player's own orders now use the equipped line skin. Keep the earlier QA matrix; run actual 390px and PNG visual checks. |
| Campaign Field Reel | [da97bad](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/da97bad7d38ca2c40156ca495357b09402fa0269) | Field Reel buttons and dialog are now in the Campaign menu. Validate lock parity, chapter content, focus return, reduced motion and small screens. |

The Server tests and Deploy to itch.io workflows both reported success for `da97bad`. This is useful CI evidence for that SHA, but not a physical-phone test or proof of live Facebook in-app-browser rendering.

## Ordered remaining work

### 0. Release blocker — real battlefield verification

Keep the blank-battlefield investigation P0 until the exact tested renderer SHA has been exercised in the target Android Facebook in-app browser and ordinary Chrome/Samsung Internet. Verify both the normal WebGL path and the 2D presentation fallback, portrait and landscape, touch interaction and a completed battle. A home screen or a desktop/emulated browser is not sufficient evidence.

### 1. Mission 2 — finish the first-match command explanation

The live plan packet already includes `m.hint`, but `docs/game/msgs.js` still calls `Muster.show(m.muster,m.team)`; the roster card does not display the hint or lead with the two required orders. Implement `MUSTER-BRIEFING-INTEGRATION-GATE.md` using the existing `MUSTER-BRIEFING.md` and sandbox helper. Preserve the plan timer and the first-stroke tuck behavior.

Then validate the full command loop: drawing, replacement, READY lock, march acknowledgement, blocked/breakthrough explanation, result and sound-off comprehension. Use the existing command-feedback and stroke-confirmation drafts rather than creating duplicate notification systems.

### 2. Mission 3 — verify War Council and Army customization

The Army description hook is integrated, so validate it rather than redesign it. Check all active dot entries, locked/unlocked states, attacker/defender selection, saved selection and synergy selection. Any change to synergies must remain separate from personality-only copy and must not make cosmetic text affect combat.

### 3. Mission 4 — balance evidence

Run the prescribed 10,000-match trained/new cohorts and report the actual win-rate convention, confidence/variance, roster and synergy strata. The target in the mission tracker is trained win rate at or below 52%. Do not substitute hand-picked matches, a small simulation, or a balance-gate helper's summary for the simulator itself.

### 4. Mission 5 — sustainable monetization

The source audit, storefront concept and commerce design exist. Do not ship checkout until provider, webhook verification, entitlement reconciliation, refund handling, account recovery and competitive fairness safeguards are selected and tested. No paid combat power.

### 5. Mission 6 — Field Sandbox mode

The disconnected Field Lab and `FIELD-SANDBOX.md` describe the intended mode. After the current 1.0/release-critical work, integrate the separate mode with known rival plans, two attack/two defense orders, deterministic resolution and reset. It must not award XP, coins, stars, mastery or persistent results.

### 6. Mission 7 — Ink Tides

Future bounded community event only after 1.0 and mode stability. Keep participation free and avoid random paid drops or combat effects.

### 7–8. Bluffing and Async Duel

Remain deferred until the combat freeze and durable-turn-state review respectively. Do not add hidden fake ordinary arrows or a persistent social mode before their prerequisites.

## Evidence discipline

- Keep source integration, prototype checks, full CI, deployment and physical-device verification as separate statuses.
- Record the exact SHA for all test results.
- Run the full server suite and 2,048-byte client module guard on the same SHA.
- Do not close mission tracker items solely because a draft, handoff or visual prototype exists.
- Claude owns `docs/`, `server/`, `unity/` and `.github/`; these documents are handoffs/validation material, not production patches.

## Next task to pick up

Implement the Field Muster opening briefing in the existing runtime, then run first-match comprehension and touch-layout validation. Keep the Android battlefield verification as the parallel release blocker.
