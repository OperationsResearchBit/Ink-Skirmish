# Units shelf revision (design, EAS-001)

Replaces the squad-row items in `HUD-TRAY-INTERACTION-ACCEPTANCE.md`. The game has no squads, strength or condition, so do not design or invent them.

## Locked (seen live, new player, 390x844)
- Title: **Units**. Line: "Choosing units opens after 3 more finished matches."
- Add three marks plus words: "0 of 3 matches". Never marks alone.
- "Open vault (32)" stays secondary. No disabled action buttons.

## Unlocked (needs a runtime check of what the tray shows)
- Top row: your attacker and defender, labelled **ATTACKER** and **DEFENDER** in words, with a gold edge.
- Tapping a unit shows its name, tagline and description from the Codex copy.
- No stats, strength or condition. In a match the shelf is view only.

## Keep
Gold Units anchor, quiet Radio / My dots / Ability, 44px targets, internal scroll, allegiance colors.

## Done when
Text fits 320x568 and 844x390, the state reads without color, and order buttons stay uncovered.

## Open
Ship Claude: confirm the unlocked tray contents and whether match-time selection exists.
