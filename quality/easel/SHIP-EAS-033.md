# EAS-033: dot reports respect Sneak (P2, ready)

In `server/lib/near.js`, do not report a Sneak attack. Follow the forest rule `war.js` uses (silent unless forest affinity). Add tests to `near.test.js`. Check `request.js` then gets no report either. No other rule changes.
