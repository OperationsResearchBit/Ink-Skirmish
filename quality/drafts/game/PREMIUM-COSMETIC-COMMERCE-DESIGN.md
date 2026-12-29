# Premium cosmetic commerce — technical design draft

Status: design only. No provider selected, no payment endpoint, no checkout, no database schema, and no runtime code changed.

## MVP boundary

One one-time, non-consumable cosmetic collection:

- SKU: `founders-field-kit-v1`
- Contents: one new exclusive banner treatment, one matching heraldic emblem, and one supporter insignia.
- No coins, XP, combat ability, stat change, deployment benefit, hidden information, matchmaking advantage, or ad removal.
- Existing earned-currency catalogue remains unchanged.
- One purchase per wallet. No subscription, coin pack, rewarded ad, or recurring billing in the first release.

Price is intentionally not set in this design. Test willingness to pay before locking it.

## Fit with the current server

The server already uses Node's native `http` server and a WebSocket connection for game commands. Keep checkout creation on the authenticated WebSocket path so it can use the server-held `p.token`; do not accept a wallet token supplied as an arbitrary purchase parameter.

Proposed flow:

1. Client sends `{t:'checkout', sku:'founders-field-kit-v1'}` after hello.
2. Server checks the SKU against a fixed server catalogue and rate-limits checkout attempts.
3. Server creates a pending purchase intent bound to `p.token`, with a random opaque intent ID and short expiry.
4. Server asks the provider to create a hosted checkout session. Provider metadata contains only the opaque intent ID and SKU, not the recovery code or wallet token.
5. Server saves the provider session ID and returns the provider's hosted checkout URL to that socket.
6. Browser navigates to the provider-hosted checkout page. The return page is informational only; it must not grant the product.
7. Provider sends a signed webhook to a dedicated HTTP route on the existing server.
8. Server verifies the signature against the exact raw request body, verifies event type, paid status, amount/currency, SKU, provider session, and unexpired intent.
9. A single database transaction records the event and purchase, marks the intent paid, and grants the entitlement.
10. Client refreshes wallet/store state. The server returns the active entitlement list.

The browser's return URL, client success message, and a provider redirect must never be treated as proof of payment.

## Provider adapter contract

Keep the game logic provider-neutral. A provider adapter needs only:

- `createCheckout({intentId,sku,successUrl,cancelUrl,idempotencyKey})` → hosted URL and provider session ID.
- `verifyWebhook(rawBody,headers)` → verified normalized event.
- `parsePaidCheckout(event)` → provider session/payment ID, intent ID, SKU, amount in minor units, currency, paid timestamp.
- `parseRefund(event)` → provider payment ID, refund ID, amount, timestamp.

Provider secrets stay in server environment variables. Card data stays with the provider. Do not add a provider SDK until one is selected and its current API requirements have been verified.

## Data model

Keep commerce records out of the coalesced wallet JSON. The current wallet store intentionally batches writes; payment fulfilment requires an independently durable transaction ledger.

| Table | Key fields | Purpose |
|---|---|---|
| `store_products` | `sku` primary key, active, price/currency, product version | Server-side allowlist; price never comes from the client |
| `purchase_intents` | UUID id, wallet_token, sku, provider, provider_session_id unique, status, expires_at | Binds checkout to the authenticated wallet |
| `store_events` | provider, provider_event_id unique, event_type, payload_hash, received_at, processed_at, result | Webhook idempotency and minimal audit trail |
| `store_purchases` | UUID id, intent_id unique, provider_payment_id unique, wallet_token, sku, amount_minor, currency, status, paid_at, refunded_at | Durable record of money received and reversed |
| `wallet_entitlements` | wallet_token, sku, source_purchase_id unique, status, granted_at, revoked_at | Ownership that can be restored to the wallet |

Add foreign keys and check constraints for product/status values. For the first non-consumable product, enforce one active grant per `(wallet_token, sku)`. If later adding consumables or repeatable packs, design separate fulfilment semantics rather than weakening this constraint.

