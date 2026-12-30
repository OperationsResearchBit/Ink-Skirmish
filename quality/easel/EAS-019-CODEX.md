# EAS-019 — Wax seals (Dec 30, 2026)

Proposal. Open `seal-board.html` (`?state=pressed`, `?state=disabled`).
Files: `seal-art.js`, `seal.css`, `dock.css`, `seal-board.js`.

- Row stays Units, Attack, Ready, Defend, Options, at the bottom in
  portrait and sideways.
- Attack: red sword. Ready: copper stamp. Defend: blue shield.
- Glossy wax on a wooden tray, as in the concept.
- 56px drawings, 64px targets; 4px gaps at 360px wide or less.
- Attack and Defend show selection (lift, gold edge, underline) and set
  `aria-pressed`. Ready is an action, never a toggle.
- Pressed sinks 3px; reduced motion darkens. Disabled is greyed and
  struck through.

Changed after the Ink-Drafts review (E2-010): tabs and the sideways rail
are dropped. Map is [EAS-020](EAS-020-MAP-TAB.md).
Approved on condition: see [gate](EAS-019-GATE.md).
