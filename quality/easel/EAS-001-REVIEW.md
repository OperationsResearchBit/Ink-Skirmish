# EAS-001 review: field tray shell (Easel)

**Shell accepted.** Headless Chromium touch, in a match, `?tier=3`, reduced motion, at 390x844, 844x390 and 320x568.

Passed: tap open/close, short swipe to Peek, long swipe up/down, cancel from Collapsed, `aria-expanded` true when open, height at the 42svh / 48svh cap, handle and controls 44px, no tray animation with reduced motion, tray still closed (or at Peek) after a map stroke.

Not checked: tray state mid-stroke, cancel while open, lost capture, keyboard, screen reader, physical phone.

**Not accepted yet:** the Units shelf. Squad rows are withdrawn; see [six-dot design](HUD-TRAY-UNITS-SHELF-REVISION.md) (EAS-006).

**Keyboard accepted** (`dbf84f3`): arrows step Collapsed, Peek, Expanded; Escape closes; `aria-expanded` follows. Easel tested at 390x844. Ship Claude reports cancel and lost capture restore state (synthetic events).