## Atomic webhook fulfilment

Signature verification happens in the application before calling the database. The normalized, verified event is then processed through one Postgres function/transaction:

1. Insert `store_events` with the provider's unique event ID. If it already exists, return the previous result without granting again.
2. Lock and validate the purchase intent.
3. Verify SKU, provider session, expected amount/currency, intent ownership, and that the intent is still pending or safely retryable.
4. Insert the purchase under unique constraints for intent and provider payment ID.
5. Insert or activate the entitlement.
6. Mark the intent paid and event processed.
7. Commit everything together.

If any step fails, the transaction rolls back. The provider retries safely; the event ID and purchase IDs prevent double fulfilment. Never grant first and "save later" through `G.save()`.

## Refund and chargeback handling

- Verify provider refund/dispute events with the same signature discipline.
- Record partial/full amount and provider refund ID.
- For a full refund or chargeback, revoke the cosmetic entitlement according to published terms.
- Keep the purchase and event rows as historical records; do not delete them.
- Do not debit earned coins or mutate XP to reverse a cash refund.
- Define the dispute/appeal and customer-support process before sale.

## Restore and account identity

Today the player has an anonymous wallet token and a recovery code. The recovery code is a bearer credential; the UI warns that anyone with it can use the wallet. Paid entitlements must be attached to the wallet identity, not browser local storage.

On a valid hello/recovery, load active entitlements from the commerce store and return only allowlisted SKU identifiers and display-safe product metadata. Do not include provider payloads, payment details, recovery codes, or payment customer IDs in public wallet projections.

Owner decision required before live commerce: keep recovery codes as the sole wallet credential with a stronger purchase-time warning, or add a verified identity option for paid purchases. A recovery code is not proof of legal purchaser identity and can be shared or transferred.

## Native HTTP and WebSocket implications

- `server/server.js` currently serves only `/`; the webhook route must be explicitly added without disturbing the existing WebSocket upgrade path.
- The WebSocket router in `server/lib/conn.js` currently handles wallet/shop/game messages. Add a separate checkout command only after the provider and schema are approved.
- The HTTP webhook route must read a bounded raw body before parsing, preserve exact bytes for signature verification, reject oversized or malformed requests, return provider-appropriate success/retry status codes, and never log secrets or full payment payloads.
- Check that only configured provider events are accepted. Checkout is rate-limited per wallet/socket, and a pending intent has a short expiration.

## Test plan — local fake provider only

No live money should be used until all of these pass:

1. unknown SKU and inactive SKU rejected;
2. price, currency, and SKU are server-derived, not client-controlled;
3. checkout intent is bound to the current authenticated wallet;
4. checkout creation timeout can be retried idempotently;
5. valid paid webhook grants exactly one entitlement;
6. exact duplicate event ID grants nothing twice;
7. distinct duplicate notifications for the same payment grant nothing twice;
8. invalid signature, malformed body, oversized body, and wrong provider rejected;
9. unpaid, cancelled, expired, wrong-amount, and wrong-currency sessions grant nothing;
10. database failure before commit leaves no partial purchase or entitlement;
11. provider retry after a database failure completes once;
12. full refund and chargeback revoke the entitlement while preserving the ledger;
13. device reinstall and wallet recovery restore entitlement;
14. a different wallet cannot claim an intent or entitlement;
15. match, coin shop, achievements, and Supabase wallet persistence still pass regression tests.

The fake provider must be deterministic and must not have credentials or a network path to a live payment account.

## Release and rollout

Implement this only after the 1.0 release boundary is stable and the owner approves a provider. First use provider test mode and a private test product. Then do end-to-end real-device testing with test cards, followed by a limited live release and support monitoring. Do not make purchase availability a condition for Quick Play.

## Claude handoff

Produce a provider comparison and implementation plan against this design. Identify the precise server files/routes/schema changes, environment variables, privacy data flow, and test fixtures. Do not modify runtime code or add dependencies until the provider is selected and the owner explicitly authorizes implementation.
