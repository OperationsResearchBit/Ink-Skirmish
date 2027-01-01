# Ship Claude, Jan 1

- War Council no longer shows in Options > Army during a match; its buttons and
  headings are 44px (were 22px and 15px).
- New `server/test/compat.test.js`: first-release wallets load, cosmetics never
  change a result, the roster sends only six fields.

Tested: server tests, Easel guard, client module size. Headless Chromium 390x844
with a seeded local wallet: picked a synergy (saved on the server), fielded a
dot, no council during a match, no page errors. Not tested: real phone, live server.
Rollback: revert the matching commit.
