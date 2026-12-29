# Ink Skirmish — Galaxy Store release plan

**Prepared:** 2026-12-29  
**Status:** Release-planning draft; not an implementation authorization or submission approval.  
**Seller account:** Owner reports that Samsung Seller Portal account registration is already complete.

## Executive summary

The Seller Portal account is registered, but the repository snapshot reviewed for this plan does not yet contain an Android application project, Android manifest, Gradle build, APK, or AAB. Ink Skirmish is currently a web game hosted through GitHub Pages, with multiplayer and wallet persistence supplied by a separate Node server and Supabase.

The remaining work is therefore not Seller Portal signup. It is to package the existing game as a reliable Android application, test it on Samsung hardware, prepare accurate store metadata, and submit the signed binary for review.

**Recommended release sequence:** prove a minimal Android wrapper against the live game first; then produce a signed release AAB; then complete Galaxy-device testing and the Seller Portal listing. Keep the current browser game as the source of truth.

## What is already in place

- Seller Portal account registration: **reported complete by the owner**.
- Public web entry points:
  - Classic: https://operationsresearchbit.github.io/Ink-Skirmish/
  - 5v5: https://operationsresearchbit.github.io/Ink-Skirmish/5v5/
- The browser game has an existing multiplayer server and Supabase wallet persistence.
- The game includes Quick Play, 5v5 rooms, a generated painter identity, recovery-code wallet restoration, earned coins/XP, and banner customization.

## Current blockers found in the repository

At the inspected Ink-Skirmish `main` snapshot (`1b258c2aed25ab88ec943b3d288c7db20dd4a651)):

- No Android Studio project or Gradle wrapper/build files were present.
- No AndroidManifest.xml, APK, or AAB was present.
- No Android package ID, signing configuration, or release keystore was found.
- No obvious web app manifest or service worker was present in the inspected tree.
- The release checklist still contains open physical-device and same-SHA release checks. Its server-test failure note refers to an older snapshot (`b85c5fb)); do not assume that status is still current. Run the full suite against the selected release candidate SHA and record the exact result.

This is a packaging and release-readiness gap, not evidence that the browser game itself cannot run on Android.

## Packaging decision

Do not start a native rewrite. The game already exists as a web application.

### First feasibility check: Trusted Web Activity (TWA)

Evaluate a TWA first if the web client can meet the required PWA / origin-verification setup. A TWA can display the existing HTTPS game in a fullscreen Android app shell and avoids maintaining a second game UI.

Before selecting TWA, prove all of the following:

- The live domain and package identity can be associated through Digital Asset Links.
- The app's required browser provider is available on target Galaxy devices.
- The live web client can launch, reconnect and return from backgrounding without browser chrome or broken navigation.
- The experience is more than a bare website shortcut and satisfies Samsung's app functionality and usability review.
- The game still draws correctly on the actual renderer path used by the installed app.

The inspected tree did not show a web manifest or service worker, so PWA readiness must be checked before committing to this route.

### Fallback: minimal Android WebView shell

If TWA prerequisites or device behavior fail, evaluate a small Kotlin Android shell that loads the same HTTPS game in WebView. Keep all game rules and UI in the web client.

The shell must deliberately handle:

- Back navigation and exit confirmation.
- Fullscreen / system-bar behavior and safe areas.
- Portrait, landscape, resize and foldable/device-size changes.
- WebSocket reconnect after network loss or app backgrounding.
- Touch drawing, pointer mapping, canvas/WebGL rendering and audio lifecycle.
- External links and any navigation that should leave the app.
- Cookies, local storage, recovery-code copy/paste and wallet restoration.

Do not add broad JavaScript bridges, local file access, or native permissions without a specific reviewed requirement. A wrapper alone does not guarantee Galaxy Store approval: Samsung's distribution guide requires useful, unique functionality and warns against excessive website links or web clippings that degrade the app experience.

**Decision gate:** select TWA or WebView only after a working proof-of-concept on a real Galaxy device. Do not create both implementations speculatively.

## Android binary requirements to check at build time

Samsung's current public FAQ states that Galaxy Store requires a target API level of at least 33 and at least one 64-bit binary. Treat API 33 as the documented minimum, not as a recommendation to target an old SDK; choose a current supported target SDK when the release build is produced and re-check the Seller Portal requirements then.

Samsung's Seller Portal documentation supports uploading Android APK or AAB binaries. Prefer a signed AAB for the release workflow unless the selected registration or distribution configuration calls for APK.

Build controls:

- Set a stable, owner-approved Android application ID / package name.
- Establish signing-key ownership and secure backup before the first public release.
- Never commit keystores, passwords, signing properties, service account JSON, OAuth tokens or server secrets.
- Set release builds to non-debuggable.
- Include a 64-bit build.
- Check any native libraries for 16 KB page-size compatibility. Samsung's Remote Test Lab guidance describes 16 KB testing and native-code preparation; the published November 1, 2025 requirement cited there is specifically for Google Play submissions targeting Android 15+, so do not misstate it as a Galaxy Store-specific rule. Testing this remains a sensible Android compatibility check.
- Record the exact Git commit SHA, build variant, version name/code, package ID, signing-certificate fingerprint and artifact checksum for every candidate.

## Must-pass Galaxy device test

Use at least one physical Samsung phone from the intended support range. Samsung also provides Remote Test Lab access for remote device checks.

### Install and lifecycle

