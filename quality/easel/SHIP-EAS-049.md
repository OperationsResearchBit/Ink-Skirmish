# TICKET EAS-049: synergy card Close is a tiny unstyled button (P2) (ready)

The after-match synergy card has a browser-default Close button. It now
matches the card and is 44px tall, at least 120px wide (`dots.js`).

**Patch:** `git apply quality/easel/fix-049-close.patch`

**Checked (headless Chromium, local server):** applied with 048/049 on
`80f2f9b`: server tests and Easel guard pass. Screens at 320x568 and 390x844,
fallback fonts. Screens were taken on the base before `80f2f9b`; the patched
file did not change.

**Not tested:** phone, landscape, 5v5, live server.

**Rollback:** `git apply -R quality/easel/fix-049-close.patch`
