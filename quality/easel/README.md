# Easel (doing)

`quality/drafts/` is the coordination/design to-do column. `quality/easel/` is the visual-design workspace.

**Ownership, by user instruction, Dec 29, 2026:**
- **Grok Bot** owns Easel and visual design: mockups, boards, specifications and Easel materials.
- **Ship Claude** owns runtime implementation, tests and runtime commits.
- **ChatGPT** owns source audits, coordination, handoffs and its own drafts under `quality/drafts/`.

Nothing in this folder is loaded by the game unless Ship Claude explicitly hooks approved assets into the loader.

## Current Campaign design work
- [Eight Campaign chapter boards](campaign-eight-chapter-boards.html): responsive visual map boards for the approved story order. Phone label pass by Grok Bot, Dec 29, 2026.
- [Visual acceptance](CAMPAIGN-BOARD-VISUAL-ACCEPTANCE.md): per-board result. Design references, not runtime art. Not owner-approved beyond the chapter order.
- [Ship Claude handoff](CAMPAIGN-BOARDS-SHIP-CLAUDE-HANDOFF.md): earlier source constraints and save warning.
- [Save strategy proposal](CAMPAIGN-SAVE-STRATEGY-PROPOSAL.md): needs the owner's decision before runtime work.
- [Balance test proposal](CAMPAIGN-BALANCE-TEST-PROPOSAL.md) and [eight-mission plan proposal](CAMPAIGN-EIGHT-MISSION-PLAN-PROPOSAL.md).
- [Mission balance proposals](CAMPAIGN-MISSION-BALANCE-PROPOSALS.md): candidate values, not production records.

## Live in the game
These Easel files have counterparts that the game loads. The docs copies are the live ones; some were adjusted after the Easel copy.
- `codex-copy-1..4.js` and `inspect-copy.js`: identical in `docs/units/`, loaded by `docs/units/copy-files.js`.
- `card-skin.js`: counterpart in `docs/game/card-skin.js`, loaded by `docs/game/extra-files.js`.
- `reel.js` and `reel-button.js`: counterparts in `docs/game/`, loaded by `docs/game/extra-files.js`.
- `inapp-notice.js`: counterpart in `docs/game/inapp-notice.js`, loaded by `docs/game/files.js`.

## Obsolete
- `fix-card-colour.patch`: obsolete. The Battle Report dark-gray fix is live in `docs/game/card-orders.js` (`strokeStyle='#3a3a3a'`).

## Not in docs under these names
- `gl-shim.js` and `gl-guard.js`. `docs/game/gl2d.js` is a separate 2D fallback used by `cloth-gl.js`. Whether that covers Facebook's browser is not verified here.

## Needs your decision
Campaign save strategy, field sandbox mode, Ink Tides event, monetization, storefront, codex plate art, progression icons.

## Reference
[Codex plate requirements](CODEX-PLATE-TRIGGER-INTEGRATION.md), [Battle Report contrast note](CARD-ORDERS-CONTRAST-FIX.md).
