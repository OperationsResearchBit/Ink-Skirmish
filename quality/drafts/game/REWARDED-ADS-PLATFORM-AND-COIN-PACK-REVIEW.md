# Rewarded ads, portal distribution and coin packs — decision review

**Date:** 2026-12-29  
**Status:** Product decision memo; no runtime, SDK, payment, analytics or wallet changes.  
**Inputs:** Owner-supplied DeepSeek monetization proposal; current repository source; official Poki and CrazyGames developer documentation checked on 2026-12-29.

## Executive decision

DeepSeek is right that distribution and retention dominate the financial outcome, and that rewarded video can be a good fit for an earned-cosmetic economy. Its repository assumptions are out of date, though:

- Ink Skirmish already has a server-managed wallet, server-validated earned-coin purchases, and a Supabase persistence adapter. It is not a localStorage-only coin system.
- The game is still accountless in the conventional sense. It creates an anonymous wallet token and a recoverable bearer code; it does not currently use player email/password or a platform account as its normal identity.
- There is no real-money checkout, payment processor, purchase ledger, paid-entitlement table, refund/chargeback path, or payment restore system.
- There is no Poki or CrazyGames SDK integration in the current game entry pages or server dependency list.

**Recommendation:** Treat portal distribution as a discovery/retention project first. Explore one portal at a time. Rewarded video may become the first ad experiment after acceptance and platform-specific integration, but do not ship the proposed “double coins on the result screen” placement yet. It conflicts with the current product rule against ads in results, and coin rewards need a trustworthy, duplicate-safe grant path.

Keep the existing first paid product direction: a small, permanent, non-consumable cosmetic collection, after visible-style and fulfilment validation. Do not jump directly to coin packs.

## 1. Corrected repository facts

| Question | Current source finding | Practical consequence |
|---|---|---|
| Are coins only client-side? | No. Match payouts are calculated in `server/lib/finish.js`; purchases are validated in `server/lib/shopop.js`; the server returns the refreshed wallet. | Do not build a new wallet. Use the current server economy as the foundation. |
| Is there a server wallet? | Yes. `server/lib/hello.js` creates/loads a server wallet keyed by a random UUID token. `server/lib/wallet.js` normalizes and projects it. | The server is authoritative for current coins, XP and earned cosmetic ownership. |
| Is the wallet durable? | `server/store/remote.js` persists wallets in Supabase when configured. The README describes Supabase as the production setup and a local-file fallback. | Source supports durable Supabase storage, but the live Render environment must be checked; repository code cannot prove deployed environment variables are correct. |
| Are there accounts? | No conventional sign-in. The README says no account is needed. A random wallet token and 12-character recovery code identify/restore a wallet. The recovery code is a bearer credential. | Paid purchases require an explicit wallet-recovery/identity decision. A recovery code can be lost, shared or transferred. |
| Is there a paid checkout? | No payment provider dependency or checkout implementation is present in `server/package.json` (only `ws`). No webhook, purchase ledger, paid entitlement or refund flow exists in the audited source. | Paid products are still a commerce-infrastructure project, despite the existing wallet. |
| Is there an ad SDK? | No Poki or CrazyGames SDK is present in `docs/index.html`, `docs/5v5/index.html`, or the server package. | Portal integration is not already shipped; each portal has a separate SDK, review and build path. |
| What is the current earned economy? | A match pays 50 coins / 40 XP for a win, 25 / 20 for a draw, and 10 / 10 for a loss; first win of the day adds 25 coins. The player must submit at least one order. | Doubling a result payout would materially change the coin sink/source balance. Model before changing. |

### Important deployment caveat

The repository has a Supabase adapter, but that does not prove the currently deployed service is using it. Verify the production server log reports Supabase storage and complete a live wallet persistence smoke test before accepting any paid transaction. Never infer production configuration from source alone.

## 2. Platform-by-platform reality

### Poki

Official Poki documentation states that games monetize through ads served by the Poki SDK; there are no in-app purchases and no third-party ad systems. It supports:
- Midroll opportunities signalled with `commercialBreak()`; Poki decides whether an ad is actually shown.
- Player-requested rewarded videos through `rewardedBreak()`; the promise indicates whether the ad was displayed, and the reward should only be granted on success.
- Gameplay start/stop and loading events used for measurement.

The SDK integration is not just an ad button. HTML5 games need SDK initialization, loading/gameplay events, natural-break handling, mute/input handling, and testing through Poki Inspector followed by a review request.

