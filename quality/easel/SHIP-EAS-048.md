# TICKET EAS-048: award toast covers the result line (P2) (ready)

After a first match the "First Splat" toast sits over "Victory/Stalemate".
On the result screen it now starts at 96px; elsewhere unchanged (`ui.js`).

**Patch:** `git apply quality/easel/fix-048-toast.patch`

**Checked (headless Chromium, local server):** applied with 048/049 on
`80f2f9b`: server tests and Easel guard pass. Screens at 320x568 and 390x844,
fallback fonts. Screens were taken on the base before `80f2f9b`; the patched
file did not change.

**Not tested:** phone, landscape, 5v5, live server.

**Rollback:** `git apply -R quality/easel/fix-048-toast.patch`
