# Units shelf revision (design, EAS-001)

Replaces the squad-row items in `HUD-TRAY-INTERACTION-ACCEPTANCE.md`. The game has no squad strength or condition; do not invent them.

## Seen (headless Chromium, `?tier=3`, in a match)
Order: vault button, "six-dot formation" (six empty slots, "display only"), then units with "Add to six", Attack and Guard.
- 320x568: no unit is visible without scrolling; empty slots fill the shelf.
- 844x390: only the header and the top of the slots show.

## Proposed (P2)
1. First row: current **ATTACKER** and **DEFENDER**, in words, gold edge.
2. Then the units with their Attack / Guard buttons.
3. In a match, move the six-dot formation out of the tray; it changes nothing in battle ("display only").
4. Landscape: show the attacker / defender row without scrolling.

## Locked (new player)
Keep the unlock line, add "0 of 3 matches". No disabled buttons.

## Keep
Gold Units anchor, quiet other sections, 44px targets, allegiance colors, order buttons uncovered.

## Owner decision
Should Attack / Guard change your fighters during a match, or be view only? Design follows that answer.
