# TICKET EAS-042: Muster card hides both targets (P1, ready)

On a first Quick Play at 320x568, 360x640, 375x667 and 360x740, Field Muster
covers Ridge and Village while the header says to drag onto the Village.

**Patch:** `git apply quality/easel/fix-042-muster.patch`
With `?muster=low`, screens under 800px tall start with the card folded (the
Muster button opens it). Without the switch nothing changes. 412x915 keeps it
open. If the owner likes it, drop the switch.

**Checked (headless Chromium, local server, fallback fonts):** the four sizes
before and after, 412x915, one full match at 360x640 to results, button
reopens the card, no page errors. Not a phone, not 5v5.

**Rollback:** `git apply -R quality/easel/fix-042-muster.patch`

Seen, not ticketed: on the 360x640 result screen, progress text is cut at the
left edge.
