# Manual playtest — real phone, portrait and landscape

Use the live game on a physical phone. Emulated viewports are useful for layout checks but do not count as touch/device validation. Record the exact game URL, date, commit/deployment if known, device model, OS, browser version, viewport/orientation, match type, and outcome. Keep emulation results in a separate record from physical-device results.

## Evidence boundary

Claude reported that commit `b85c5fb` completed one-human/nine-bot Quick Play to the result screen in emulated 390px portrait and landscape with no page errors. The player tapped Ready immediately without drawing orders. This is useful evidence that the load/planning/result path can complete in emulation; it does **not** establish physical touch behavior, drawn-order behavior, 5v5 reliability, live full-match reliability, player comprehension, or reward eligibility. Do not mark the manual phone checklist complete from that run.

## Planning and Muster (Quick Play)
1. Open Quick Play on a phone in portrait. Confirm the Muster card shows two teams with five seats each.
2. Confirm real player nicknames, banner art, tier/distinctions and playstyle are legible. Confirm bots are clearly marked BOT and have no invented player progression.
3. Close Muster, tap controls and draw on the uncovered board, then reopen Muster. Confirm the overlay does not trap touches outside the card.
4. Confirm Attack, Defend and Ready remain visible, distinct and tappable at 390px phone width.
5. Draw an attack and a defense. Confirm ink follows the finger without lag, the chosen order is acknowledged, and fog does not reveal hidden information.
6. Confirm objective names, rings, team/order counts and strokes remain distinguishable without overlapping.
7. Repeat steps 1–6 in landscape. Check safe-area insets, clipping and access to the full board.
8. Repeat with a bot-filled match and with a live 5v5 room using two physical devices.
9. Turn sound off. Confirm the player can still understand the planning state and why an attack is blocked or succeeds.
10. Finish a match; confirm result and Play again work. Separately test reward eligibility: the README states that at least one order must be drawn to earn rewards; verify the displayed result/reward behavior for a match with at least one order and do not infer reward eligibility from a Ready-only run.

## Tray and match loop
1. Open the tray, then draw: the tray closes and the line has no lag.
2. Radio, Ability and My dots each open in the tray; only one panel shows, and Attack, Ready and Defend stay tappable.
3. With the tray closed, trigger a new radio line; a red unread dot appears on the tab.
4. Link onto a teammate's arrow; the knot shows.
5. Play a 5v5 room with two devices.

Record device model, browser, orientation, width, match type and any failure. Do not mark a step PASS from desktop emulation alone.


## Test record template

Copy one record per device and match. Use **NOT TESTED** rather than guessing.

| Field | Record |
|---|---|
| Date and local time |  |
| Commit / deployed version |  |
| URL and environment (Pages / itch / local) |  |
| Device model and OS |  |
| Browser and version |  |
| Orientation and viewport |  |
| Match type (Quick Play / 5v5) |  |
| Opponent composition (human / bot counts) |  |
| Orders drawn (attack / defense) |  |
| Planning and lock-in behavior |  |
| Result screen reached | PASS / FAIL / NOT TESTED |
| Rewards and Play again | PASS / FAIL / NOT TESTED |
| Console/page errors | None / details / NOT OBSERVED |
| Touch, clipping, readability issues |  |
| Evidence link or screenshot reference |  |

A single completed bot match does not replace the two-client 5v5 test. A page with no visible error does not prove the browser console is clean unless the console was actually inspected.