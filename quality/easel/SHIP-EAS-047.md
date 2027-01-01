# EAS-047: Scout hint outside the folded Muster card (done by Easel)

Owner approved (Jan 1): ship it. Easel applied this to `docs/` directly
(`muster-brief.js`, `muster-style-b.js`). Nothing for Ship to apply.

The scout line shows while the card is folded. On short phones it moves to
the bottom once the order bar takes the top.

**Checked (headless, local server):** Quick Play to results at 390x844,
360x640 and 320x568; planning at 844x390. No page errors. Tests and guards
pass. At 320x568 the moved hint covers the "HQ" label.

Rechecked with the default rail at 844x390 and 667x375: fits.

**Not tested:** phone, 5v5, live server.

**Rollback:** revert the commit.
