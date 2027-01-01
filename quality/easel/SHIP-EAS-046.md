# TICKET EAS-046: landscape HQ sits under the tray handle (P1, needs design)

At 844x390 the map is about a third of the screen width, and the Field Tray
handle covers the bottom of HQ. A drag starting there **opens the Units tray
instead of drawing**. Measured with x=420: starts at y=250 and 265 draw; y=275
and 285 open the tray (also x=360, y=275). The timer keeps running.

**Try:** in short landscape, put the tray controls in a side column so the map
gets the full height. Behind a switch first. No patch: this touches layout next
to pointer mapping.

**Accept:** HQ and all spots visible; a drag from anywhere on HQ draws; upright
phones unchanged.

**Seen in:** headless Chromium, local server, fallback fonts. Not on a phone.
932x430 looks alike; taps there not tested.
