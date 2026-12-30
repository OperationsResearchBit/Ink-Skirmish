# EAS-004 review: Battle Report contrast (Easel)

**Accepted.** Live `card-orders.js`, headless Chromium render with sample orders (not a real match or phone). `node server/test/run.js`: card-orders ok.

- Own orders are full-strength dark ink; opponent orders are lighter.
- Defence rings are dotted, attacks are solid arrows.

**Follow-ups, P3**
1. Nothing says which lines are yours. Add a short legend: "Dark: your team. Light: opponent."
2. An opponent ring on a spot you captured is hard to see over the red blot. Draw rings after the blot with a thin light edge.

`CARD-ORDERS-CONTRAST-FIX.md` and `fix-card-colour.patch` are superseded.
