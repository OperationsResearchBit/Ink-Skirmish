# Army Shelf — live integration validation

**Reviewed against main:** `da97bad7d38ca2c40156ca495357b09402fa0269`  
**Status:** runtime copy integration is present; the new focused regression test is not yet run.

## What Claude has integrated

- `docs/game/boot.js` loads `units/copy-files.js` after the normal game file list.
- `docs/units/copy-files.js` loads the four copy tables and `inspect-copy.js`.
- `docs/units/army-shelf.js` inserts `unitBlurb(u.n)` into the selected-unit inspection panel.
- `docs/units/inspect-copy.js` creates the tagline and description with `textContent`.
- Claude's runtime integration commit: [3a91647](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/3a91647f4c02b623e9bf76325ab7cd8391aa2891).

## Important registry distinction

The active Army catalogue is built from `DOTS` in `docs/units/cd.js` and `docs/units/cm.js`; `docs/units/catalog.js` replaces the active `UNITS` list from that array. The current active catalogue contains **32** names.

`docs/units/runner-data.js` also contains a 37-entry `SIG` registry used by a separate/older signature system. That 37-entry registry is not the active dot catalogue used by `army-shelf.js`. Do not use the old 37-`SIG` draft parity test as proof that the live Army copy is complete. This validation checks the exact 32 active `DOTS` names against the four copy files actually loaded by the runtime.

## Focused regression test

Run from the repository root:

```sh
node --test quality/drafts/units/army-shelf-live.test.js
```

It checks:
- Boot-to-copy-loader linkage.
- Presence of all four live copy tables and the inspection helper.
- Exact copy-key parity with the active `DOTS` catalogue.
- Non-empty tagline and description pairs.
- Text-node rendering and safe fallback for unknown future names.

## Manual checks Claude should record

1. Open Army, inspect every currently active dot, and confirm a tagline plus description appears.
2. Test a locked dot: retain the unlock threshold, grayscale/locked presentation and disabled field actions.
3. Test an unlocked dot: attacker/defender selection and persistence behave exactly as before.
4. Switch between units rapidly; no stale description should remain.
5. Confirm unknown copy keys yield no invented description.
6. At 390px portrait and landscape, copy wraps without pushing the field controls off-screen.
7. Confirm descriptions remain flavor text only—no implied combat stats, abilities, unlocks or strategy effects.

## Scope

No unit stats, XP thresholds, synergy rules, server payloads, battle logic or persistence semantics may change in this task. This file and the accompanying test are new validation assets; no existing files were edited.
