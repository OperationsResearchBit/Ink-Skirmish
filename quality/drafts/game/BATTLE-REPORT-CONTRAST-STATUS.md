# Battle Report contrast - implementation status
Checked against main on 2026-12-29.

## Runtime status
The dark-gray correction is already implemented. Do not reapply the old patch as a new runtime change.

- Commit e7208cd ("Draw Battle Report order lines in dark gray") added the per-order g.strokeStyle='#3a3a3a' assignment. Its parent 3bd51d9 did not contain that assignment.
- Current docs/game/card-orders.js still sets the marker stroke before drawing each order, keeps own/opponent alpha at 1/.45, preserves the dashed defense ring [4,22], and resets globalAlpha to 1.
- Current code also has later equipped-skin drawing and own-order layering (f3966e3, 43d0e60).

## Patch status
quality/easel/fix-card-colour.patch targets the older unsorted battle.orders.forEach/cardLine implementation. Do not apply it verbatim: current code uses sorted orders and cardPath for the main path/ring.

## Verification gap
No push workflow runs were returned for e7208cd or the two later Battle Report commits. Code search found no dedicated cardOrders regression assertion. I did not verify a rendered screenshot or live visual behavior.

## Ship Claude next check
Treat the code correction as present, not newly implemented. Verify a report with attack and defense orders from both viewer perspectives; check arrowheads, defense dashes, spot labels, ownership marks and result text. Add a focused regression assertion against the current cardOrders/cardPath path if absent, then run the report checks, full server suite and 2,048-byte client-module guard on one SHA. Keep this separate from replay explanation and cosmetic-skin changes.
