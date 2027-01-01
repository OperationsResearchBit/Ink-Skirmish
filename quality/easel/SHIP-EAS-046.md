# TICKET EAS-046: landscape map is small and HQ is covered (P2, needs design)

Quick Play planning at 844x390 and 932x430: the map is about a third of the
screen width, spot labels are tiny, and the Field Tray hides the bottom of the
map, including most of HQ. Both sides of the map are empty.

**Try:** in short landscape, put the tray controls in a side column so the map
gets the full height. Behind a switch first. No patch: this touches layout next
to pointer mapping.

**Accept:** HQ and all three spots visible; map taller than now; a drag from HQ
lands where the finger is; upright phones unchanged.

**Seen in:** headless Chromium, local server, fallback fonts. Drawing both
orders at 844x390 worked earlier, so it is not blocked. Not checked on a phone.