**Commercial constraint:** Poki offers both web-exclusive and non-exclusive agreements. Its documentation says the default web-exclusive deal runs five years and prevents publishing the same game on other web portals; a non-exclusive arrangement may be available as a one-time flat licence. Exact terms are agreement-specific. Do not pursue a Poki exclusive and CrazyGames launch in parallel until the actual contract and distribution rights are understood.

**Poki-specific product consequence:** Do not plan a real-money coin pack or paid cosmetic inside the Poki build. The platform's published guidance says in-app purchases are unavailable and its ad system is the only monetization. Confirm with Poki whether the existing earned-coin cosmetic shop can remain unchanged in a portal-specific version before submission; the public guidance does not settle every implementation detail of this game's earned-currency catalogue.

Official references:
- Monetization: https://developers.poki.com/guide/how-monetization-works
- HTML5 SDK: https://developers.poki.com/guide/sdk-html5
- Requirements: https://developers.poki.com/guide/requirements-quality
- Deal types: https://developers.poki.com/guide/revenue-deal-types

### CrazyGames

Official CrazyGames documentation supports rewarded and midgame video through its SDK. For HTML5 the rewarded call uses `window.CrazyGames.SDK.ad.requestAd("rewarded", callbacks)`. The game must supply the ad-start, ad-error and ad-finished callbacks:
- Pause interaction and mute game audio when an ad actually starts.
- Resume on completion or failure.
- Grant the reward only from the successful `adFinished` path.
- Do not grant anything when `adError` fires.
- Continue to work when ads are disabled, blocked or unfilled.

**Launch-phase constraint:** During Basic Launch, ads are disabled and no ad revenue is shared. A game must keep working without ads; a rewarded button that does nothing is grounds for rejection. Only ads requested through the CrazyGames SDK are allowed. Ads must be optional, non-deceptive and must not interrupt active gameplay.

CrazyGames also has an **invite-only** in-game-purchase integration through Xsolla:
- Guest users must not be allowed to buy.
- The integration requires the CrazyGames User module for platform accounts, or an approved custom account mapping.
- Order status must be validated with webhooks or inventory; client-side order tracking alone is not sufficient to safely credit the player.
- A successful purchase is tracked through CrazyGames analytics.

This is not a shortcut around account and commerce work. The current anonymous wallet plus recovery code would need an approved identity-linking design to meet the signed-in-user requirement.

Official references:
- Ad requirements: https://docs.crazygames.com/requirements/ads/
- Video ads SDK: https://docs.crazygames.com/sdk/video-ads/
- In-game purchases: https://docs.crazygames.com/sdk/in-game-purchases/
- Technical SDK requirements: https://docs.crazygames.com/requirements/technical/

## 3. Review of the proposed placements

### “Watch ad → double coins for this win”

**Decision: Defer; do not implement as proposed.**

Why:
1. The existing product decision says no ads inside planning, active battles or results. The result view is the game's emotional payoff and the point where players decide to rematch; an ad prompt there risks interrupting that moment.
2. Doubling the match coin reward changes the economy. It affects every match reward and, for a win, potentially the first-win daily bonus unless explicitly excluded.
3. The server currently awards match coins in `finish.js`. A new grant must be unique per wallet + match + platform reward event. Duplicate callbacks, reconnects and repeat result views must not award twice.
4. The platform SDK examples expose client-side completion callbacks. The official pages reviewed do not describe a server-verifiable ad-completion receipt for this use case. A client message alone is forgeable. Before granting server coins, ask the platform whether a signed server callback or other authoritative proof is available. If not, document the exploit trade-off and keep the reward small, capped and cosmetic-only.
5. The feature must be fully optional. An unavailable/unfilled ad must not block retry, rematch, chapter progress or normal rewards.

A safer future experiment would be an optional, capped cosmetic bonus at a post-match transition after the result has already been shown and dismissed, but only if the owner explicitly changes the current no-results-ad rule and the platform approves that placement. Do not double XP or modify competitive strength.

### “Watch ad → 24-hour premium ink-style trial”

**Decision: Defer until the style split is proven.**

- Existing Crayon, Pencil and Powder skins are already present in the earned-currency catalogue. Do not re-label current earnable content as premium-only.
- The monetization mission requires a strict separation between free ink-type/simulation semantics and render-only appearance.
- A temporary trial needs an expiry entitlement on the server, reliable clock/expiry checks, restore across sessions, platform-specific rewarded-ad handling and a clear preview.
- First prototype two or three genuinely render-only styles and test team recognition, attack/defense recognition, map contrast and phone-scale readability.
- Only then compare earning, permanent purchase and temporary trial as three distinct acquisition routes.

