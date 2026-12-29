# Ink Tides — first live event concept

Status: product design only. No live event scheduler, timed content, reward changes, or runtime code changed.

## Event promise

**Ink Tides** is a short, illustrated community event that changes the presentation of the battlefield and gives players a shared objective. It should feel like a special chapter in the game's hand-inked world, not a temporary combat patch or a pressure campaign.

## First-event scope

Keep the first event small enough to operate manually:

1. A temporary title/menu treatment and event map-paper palette.
2. One free event challenge with a plainly stated participation objective.
3. A community-wide milestone, such as completing a target number of event matches.
4. An illustrated field dispatch that reports community progress and the final result.
5. One optional premium cosmetic collection, clearly separated from the free challenge.

The event should not require a season-pass framework, random loot system, daily streak calendar, or new combat mechanics.

## Player journey

### Before the event
- Publish dates, rules, rewards, and the end date in one readable notice.
- Show the event as optional; Quick Play and Campaign remain easy to find.
- State exactly what is free and what is paid.

### During the event
- Players can participate through normal matches or a clearly identified event challenge.
- Progress is earned through participation, not spending.
- The community milestone counts eligible completed matches; it does not reward repeated rapid queueing or encourage abandoning games.
- The progress display updates from an authoritative server count if the game already has a suitable aggregate. If not, publish manually verified milestones rather than inventing a live counter.

### At the end
- Publish a final illustrated dispatch.
- Grant any announced free participation reward once, using an idempotent server-side award if a reward is offered.
- Keep purchased cosmetics owned permanently unless their product description explicitly says otherwise.
- Remove temporary event framing without deleting player-owned cosmetics or progress records.

## Art direction

- Ink-wash weather front moving across the parchment map.
- Navy, rust, pale gold and diluted violet as event colours.
- Hand-painted tide marks at map edges; preserve terrain, objectives, paths, unit markers and order contrast.
- Event typography should match the Codex / field-dispatch language.
- Do not animate or decorate over attack/defense strokes, objective labels, contact feedback or READY controls.
- Reduced-motion and sound-off use must remain clear.

## Monetization boundary

The event is free to participate in. The premium collection is optional and cosmetic only.

Acceptable paid content: event banner, heraldic emblem, profile insignia, purely decorative victory treatment.

Not acceptable: extra attack/defense orders, extra deployment budget, speed, damage, health, guard strength, hidden information, match rewards, exclusive access to a competitive mode, paid event progression boosts, or random paid drops.

Do not sell a time-limited paid currency. Clearly disclose product contents, price, permanence, refund policy and platform terms before checkout.

## Measurement

Measure:
- event notice views and challenge starts;
- eligible matches started and completed;
- unique participating players;
- challenge completion rate;
- community milestone progress;
- return matches after the event;
- cosmetic product views, checkout starts, verified purchases and refunds;
- support requests and player sentiment.

Do not treat longer sessions, more queueing, or more spending as success by themselves. A successful event should increase voluntary participation and return play without harming match completion or competitive fairness.

## Acceptance checklist

- Event dates, challenge and rewards are disclosed before participation.
- Campaign, Quick Play, Sandbox and Army remain accessible.
- No combat resolution, reward table, matchmaking or hidden-information rules change.
- Free participation never requires purchase.
- Premium items are cosmetic, accurately described and permanently owned if sold as permanent.
- Event participation and any one-time reward are server-authoritative and duplicate-safe.
- The event can end cleanly without deleting player-owned content.
- Map contrast, strokes and order feedback remain readable on a 390px phone in portrait and landscape.
- Reduced-motion and sound-off experiences remain understandable.
- If live aggregate data is not available, progress is manually verified and labelled as such.

## Operational caution

Do not build a generic live-ops platform to run the first event. Start with a manually scheduled, bounded event and a small number of verified data points. Automate only after the event proves valuable and the current service has reliable monitoring, rollback and support procedures.

## Handoff

After 1.0 and the Field Sandbox mode are stable, Claude and the art/design team can create a static event-menu/map preview. Runtime work should be a separate, owner-approved task. Do not introduce event code into combat resolution or the payment flow as part of this proposal.
