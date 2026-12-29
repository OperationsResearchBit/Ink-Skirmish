# Campaign Field Reel — revised Easel handoff

## What the Easel files get right

The live `camp-menu.js` creates a Play mission button for each chapter. The Field Reel must be a separate sibling action; it cannot be nested inside that button. The chapter data is already available in `CAMP`, and scout labels are in `SCOUT`.

## Revised draft package

- `reel.js`: validates chapter index and coordinate data, builds a labelled SVG route, uses text nodes, and respects reduced motion. The line connects the chapter's objective coordinates in their listed order. It is an illustrative chapter overview, not a recorded route or replay.
- `reel-button.js`: creates a 44px sibling button and native dialog with an accessible title, close button, Escape handling through native dialog behavior, and focus return.

## Exact integration shape

The current `campMenu()` loop is:

```js
CAMP.forEach((s,i)=>d.append(campCard(s,i,sv,d)));
```

A correct first integration can append a wrapper with two sibling controls per chapter:

```js
CAMP.forEach((s,i)=>{
  const row=document.createElement('section');
  row.append(campCard(s,i,sv,d),reelButton(i));
  d.append(row);
});
```

The Play button retains its existing disabled/locked state and `campPlay(i)` handler. The reel button is available independently and does not change stars, unlocks, scout state, rewards, or save data. Claude should confirm whether a locked chapter's briefing/map is intended to be public before release; default behavior in this draft is to show the static chapter briefing.

## Integration constraints

1. Add `reel.js` and `reel-button.js` to the existing classic-script loader after `camp-a.js`, `camp-b.js`, and `camp-menu.js`.
2. Confirm the loader evaluates the helper declarations before a player opens Campaign.
3. Do not duplicate `SCOUT`, `CAMP`, or campaign state.
4. The route is illustrative objective-to-objective connective linework, not an actual player order, battle replay, or tactical path.
5. No innerHTML in the new helpers; no dependencies, fetch, storage, server endpoint, or new persisted state.
6. Verify native dialog support and fallback behavior in the actual browser support matrix.
7. Keep each new client module below 2,048 bytes if that gate applies to these files.

## Acceptance checks

- All four chapters open the correct title, briefing, objective names and scout label.
- Invalid indexes and malformed point arrays fail safely without throwing.
- Clicking Field reel never launches Play or changes mission progress.
- Locked Play stays disabled; existing unlock and star behavior is unchanged.
- Dialog closes by Close and Escape; focus returns to the invoking Field reel button.
- Buttons are siblings, not nested interactive controls.
- 390px portrait and landscape: no clipped controls or trapped scrolling.
- Reduced-motion preference disables the route animation.
- Existing campaign menu and full suite pass on the same SHA; record physical-phone evidence separately.

## Current status

Draft only. The Easel folder is the integration review queue; runtime remains Claude-owned. This package supersedes the earlier less defensive `drafts/game/reel.js` for future integration review.
