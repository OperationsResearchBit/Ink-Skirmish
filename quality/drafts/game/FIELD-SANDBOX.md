# Field Sandbox — next shippable game mode

**Decision:** develop Sandbox as the next new mode to ship. Campaign already has four authored chapters and local star progression; the existing `docs/practice/` page is a single-dot Fountain Pen movement/ability experiment. Neither currently offers an open, repeatable, whole-front deployment laboratory.

**Status:** playable, disconnected prototype in `quality/drafts/sandbox/field-lab/`. No live game files changed.

## Product intent

Sandbox is an open tactical laboratory: select a known rival deployment, allocate your attack and defense orders across the three fronts, resolve the plan, and immediately try another deployment.

It is not a skill tree, skill XP track, player mastery system, drawing-ability system, or competitive mode. It grants no coins, XP, stars, unlocks, rating, or persistent progression. It does not alter Campaign records.

## Existing mode boundaries

| Mode | Current purpose | Persistence |
|---|---|---|
| Learn to play | Four short lessons and first-battle coaching | Tutorial flag |
| Fountain Pen practice | One moving dot, drawn route, visibility/hearing, obstacles and practice abilities | No match progression |
| Campaign | Four authored chapters with briefings, scout reports, budgets, results and stars | Local `inkCamp` chapter stars |
| Field Sandbox (proposed) | Free deployment experiments against selectable known rival plans | None |

Campaign keeps its authored maps, scout reports, chapter unlock order and stars. Sandbox is not a way to bypass campaign unlocks or replay a campaign result.

## MVP loop

1. Open Sandbox from the main menu or Practice area.
2. Select a rival plan: **Balanced line**, **Bridge assault**, or **Wide feint**.
3. Allocate exactly two attacks and two defenses across Ridge, Bridge and Village. Both orders may stack on one front.
4. Resolve to see which fronts each side takes.
5. Reset or choose another rival plan. Repeat without waiting, rewards, or saved state.

The prototype implements the three presets and a deterministic allocation model in `field-lab.js`. The rule is copied from the Campaign spot-count comparison: your front is taken when your attack count is greater than the rival defense count; the rival's front is taken when its attack count is greater than your defense count. Equality does not capture.

### Prototype preview

Open `quality/drafts/sandbox/field-lab/demo.html` locally. It includes the three scenario presets, three fronts, attack/defense allocation controls, resolve feedback and reset. The pure model is covered by `field-lab.test.js`.

This prototype deliberately does **not** simulate drawn paths, side-of-spot allocation, guard-line crossing, movement, contact, hidden information, or multiplayer. Its status copy makes that limitation visible. It is a deployment sandbox, not a duplicate of full Quick Play.

## Why Sandbox before another Campaign chapter

- Campaign already has four authored chapters; a fifth chapter adds content but does not create a new way to play.
- Sandbox gives players a low-friction place to test different deployments against repeatable opponent plans.
- It reuses the simple objective comparison already present in Campaign and can be shipped without changing live multiplayer combat.
- It gives future campaign authors a deterministic way to test scenario balance before adding chapters.

## Shipping plan

### Phase A — validate this prototype
- Check the three preset plans are distinguishable and each has a sensible counter-deployment.
- Verify stacking and splitting both orders is clear at 390px portrait and landscape.
- Confirm result feedback is understandable without sound.
- Confirm reset and scenario changes never write to `inkCamp`, wallet, or account data.
- Keep the model tests green.

### Phase B — Claude ports the mode
- Add a clearly named Sandbox entry without displacing or hiding Campaign, Learn to Play, Quick Play, or Army.
- Keep scenario data separate from the four authored Campaign chapters.
- Use the exact existing Campaign comparison rule or extract a shared pure helper only if that is safe and covered by regression tests.
- Keep all Sandbox state ephemeral; no wallet reward, campaign star, XP, rating or progression mutation.
- Use the existing parchment/map visual language and accessible status text.
- Keep each client source module under the current 2 KB guard; no build step or dependencies.

### Phase C — expand only after MVP is useful
- Add custom rival deployments or scenario presets after the three baseline plans are validated.
- Consider a campaign-author tool only if creators need it; do not make custom map editing a launch dependency.
- Do not add online sharing, persistent leaderboards, player skill levels, or paid Sandbox options to the first release.

## Acceptance tests

- A player can choose each rival plan and see the rival's attack/defense counts before committing orders.
- Exactly two attacks and two defenses are required to resolve; no invalid allocation can be submitted.
- Stacking both attacks or both defenses on a single front is supported.
- Resolution matches the current Campaign count comparison, including ties.
- Repeating the same allocation and rival plan produces the same result.
- Reset clears every allocation and previous result.
- Switching rival plans clears stale allocations/results.
- No localStorage key is read or written; no wallet, XP, coins, stars, rating, or unlock is granted.
- Campaign chapter stars and unlock progression remain unchanged.
- Layout and touch targets work at 390px portrait and landscape.
- A full server suite and Quick Play/5v5 regression pass after runtime integration.

## Claude implementation handoff

Build the live Sandbox mode from this disconnected prototype after review. First inspect the current main-menu coordinate layout and options tabs, then add the smallest clear entry point. Preserve Campaign and Learn to Play. Keep the first release strictly local and ephemeral. Port the model with tests, but do not claim the prototype is already in the game. Do not introduce player skill progression, mastery cards, drawing abilities, new combat effects, or wallet changes.