### “Get on Poki / CrazyGames”

**Decision: Explore one portal at a time; no acceptance assumed.**

The game is an HTML5 browser title, but both portals have manual/technical quality gates and different platform constraints. Before submission, create a platform-readiness pack:
- A clean build that runs without external account sign-in.
- Two-client multiplayer smoke evidence, mobile touch validation and reconnect/recovery checks.
- No unapproved third-party ad code.
- SDK loading, gameplay-start/stop, pause/mute, failure/unfilled-ad behavior and platform-specific save/recovery.
- A decision on whether platform players' anonymous wallets remain separate from the direct-site wallet or are linked safely.
- A plan for handling portal-only SDK code without loading those SDKs on the GitHub Pages version.

Poki's submission form requests a playable build or video and three actual gameplay screenshots. CrazyGames' Basic Launch is not monetized; ads only become a revenue source in the appropriate full implementation phase. Portal publication is a distribution hypothesis, not guaranteed player acquisition.

## 4. Re-ranked options by effort and prerequisites

This is a relative work ranking, not a revenue forecast. No verified player volume, ad fill, geography, session retention, platform offer or revenue agreement was supplied.

| Option | Relative implementation effort | Existing foundation | Main blocker | Recommendation |
|---|---|---|---|---|
| Portal submission + SDK/gameplay instrumentation | Medium | Browser build, multiplayer, wallet; no portal SDK yet | Acceptance, SDK-specific QA, possible exclusivity, platform build adaptation | Start discovery; choose one portal, not both at once |
| Rewarded video on an accepted portal | Medium | Rewardable coin economy; no ad SDK | Portal approval, SDK callbacks, secure/duplicate-safe reward grants, ad policy | First ad experiment only after acceptance; not on current result screen |
| One-time premium cosmetic collection on own site | Medium–High | Server wallet, recovery code, Supabase adapter, existing shop UI | Payment provider, ledger, entitlements, refunds, restore, identity decision | Keep as the first D2C paid-product candidate |
| CrazyGames Xsolla purchase | High | Existing server wallet; platform offers integration | Invite-only; signed-in user requirement; Xsolla, order/webhook/inventory validation | Consider only if invited and platform user identity can be mapped safely |
| Coin packs | High | Server-authoritative earned wallet and coin balances | Consumable transaction ledger, duplicate top-ups, refund/chargeback, identity and support | Later, after one-time entitlement fulfilment is proven |
| Paid ink styles | Medium–High after style separation | Existing skin selector and earned skin catalogue | Prove render-only contract and visibility; paid entitlement/restore | Later; do not paywall Crayon/Pencil/Powder or their mechanics |
| Donations / sponsorship link | Low technical effort | README/About can host an external link | Audience conversion, support/fulfilment and platform outbound-link rules | Optional direct-site support link; expect uncertain and probably small revenue |

**Why coin packs do not move to second place just because the wallet exists:** the existing wallet is designed for earned rewards and coalesced saves. A cash-paid consumable needs a durable, transactional order ledger and exactly-once crediting under retries, refunds and disputes. The existing wallet is useful infrastructure but is not a complete payment system.

## 5. Revenue assumptions: what can and cannot be claimed

Do not repeat the supplied CPM ranges, “low hundreds to low thousands” estimate, or the claim that player count explains “90%” of variance as established facts. They are unverified without:
- accepted platform and signed deal terms;
- eligible sessions and actual rewarded-ad offer rate;
- requests, fills, completed views and regional distribution;
- net eCPM / effective revenue per completed view;
- platform revenue share, fees, and payout thresholds;
- retention and repeat sessions.

Use the actual partner dashboard once a game is accepted. A transparent scenario model is:

`Net revenue = eligible completed rewarded views × net revenue per completed view`

and

`eligible completed rewarded views = eligible sessions × offer rate × request rate × fill rate × completion rate`

Every input should come from the portal's own reporting or a labelled experiment. Do not use generic web CPMs as a forecast for this game.

## 6. Recommended delivery sequence