- [ ] Install from the generated release binary, not only Android Studio's debug run.
- [ ] Launch, background, resume, rotate and force-stop/reopen without a crash or blank screen.
- [ ] Back button behavior is intentional; it must not accidentally exit a live match or strand the user.
- [ ] Uninstall/reinstall behavior is understood and documented.

### Game functionality

- [ ] Quick Play completes from launch through results.
- [ ] 5v5 room creation, join/invite and match completion work against the production server.
- [ ] Finger/stylus drawing, Ready, hit regions and selected controls work at normal touch scale.
- [ ] Battlefield is visible; test WebGL and any supported fallback on the actual wrapper.
- [ ] Portrait and landscape both render without clipped controls or unreadable text.
- [ ] Audio respects mute, phone calls, hold/sleep and resume.
- [ ] Network loss and reconnect are recoverable.
- [ ] Recovery code restores the same wallet; earned coins, XP, banner and awards persist.
- [ ] No console errors, WebView errors, ANRs or unexpected app termination.

### Release verification

- [ ] Run the full server test suite on the exact release candidate SHA.
- [ ] Run the client-module size guard and other project release checks on that same SHA.
- [ ] Recheck `quality/RELEASE.md` against current evidence; do not rely on historical CI green runs.
- [ ] Deploy the matching web client and server versions before the store candidate is tested.
- [ ] Save device model, Android/One UI version, wrapper version, SHA, test result and screenshots/video as evidence.

## Seller Portal listing preparation

Owner has already registered the Seller Portal account. Remaining account-level checks:

- [ ] Confirm whether commercial seller status is approved / required for the planned distribution and payment setup.
- [ ] Create or confirm the Ink Skirmish app record in Seller Portal.
- [ ] Record the 12-digit content ID after app registration.
- [ ] Confirm distribution countries, free/paid status and supported device range.
- [ ] Keep app name and icon identical between the launcher and Seller Portal metadata.
- [ ] Provide screenshots and descriptions that accurately match the submitted build and do not promise features that are not live.
- [ ] Prepare a 512×512 PNG app icon within Samsung's documented 1 MB limit.
- [ ] Prepare a clear long description within Samsung's documented 4,000-byte limit.
- [ ] Prepare screenshots / preview images to the exact dimensions and file limits displayed in the current Seller Portal form.
- [ ] Complete age rating, content declarations, support contact and privacy-policy URL.
- [ ] Add reviewer notes explaining that the game can be played without creating a user account, if that remains true for the release; provide test access or a short self-test video if the submitted build requires sign-in.
- [ ] Check all artwork, fonts, sounds and other assets for license and attribution requirements.

### Data and privacy declaration

Do not copy the existing README's brief privacy statement into Seller Portal without a data-flow review. The current game uses a recovery code as a wallet credential and stores gameplay wallet state (including coins, XP, banner and awards) through its server / Supabase architecture. Confirm all data processed by the app, server, hosting, analytics or third-party services, including logs, before writing the privacy policy and form declarations. Never expose recovery codes or service credentials in screenshots, test evidence or review notes.

### Payments

For the first release, keep store listing claims aligned with the actual implementation. The reviewed README describes earned coins and cosmetic banner customization; no Samsung IAP integration was identified in the reviewed release materials. Do not list paid digital goods or subscriptions unless their purchase flow is actually implemented, tested and disclosed. Samsung recommends its IAP service for digital items and subscriptions sold in Galaxy Store; evaluate it separately if monetization is added.

## Ownership and change boundaries

- **Owner:** Seller Portal account, commercial seller status, app registration, package identity approval, signing-key custody, country/pricing decisions and final submission.
- **Ship Claude / designated Android implementer:** Android wrapper, build system, renderer compatibility, Android lifecycle behavior, release binary and runtime/device tests.
- **ChatGPT:** release planning, checklist coordination and review of supplied evidence; no changes to runtime source or store account.
- **Easel Claude:** continues its separate visual-design queue; Galaxy Store packaging is not a new Easel visual card.

No Android wrapper, runtime change, binary, signing key or Seller Portal submission was created by this planning draft.

## Immediate next actions

1. Confirm the Seller Portal account's commercial seller status and whether the Ink Skirmish app record already exists.
2. Have the Android implementer run a TWA/PWA feasibility check against the live domain. If it fails, report the concrete failure and prototype a minimal WebView shell.
3. Choose the package ID and protect signing-key custody before the first signed release build.
4. Run the must-pass Galaxy device checklist against one exact release candidate SHA.
5. Prepare store metadata and privacy declarations only after the binary's actual behavior and data flow are confirmed.

## Official Samsung references

- Galaxy Store FAQ (target API level and 64-bit binary): https://developer.samsung.com/galaxy-store/faq.html
- App Distribution Guide (functionality, usability, metadata and IP review): https://developer.samsung.com/galaxy-store/distribution-guide.html
- Galaxy Self-Check List (installation, back key, display, audio, name/icon and screenshots): https://developer.samsung.com/galaxy-store/self-check-list-galaxy.html
- Register Your App in Seller Portal: https://developer.samsung.com/galaxy-store/launch.html
- Galaxy Store Developer API (APK/AAB upload, asset metadata): https://developer.samsung.com/galaxy-store/galaxy-store-developer-api/content-publish-api/reference.html
- Samsung Remote Test Lab: 16 KB page-size compatibility: https://developer.samsung.com/remote-test-lab/blog/en/2025/07/07/optimize-your-applications-for-16-kb-page-size-compatibility-using-samsungs-remote-test-lab
- Samsung IAP integration guide: https://developer.samsung.com/iap/programming-guide/integrate-iap-helper-into-your-app.html
