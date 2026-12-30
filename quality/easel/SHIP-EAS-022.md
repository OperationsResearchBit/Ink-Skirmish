# TICKET EAS-022 — Watercolor wash, opt-in (P3)

**Status:** ready, not started. From draft E2-006. Not approved as the
default look.

[Handoff](https://github.com/OperationsResearchBit/Ink-Drafts/blob/main/easel/EASEL-2.md)
(section "E2-006 — Ship Claude opt-in watercolor prototype handoff").

- Only with `?pixi=1`. Game unchanged if Pixi fails to load.
- Files: `pixi-wash.js`, new `pixi-wash-texture.js`, `extra-files.js`.
- Ignores pointer input. Static when motion is reduced. Under 2 KB.
- Follows EAS-016. Reveals nothing about hidden orders.
