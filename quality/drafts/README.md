# Draft staging area

This folder contains historical and active draft material for Ink Skirmish. It is not loaded by the game and is not a runtime implementation queue.

## Where new work goes

- New ChatGPT-owned research, design briefs, and prototypes belong in **Ink-Drafts**: https://github.com/OperationsResearchBit/Ink-Drafts
- Easel's isolated visual-review feed is **only** the `easel/` subtree in Ink-Drafts: https://github.com/OperationsResearchBit/Ink-Drafts/tree/main/easel
- Claude runtime work remains in `docs/`, `server/`, `unity/`, and `.github/`.
- Easel-owned in-repository work remains in `quality/easel/`.

## Handling the files already here

Do not bulk-migrate, bulk-delete, or rename this historical folder. Keep each existing draft in place until its destination and status are explicitly verified. A draft may be removed from staging only after it has been transferred to its approved owner/location, explicitly discarded by the user, or implemented in its proper location.

For any cleanup, inspect references and ownership first. Do not delete files merely because they look old, duplicated, or superseded.

## Subfolders

- `game/` — written game-design and review drafts.
- `sandbox/` — isolated local prototypes and previews.
- `units/` — Army Codex and unit-copy experiments.

See each subfolder README for its local rules. These folders are not the Easel reading boundary; Easel should use only the dedicated `Ink-Drafts/easel/` subtree.
