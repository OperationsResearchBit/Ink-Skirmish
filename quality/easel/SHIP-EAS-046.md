# TICKET EAS-046: landscape HQ sits under the tray handle (P1, ready)

At 844x390 the map is small and a drag from the bottom of HQ opens the Units
tray instead of drawing. The existing rail layout (`▭`, `?landscape=1`) fixes
it but is off by default.

**Patch:** `git apply quality/easel/fix-046-rail.patch`
- `?rail=auto` turns the rail on when the short side is 500px or less and the
  player has never pressed `▭`. Without it, the default is unchanged.
- Also fixes, **for current rail users too**, Muster landing off screen.
- Removes an overwritten `onclick` to stay under 2 KB.

**Checked (headless):** 844x390 drag from HQ draws, full match to results,
rotation from upright, Muster opens and closes (also 667x375), upright and
1280x800 unchanged, no page errors.

**Not checked:** phone, notches, 5v5. Result screen: the unlock card is cut at
the bottom edge.

**Rollback:** `git apply -R quality/easel/fix-046-rail.patch`
