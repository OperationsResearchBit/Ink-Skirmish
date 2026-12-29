# Documentary HUD sandbox

**Status:** review-only presentation prototype. Not loaded by the game.

Open `demo.html` locally at a phone-width viewport. Drag on the map to test drawing-state ghosting. Use the three test buttons to change a faction count, round, or radio subtitle.

The adapter accepts an explicit snapshot through `update()`; it does not read or guess live game state. Counts and captions in the demo are illustrative.

## Review
- Map remains the visual focus at 390px portrait and landscape.
- Scoreboard fades to 28% and action pills to 35% only during the active pointer stroke.
- Action pills retain at least 44px tap height.
- Counter changes pulse gold; reduced-motion preference disables animation.
- Pointer-up, pointer-cancel, and lost pointer capture restore the HUD.

Run `node --check doc-hud.js`. Claude should integrate the approved treatment into the existing HUD rather than loading a second HUD instance.
