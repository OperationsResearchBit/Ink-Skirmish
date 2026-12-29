# Mission 5 — Sustainable Monetization

## Purpose

Turn Ink Skirmish into a commercially sustainable game. The owner may sell access, services, cosmetic content, supporter products, and virtual currency, subject to the game's applicable licenses, platform rules, consumer-protection requirements, and payment-provider terms. Monetization is a product mission, not a reason to compromise the game.

This mission follows the 1.0 launch gates. Discovery, pricing research, art direction, and non-runtime prototypes may proceed before 1.0; payment and economy runtime changes must not destabilize release work.

## Product principles

- Sell expression, identity, convenience, and support — never a competitive win rate.
- Keep core competitive play fair: no paid damage, health, speed, deployment budget, hidden information, or exclusive combat abilities.
- Clearly disclose what is purchased, whether it is consumable or permanent, and any refund/expiry restrictions.
- Preserve earned progression. Paid cosmetics may complement, not erase, the earned coin/XP path.
- Do not add ads inside planning, active battles, or results. Rewarded ads are a later optional experiment, not a launch dependency.
- Keep the shop optional and out of the critical path to Quick Play.

## Delivery order

1. **Cosmetic product catalogue** — define premium banner collections, heraldry, emblems, ink trails, victory presentation, commander portraits, and seasonal insignia. Audit current shop ownership and unlock flows before adding products.
2. **Supporter purchases** — test a simple one-time support purchase or tiered supporter bundle with clearly described non-competitive benefits. Avoid promising recurring rewards until fulfilment and cancellation are supported.
3. **Storefront and fulfilment** — choose platform/payment provider; implement server-verified purchase receipts or signed webhooks, idempotency, entitlement grants, retries, refunds, chargebacks, and reconciliation.
4. **Optional coin packs** — only after the wallet and payment path are secure. Publish clear pack contents and prices; prevent duplicate grants and negative-balance exploits. Never sell combat power.
5. **Launch and measure** — test purchase, restore/recovery, refund, failure, and support flows on real devices; measure conversion, refund rate, repeat purchase, and player sentiment without pay-to-win incentives.
6. **Later experiments** — consider rewarded ads outside the match loop, community sponsorship, creator bundles, and additional platforms only when player experience and economics justify them.

## Existing foundation — audit completed

The source audit is recorded in `MONETIZATION-AUDIT.md`. The game already has an earned-currency shop covering banner colors, patterns, emblems, line skins, and Army cast/painter faces. Match and achievement rewards fund it; `shopop.js` validates coin/XP purchases server-side; wallets persist through Supabase when configured.

There is no real-money checkout, payment provider dependency, webhook/receipt verification, dedicated purchase ledger, paid-entitlement record, refund state, or payment restore flow in the current source reviewed. The existing recovery code is a bearer credential, so paid-wallet recovery needs an explicit identity/transfer decision.

Do not replace the earned shop or add a second coin system. Keep premium entitlements separate from earned currency and award them only after verified payment fulfilment.

## Release gates

- Product catalogue and price/entitlement matrix approved by the owner.
- No paid item changes combat resolution, matchmaking fairness, or competitive information.
- Payment provider verifies every grant server-side; client claims alone never mint currency or entitlements.
- Webhook/receipt processing is idempotent and auditable; refunds and chargebacks have defined handling.
- Purchase recovery and restore work after reinstall, device change, and interrupted payment.
- Store terms, privacy disclosures, age/platform restrictions, tax handling, and applicable license obligations reviewed before public sale.
- Physical-device end-to-end purchase tests pass in the target storefronts.
- Core Quick Play remains usable without purchasing anything.

## Ownership and boundaries

Claude owns runtime implementation in `docs/`, `server/`, `unity/`, and `.github/`. ChatGPT may prepare research, design documents, and isolated prototypes under `quality/drafts/`. Do not modify runtime payment, wallet, or shop code until the owner explicitly moves this mission into implementation and the 1.0 release boundary permits it.

The AGPL-3.0 license does not by itself prohibit commercial activity. Preserve required license/source obligations for covered modified versions and obtain specialist advice for payment, consumer, tax, platform, and any third-party asset/licensing questions. This document is a product plan, not legal advice.

## Next implementation brief

Claude should now produce a technical design for the single cosmetic collection (see `MONETIZATION-AUDIT.md`): choose a provider and checkout flow, define raw-body webhook signature verification, design purchase and entitlement tables with unique provider-event IDs, specify atomic grant/refund handling, map entitlements to wallet recovery, and provide local test fixtures for duplicate events, failed delivery, refund, chargeback, device restore, and interrupted checkout.

This is a design/review task. Do not wire a live provider, collect money, or alter runtime wallet/shop code until the owner approves the provider and the release boundary permits implementation.