1. **Verify current production wallet persistence.** Confirm the live service uses Supabase and that a match reward survives reconnect/redeploy. Do not collect money before this passes.
2. **Prepare portal discovery pack.** Build a clean current game candidate, confirm multiplayer/mobile quality, collect actual screenshots/gameplay footage, and compare the Poki and CrazyGames submission terms. Do not sign an exclusivity agreement or assume dual distribution.
3. **Choose one portal and submit.** Treat acceptance, technical feedback and actual player metrics as gates. Do not prebuild a full monetization integration before the platform indicates fit.
4. **Integrate platform SDK as a separate adapter.** Keep SDK calls out of the core game rules; preserve the GitHub Pages direct build. Test with ads disabled, unfilled, blocked, completed and failed.
5. **Only then approve a rewarded-ad experiment.** Keep it voluntary, infrequent, cosmetic-economy-only and outside the current result view unless the owner revises that rule. Confirm whether ad completion can be verified authoritatively before the server awards coins.
6. **Continue the direct-site cosmetic MVP in parallel only at design level.** Use `PREMIUM-COSMETIC-COMMERCE-DESIGN.md`; do not add a live payment provider until the owner selects provider and authorizes implementation.
7. **Do not implement coin packs yet.** Revisit only after one-time paid entitlements, refunds, restores and support work in production.

## 7. Ship Claude handoff

This is a source-audit / planning request only. No runtime changes are authorized by this document.

Please report:
1. Whether production actually uses Supabase wallet storage (deployment evidence, not source-only inference).
2. Whether the current direct build can be packaged for Poki and CrazyGames without breaking 5v5, the server origin, recovery codes, save continuity or the original direct-site build.
3. Every current external link, shop surface and data-save path that requires a platform-specific decision.
4. A bounded Poki SDK integration estimate and a bounded CrazyGames SDK integration estimate, kept separate.
5. Whether either platform documents a server-verifiable rewarded-ad completion signal. Do not infer trust from a client callback.
6. A recommendation on how to represent portal identity and wallet recovery while preserving free accountless direct play.
7. A test plan for no SDK, SDK unavailable, ads disabled, adblock, unfilled, adError, adFinished, duplicate claim, reconnect, and direct-site regression.

Do not modify `docs/`, `server/`, `unity/` or `.github/` without a separate owner approval for the selected platform and implementation scope. Keep the current earned-currency shop, match payouts and no-ads-in-results policy unchanged.

## 8. Product principles retained

- Core play and multiplayer remain free.
- No paid combat power, hidden information, speed, deployment budget or matchmaking advantage.
- No XP multiplier or paid progression shortcut.
- Existing earned cosmetic paths remain available.
- No ad during planning, active battle or the current result screen.
- No automatic ad that blocks play when no fill is available.
- No second currency or parallel wallet.
- No live checkout, ads SDK, coin pack, premium style or recurring subscription without explicit owner approval.

## Source map inside the repository

- `README.md` — accountless play, recovery code and Supabase setup.
- `server/lib/hello.js`, `recover.js` — anonymous wallet token and recovery code.
- `server/lib/finish.js` — server match rewards.
- `server/lib/shopop.js`, `shop.js`, `wallet.js` — earned-currency shop and wallet.
- `server/store/remote.js`, `server/supabase.sql` — Supabase wallet persistence.
- `server/package.json` — no payment or ad SDK dependency.
- `docs/index.html`, `docs/5v5/index.html` — current platform-neutral page entries.
- `quality/drafts/game/MONETIZATION-AUDIT.md` — existing economy audit.
- `quality/drafts/game/MONETIZATION-MISSION.md` — project monetization mission and release boundary.
- `quality/drafts/game/COSMETIC-VISIBILITY-AND-BATTLE-REPORT.md` — render-only style and ad guardrails.
- `quality/drafts/game/PREMIUM-COSMETIC-COMMERCE-DESIGN.md` — first paid cosmetic technical design.

## External platform references checked 2026-12-29

- Poki monetization overview: https://developers.poki.com/guide/how-monetization-works
- Poki HTML5 SDK and rewardedBreak callback: https://developers.poki.com/guide/sdk-html5
- Poki requirements / no IAP / platform-only advertising: https://developers.poki.com/guide/requirements-quality
- Poki exclusive and non-exclusive deal types: https://developers.poki.com/guide/revenue-deal-types
- CrazyGames advertisement requirements and Basic Launch limitation: https://docs.crazygames.com/requirements/ads/
- CrazyGames video ad SDK callbacks: https://docs.crazygames.com/sdk/video-ads/
- CrazyGames invite-only Xsolla in-game purchases: https://docs.crazygames.com/sdk/in-game-purchases/

**Ownership:** ChatGPT owns this planning memo. Ship Claude owns all runtime/platform SDK implementation, tests and implementation commits. This memo does not alter the Campaign design work or any runtime game files.
