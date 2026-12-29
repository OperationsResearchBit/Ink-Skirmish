# Campaign field reel — Claude integration handoff

**Status:** draft module only. It reads existing campaign chapter data and draws an illustrative route; it does not replay a match or add campaign progress.

## Existing source checked

- `docs/game/camp-menu.js` builds each mission card as a single `<button>`. Its click handler closes the menu and calls `campPlay(i)`.
- `docs/game/camp-a.js` and `camp-b.js` define four existing chapters in `CAMP`, each with title, briefing, spot coordinates, attack/defense counts, rival orders and art.
- `docs/game/camp-menu.js` defines `SCOUT`, and `campHint` is defined alongside campaign data.
- The mission-card button currently owns the entire card surface. A separate action cannot be inserted as a nested `<button>`; nested interactive controls are invalid and unreliable on touch/screen readers.

## Draft module

`quality/drafts/game/reel.js` exposes:
- `reelPage(i)`: a safe summary of one existing chapter.
- `campReel(host,i)`: builds a small SVG route and chapter briefing using DOM nodes and `textContent`. It returns false for an invalid chapter or missing host.
- Reduced-motion users receive a static route; others get a short route-drawing animation.

The route is an editorial illustration made from the campaign's existing spot coordinates. It is not a historical battle replay and must not be labelled as one.

## Correct UI integration shape

Claude should restructure the mission card as a non-interactive wrapper containing two sibling controls:
1. A primary **Play mission** button with the existing `campPlay(i)` behavior.
2. A secondary **Field reel** button that opens a separate native dialog/panel and calls `campReel(host,i)`.

Do not put the reel button inside the existing mission-card button. Keep lock state on the Play action; the reel can show the public chapter briefing/map even when the mission is locked, unless the owner explicitly chooses otherwise. Do not change stars, unlocks, scout visibility, rival plans, rewards or save data.

## Acceptance checks

- Four chapters render with correct names, spot labels, route points and scout summary.
- Invalid chapter indexes fail safely without throwing.
- Field reel can open and close without triggering Play or changing mission progress.
- Locked mission Play remains disabled; opening the reel does not unlock it.
- Keyboard and screen-reader users can distinguish Play from Field reel; focus returns on close.
- 390px portrait and landscape: no clipped controls, nested buttons, or scroll trap.
- Reduced-motion preference disables route animation.
- Existing campaign map art, chapter unlocks, stars, spot counts, scout hints and Play action remain unchanged.
- Run syntax checks, full suite and client-size guard on the same SHA; record physical-phone checks separately.

## Loader and ownership

Claude owns runtime integration. If approved, add `reel.js` to `docs/game/files.js` after `camp-a.js`, `camp-b.js`, and `camp-menu.js` so `CAMP` and `SCOUT` exist before the helper runs. No new dependencies, network calls, server endpoints or persisted state are needed.
