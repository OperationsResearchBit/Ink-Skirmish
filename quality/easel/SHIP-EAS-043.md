# TICKET EAS-043: Result progress is clipped (P2, ready)

On upright phones at the default zoom, the "Next unit" block under the result
starts off screen: the unit figure is hidden and the text is cut.

**Patch:** `git apply quality/easel/fix-043-progress.patch`
(`docs/units/next.js` only). It shifts the block into view. On shifted screens
the bar is shorter, "away" is dropped and the Army line sits below the block.
Where nothing is cropped, positions stay the same.

**Checked (headless Chromium, local server, fallback fonts):** full Quick Play
results at 360x640, 390x844 and 320x568; 844x390 on the first draft of the
patch. No page errors. `node --check` passes.

**Not checked:** phone, 5v5, unit unlock card, long unit names (may touch the
map flag), zoom slider changed after the result is drawn.

**Rollback:** `git apply -R quality/easel/fix-043-progress.patch`
