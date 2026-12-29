# Monetization audit — existing economy and smallest paid MVP

Audit date: 2026-12-29. Scope: current `main` source for the server shop, wallet, purchase operation, recovery flow, Supabase storage, banner UI, and Army painter unlock UI. This is a read-only audit; no runtime shop, wallet, payment, or database code was changed.

## Executive finding

Ink Skirmish already has a functional **earned-currency cosmetic economy**. Players earn coins and XP by playing; the server checks purchases and saves ownership. It does **not** currently have a real-money checkout or paid entitlement system. The current shop is a strong foundation for a first commercial product, but paid purchases should be kept distinct from coins and XP.

## Existing economy

### Earned currency

| Action | Coins | XP |
|---|---:|---:|
| Win | 50 | 40 |
| Draw | 25 | 20 |
| Loss | 10 | 10 |
| First win of the day | +25 bonus coins | — |

A player must submit at least one order to receive match rewards. Six one-time achievements also grant coins: First Splat +20, Top Brush +30, Fresh Paint +15, Studio Regular +40, Gallery Wall +60, Old Master +50. Achievement awards are stored in the wallet, so they are not repeatedly claimable.

### Current catalogue

Prices are **earned coins plus minimum XP**, not dollars.

| Category | Items | Current price schedule (coins / XP) | How it is surfaced |
|---|---:|---|---|
| Banner colors | 6 | Free; 80/0; 80/20; 150/60; 200/100; 250/150 | Options → Banner |
| Banner patterns | 5 | Free; Free; 60/0; 100/40; 150/100 | Options → Banner |
| Emblems | 5 | Free; 50/0; 100/40; 100/60; 150/100 | Options → Banner |
| Line skins | 4 | Free; 60/0; 60/0; 120/30 | Options → Banner |
| Army cast / painter faces | 5 | Free; 40/0; 60/0; 90/20; 120/60 | Army builder unlock dialog |

The first few banner selections are free and the player starts with Nell as the free Army cast member. The cast entries are cosmetic/identity choices; the source describes them as looks only. The Army builder is gated until three matches have been played.

### Purchase and persistence path

1. The client sends a shop message with category and item index.
2. `server/lib/shopop.js` validates the wallet, category, index, ownership, coin balance, and XP requirement.
3. The server deducts earned coins, grants ownership, increments the buy statistic, awards any newly completed achievement, saves the wallet, and returns the refreshed public wallet.
4. Wallets are persisted through the existing store abstraction to Supabase when configured; the remote store writes the wallet JSON to the `wallets` table.
5. The game has a recovery-code flow. The recovery code is a bearer credential: anyone who has it can restore and use the wallet. The UI already warns players to keep it private.

### Real-money capability check

The current server package lists only `ws` as a dependency. Repository searches for Stripe, checkout sessions, payment webhooks, purchase IDs, IAP receipts, and subscriptions returned no payment implementation. The current wallet schema has no dedicated purchase ledger, provider-event idempotency key, refund state, or paid-entitlement table.

**Conclusion:** no real-money product is live, and no payment provider is currently wired. Do not treat the existing shop's server-side coin validation as payment processing.

## Smallest useful paid MVP

### Product: one-time cosmetic collection

Launch one clearly named collection (working title: **Founder's Field Kit**) rather than a currency pack or subscription.

Possible contents:
- one exclusive banner cloth and matching pattern;
- one exclusive heraldic emblem;
- one profile/display insignia or supporter mark;
- one optional victory presentation asset, only if it is visual and does not alter combat readability.

This is new premium content, not a paywall over any current earned-currency item. Existing color, pattern, emblem, skin, cast, coin and XP unlock paths remain earnable exactly as they are.

Price is an experiment to test with players, not an established price. Start with one price point and evaluate willingness to pay, refunds, and sentiment before creating multiple tiers.

### Minimum technical shape before accepting money

- **Provider-hosted checkout:** create the checkout session on the server; never trust a client-supplied "payment successful" message.
- **Verified provider event:** validate webhook signature against the raw request body and configured secret.
- **Idempotent purchase ledger:** record provider event / payment intent IDs under a unique constraint so webhook retries cannot grant twice.
- **Entitlement record:** attach a product SKU to the wallet token and record grant, refund/revocation status and timestamps. Keep this separate from earned coins.
- **Atomic fulfilment:** ledger insertion and entitlement grant must succeed together, ideally through a database transaction/RPC. A webhook that fails after payment must be safely retryable.
- **Refund and chargeback path:** record reversals and define whether a cosmetic entitlement is revoked. Never silently create a negative coin balance.
- **Restore path:** let a player recover entitlements on the same wallet after device change, reinstall, or an interrupted checkout.
- **Support and reconciliation:** provide an order reference and an owner-visible way to match provider payments to wallet entitlements.

Do not store payment-card details. Keep provider secrets and Supabase service credentials server-side.

## Identity and recovery decision

The current game uses an anonymous wallet token plus a recoverable code, not a conventional player account. A paid item can be attached to the wallet token, but recovery depends on possession of the code. Before launch, explicitly decide whether:
- recovery codes remain the account credential and the warning is made prominent during purchase; or
- paid purchases require a stronger recovery/identity option (for example a verified email or platform identity) while free play remains accountless.

Do not make up a player email or expose recovery codes to the payment provider. Keep the provider customer record linked to an internal wallet reference only.

## What not to build first

- Do not sell coin packs until the premium entitlement and refund pipeline is proven.
- Do not add recurring subscriptions before recurring fulfilment, cancellation, and renewal-failure handling exist.
- Do not put ads in planning, active matches, or results.
- Do not convert current earned items into paid-only items.
- Do not sell stats, speed, damage, defense, deployment budget, information, or matchmaking advantage.
- Do not build a parallel wallet or replace earned coins with cash currency.

## Recommended next step

Claude should produce a technical design for the single cosmetic collection: provider choice, checkout creation, raw-body webhook verification, database schema and transaction boundaries, wallet restore, refund handling, and local test fixtures. Keep it disconnected from the live economy until the owner approves the provider and the 1.0 release boundary is stable.

## Source map

- `server/lib/shop.js` — current prices and achievements.
- `server/lib/shopop.js` — server-authoritative coin/XP purchase and equip.
- `server/lib/wallet.js` — defaults, achievements, public wallet payload.
- `server/lib/finish.js` — match coin/XP payout and first-win bonus.
- `server/lib/hello.js`, `server/lib/recover.js` — wallet creation and recovery.
- `server/store/remote.js`, `server/supabase.sql` — Supabase wallet persistence.
- `docs/banner/pane-chips.js`, `docs/banner/chip.js`, `docs/units/unlock.js` — current purchase surfaces.
- `server/package.json` — current dependency set; no payment provider dependency.
