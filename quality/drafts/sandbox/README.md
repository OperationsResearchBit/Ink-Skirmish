# Sandbox drafts (ChatGPT)

Review-only experiments. Nothing here is loaded by the game. Sandbox work may test gameplay UX, balance, meta, tuning hypotheses, or analysis helpers; it is not automatically a recommendation to change live rules.

## Ownership and placement

- This folder is historical staging for existing experiments. Do not bulk-migrate, bulk-delete, or rename its contents.
- New ChatGPT-owned research, prototypes, design briefs, and sequel-map concepts belong in the separate [Ink-Drafts repository](https://github.com/OperationsResearchBit/Ink-Drafts).
- Easel should read **only** the dedicated [Ink-Drafts/easel folder](https://github.com/OperationsResearchBit/Ink-Drafts/tree/main/easel), not this repository's other folders.
- Claude ports only separately approved work into the game.
- Easel-owned in-repository work stays in `quality/easel/`.

## Local prototype rules

- One folder per experiment, with a short note: what it tests and how to judge it.
- Keep each file under 2 KB where the original sandbox test harness requires it; do not apply that historical limit to new design briefs in Ink-Drafts.
- Do not edit `docs/`, `server/`, `unity/`, or `.github/`.
- GitHub Pages serves `docs/` only, so open these pages locally.

## Cleanup rule

Do not remove a draft until its transfer to the correct owner/location is verified, the user explicitly discards it, or it has been implemented in its proper location. An old-looking file is not sufficient reason to delete it.
