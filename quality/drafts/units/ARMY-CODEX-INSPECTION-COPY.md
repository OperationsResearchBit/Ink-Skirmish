# Army Codex inspection copy — Claude integration handoff

**Status:** ready-to-review presentation draft. The copy and helper are in `quality/drafts/units/`; no runtime files or unit stats are changed.

## Why this is the next safe improvement

The live Army shelf already lets players tap a unit, inspect its portrait and name, and field it as attacker or defender. The inspection panel currently has no short explanation of the unit's visual identity. A tagline plus one sentence gives the player useful context without adding stats, new abilities, unlocks, or combat promises.

## Draft files

- `codex-copy-1.js` through `codex-copy-4.js`: 32 entries in `window.UNIT_COPY`, keyed by the existing display names.
- `inspect-copy.js`: creates a text-only, DOM-safe description block through `textContent`.

## Source-verified hook

The audited `docs/units/army-shelf.js` has this exact inspection sequence inside `inspect(u,i)`:

```js
const open=xp>=u.xp,name=document.createElement('b');
name.textContent=open?u.n:`${u.n} · unlocks at ${u.xp} XP`;
info.replaceChildren(name,document.createElement('br'),portrait(u,'atk',64,false),portrait(u,'atk',64,true));
```

Claude can add the description immediately after the name and before the portraits:

```js
const blurb=unitBlurb(u.n);
info.replaceChildren(name,blurb,document.createElement('br'),
  portrait(u,'atk',64,false),portrait(u,'atk',64,true));
```

Keep the unlock suffix in the heading; the description should not replace or obscure it. If the helper returns an empty div for an unknown name, it is safe to insert.

## Required loader order

The four `codex-copy-N.js` files must load before `inspect-copy.js`, and both must load before `army-shelf.js`. Add them to the existing classic-script list in `docs/game/files.js` only during Claude's runtime integration. Do not create a second loader or use ES modules.

## Content guardrails

- Descriptions are flavor text about the mark's visible shape, not combat abilities.
- Never imply that a unit's emblem changes attack strength, defense, speed, range, targeting, or unlock status.
- Preserve exact display-name keys from the existing unit registry. Add a neutral fallback for future names; do not guess a description for an unknown unit.
- Keep the text concise enough for the existing shelf at 390px.
- Use text nodes only; no HTML strings, external fonts, network requests, or images.
- The text should remain visible for locked units too, while the XP requirement remains explicit.

## Acceptance checks

1. Every current `UNITS` display name has exactly one copy entry; no duplicate or orphan keys.
2. An unknown future name produces no broken panel and no invented copy.
3. Inspecting each unit shows name, tagline, one-sentence description and the existing two portraits.
4. Locked units still show their unlock threshold and do not gain Field buttons.
5. Open units retain the existing Field as attacker/defender actions and persistence unchanged.
6. At 390px, the copy wraps without clipping, pushes the portraits naturally, and does not cover action buttons.
7. No changes to XP thresholds, unit data, battle effects, roster balance or storage.
8. Run syntax checks, full test suite and the 2,048-byte client-module guard on one SHA. Test a physical phone before claiming mobile acceptance.

## Ownership

ChatGPT maintains these drafts. Claude owns `docs/` and ports the approved helper/copy into the runtime. This is a presentation enhancement only.
