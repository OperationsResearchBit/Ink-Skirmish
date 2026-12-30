# Personality School — six tutorial drills

**Status:** Design proposal; not runtime implementation  
**Owner boundary:** Design/specification only. Ship Claude owns runtime code, integration, and tests.  
**Related:** Issue #5, “Tutorial: show cautious vs bold units executing the same drawn route to the Bridge”; `quality/drafts/game/PERSONALITY-ENGAGEMENT-REVIEW.md`.

## Goal

Pair the six Drawing School drills with six Personality School drills. Drawing School teaches players how to express an order. Personality School teaches them how the strategy/behavior system can affect execution and outcomes.

The drills should be short, visual, and based on controlled comparisons. Where possible, hold the order, terrain, roster, and starting situation constant while changing only the behavior being taught.

## Important implementation boundary

This is a teaching-design proposal, not a claim that six independent soldier personalities currently exist. The current strategy review describes two player-level strategy records (`atk` and `def`) with leadership, aggression, independence, and support traits. It does not describe six persistent per-soldier personality profiles. The lesson labels below are behavioral contrasts for teaching; before implementation, map each contrast to an existing, observable, supported mechanic. Do not invent new combat effects or imply per-soldier persistence.

In particular, do not teach “Bold” as universally ignoring a Hold order. Preserve the player's marked destination and actual order semantics. If execution differs, use a temporary cue to explain the observed behavior.

## Six-drill curriculum

### 1. Cautious vs Bold — The Bridge

**Learning objective:** Separate the player's order from the unit's behavior.

- Give two comparable units the same clearly marked route and the same Hold-the-Bridge destination.
- Show the route endpoint and order marker anchored at the Bridge for both.
- If the implemented behavior genuinely differs, show the difference in execution without redrawing or extending the player's arrow.
- Use a brief contextual cue near the relevant path, such as “Cautious: holding cover” or “Bold: pushing through.” Only show a cue when the behavior is actually occurring; remove it when no longer useful.
- Explain that the cue describes execution, not a different player-drawn destination.

**Acceptance:** The player can identify the same order on both units and explain the visible execution difference. No cue may contradict the actual resolver.

### 2. Aggressive vs Patient — The Opening

**Learning objective:** Understand commitment and timing.

- Present the same visible opening to two comparable units.
- Compare earlier commitment with a more measured response only if the current system supports that distinction.
- Keep the objective and route legible; show the consequence of acting sooner or waiting.

**Acceptance:** The contrast is observable and accurately tied to a supported trait or rule. Do not imply a new initiative/timing mechanic if none exists.

### 3. Independent vs Cooperative — The Partnership

**Learning objective:** Understand the value and cost of acting alone versus coordinating.

- Give two units comparable objectives, one with a nearby supporting unit and one without.
- Teach the existing support/independence behavior through visible positioning or outcome feedback.
- Keep the comparison fair: make the available support relationship explicit.

**Acceptance:** The player can see what support changes and can describe the trade-off without being told that one style is always superior.

### 4. Steady vs Reactive — Under Pressure

**Learning objective:** Recognize how behavior responds when the situation changes.

- Start with equivalent orders and introduce the same enemy pressure to each comparison.
- Show only response differences supported by the current rules.
- Keep enemy presence, threat, and order state visible enough that the outcome is understandable.

**Acceptance:** The player can identify the triggering event and connect it to the response. Do not fabricate morale, suppression, or automatic retargeting behavior.

### 5. Opportunistic vs Disciplined — The Flank

**Learning objective:** Understand initiative versus commitment to the assigned plan.

- Present a visible flank opportunity while a unit has an existing route/objective.
- If the current game has a supported behavior distinction, compare exploiting the opportunity with maintaining the original plan.
- Keep the original player order visible so any divergence is attributable and understandable.

**Acceptance:** The player can distinguish an intentional behavior from a misdrawn route. Do not teach autonomous target selection unless it is implemented.

### 6. Experienced vs Unseasoned — The Test

**Learning objective:** Understand progression and learned behavior without confusing role progression with individual soldier progression.

- Compare a more experienced strategy record with a fresh one in an otherwise matched situation, only where progression creates an observable difference.
- Explain what is persistent and what is not.
- Do not depict six individually leveling soldiers unless and until that system exists.

**Acceptance:** The tutorial accurately identifies the scope of progression and does not imply per-soldier XP, wounds, or traits where the current implementation stores role-level strategy data.

## Shared presentation rules

1. **Controlled comparison:** Keep all non-target variables the same wherever practical.
2. **Order versus execution:** Preserve the player's drawn route and destination. Put explanations beside the execution, not in a way that makes the order look changed.
3. **Short-lived cues:** Use small, contextual labels only at the moment they explain a meaningful difference. Fade/remove them once the distinction is clear.
4. **Trade-offs, not grades:** Neither behavior should be presented as universally good or bad.
5. **Plain language:** Explain what the player sees, not internal trait names alone.
6. **No unsupported promises:** Every lesson must be checked against the current resolver and UI before it is implemented.
7. **Progression clarity:** Distinguish player-level offense/defense strategy progression from individual squad-character progression.

## Recommended sequence

1. The Bridge — order versus execution.
2. The Opening — timing and commitment.
3. The Partnership — support and independence.
4. Under Pressure — response to changing conditions.
5. The Flank — initiative and plan commitment.
6. The Test — experience and progression.

The Bridge should be the first lesson because it directly addresses the player feedback attached to issue #5: a player may interpret “Hold the Bridge” literally and redraw an apparently overlong arrow. The tutorial must teach the difference between the intended destination and any genuinely supported personality-driven execution.

## Ship handoff / implementation gate

Before runtime work:

- Inspect the current strategy trait calculations and actual match resolver on the target commit.
- Map each lesson to a real, observable behavior; remove or redesign any contrast without a supported mechanic.
- Verify whether the tutorial can stage controlled comparisons without changing ordinary match rules.
- Confirm the Bridge cue is triggered only by the real behavior and that the arrow endpoint remains the player's intended destination.
- Add tests for tutorial setup, cue visibility/lifetime, and unchanged ordinary order semantics.
- Keep all runtime changes and runtime tests with Ship Claude.

## Non-goals

- Creating six new personality archetypes.
- Adding per-soldier personality/XP persistence.
- Changing the meaning of Hold or any other order.
- Changing combat balance or resolver behavior as part of the tutorial specification.
- Treating illustrative labels (“Cautious,” “Bold,” “Patient,” etc.) as existing runtime enum values.
