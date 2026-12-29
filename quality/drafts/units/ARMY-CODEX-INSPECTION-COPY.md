# Army Codex inspection copy — Claude integration handoff

**Status:** presentation draft, not runtime-integrated. The helper and copy files live in `quality/drafts/units/`.

## Source correction

The portrait sheet has 32 illustrated names in `docs/units/figure-sheet.js`, but that is not the complete current Army registry. `docs/units/runner-data.js` defines 37 signature names in `SIG`; `docs/units/catalog.js` builds the active `UNITS` list from the DOTS registry. The descriptions must cover all 37 current unit names, not just the 32 portrait-sheet names.

The added `codex-copy-5.js` covers the five names missing from the first four copy files: Mine, Yin-Yang, Light, Blessing and Doom.

## Draft files

- `codex-copy-1.js` through `codex-copy-5.js`: 37 tagline/description pairs keyed to the current `SIG` names.
- `inspect-copy.js`: creates a text-only description block through `textContent`.
- `codex-copy.test.js`: Node regression check; loads the live `runner-data.js` registry and requires exact key parity with the copy entries.

Run from the repository root:

```sh
node quality/drafts/units/codex-copy.test.js
```

## Source-verified hook

The inspected `docs/units/army-shelf.js` builds the selected unit panel in `inspect(u,i)`:

```js
const open=xp>=u.xp,name=document.createElement('b');
name.textContent=open?u.n:`${u.n} · unlocks at ${u.xp} XP`;
info.replaceChildren(name,document.createElement('br'),portrait(u,'atk',64,false),portrait(u,'atk',64,true));
```

Append `unitBlurb(u.n)` after the name and before the portraits. Preserve the unlock suffix and existing field controls.

## Loader order

Add `codex-copy-1.js` through `codex-copy-5.js` before `inspect-copy.js`, and both before `army-shelf.js`, using the existing classic-script list in `docs/game/files.js`. Do not create a second loader or use ES modules.

## Guardrails

- Flavor text describes the visible emblem only. It never implies a combat ability, stat, rank or unlock.
- Preserve all existing unit names and XP thresholds.
- Locked units may show descriptions but must retain their unlock threshold and disabled field actions.
- Unknown future names must return an empty neutral block, not invented text.
- Keep text short and readable at 390px. Use text nodes only.
- Do not change unit data, synergies, combat, storage or balance.

## Acceptance

1. `node quality/drafts/units/codex-copy.test.js` passes all 37 names.
2. Every current unit shows a tagline and description.
3. Unknown names fail safely.
4. Locked and unlocked states, attacker/defender selection and persistence are unchanged.
5. Run syntax checks, full suite and 2,048-byte client-module guard on one SHA.
6. Test a physical phone before claiming mobile acceptance.

Claude owns runtime integration. These are drafts only.
