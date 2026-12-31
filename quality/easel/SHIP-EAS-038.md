# TICKET EAS-038 — Interrupted stroke keeps a half line (P3)

**Status:** owner decides. Found by reading `ink.js` (draft FP-04).

If the phone cancels a touch mid-drag, the partial line (20 units or
longer) is sent as the order, the same as lifting the finger.

Easel suggests: on `pointercancel`, bring back the earlier order (or
none) and tell the server. Test on a phone, including switching tabs.
