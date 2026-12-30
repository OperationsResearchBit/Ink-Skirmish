# EAS-002 visual review (Easel, Dec 29, 2026)

Headless Chromium at 320x568, all 8 chapters opened with no page errors. Not a phone test.

**Accepted:** no label collisions (Riverside Track and South Ford fit), active Attack/Defend button is clearly dark, Ready reads as disabled, each chapter looks distinct.

**Follow-ups for Ship Claude**
1. P2: labels sit above some rings, below or beside others. Use one side (below), with exceptions only to avoid collisions.
2. P2: labels and "atk 0 def 0" are very small. Aim for 12px or more; test collisions again.
3. Closed: tap circle measures about 43px at 320 wide, 53px at 390.
4. P3: the scout and help text is one dense block. Put the help sentence on its own line.

## Second pass: chapter 8, orders placed and resolved
320x568 and 390x844: orders, buttons and result fit; no page errors.

**P1, landscape 844x390:** the chapter opens scrolled to the bottom. Title, briefing, scout report and the top of the map are hidden.
Fix (tried on a scratch copy, no scrolling needed): `git apply quality/easel/fix-campaign-landscape.patch`

**Not reviewed:** chapters 1-7 results, landscape with that fix on other chapters, a physical phone.
