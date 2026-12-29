# Contact, target lock, and interception — game design draft

**Status:** proposal only. Nothing in this document is implemented or loaded by the game. This is a design handoff for review after the current stabilization and full-match test.

## Design goal

Make unit-to-unit intent easier to express without turning Ink Skirmish into a high-click RTS or weakening fog of war. A player should be able to communicate “engage that visible unit” or “cut off its route” using the existing attack order, while the battlefield still makes uncertainty legible.

## Preserve the existing command economy

- Keep the current one attack order and one defense order per player.
- Keep redrawing an order as replacement, not an extra stored command.
- Do not add a third command slot or increase the number of strokes.
- A target selection is metadata for the attack order, not an independent order.
- Do not change capture strength, base health, base damage, movement speed, or reward eligibility as part of this UX proposal.

## Three information states

| State | What the player sees | What the client must not reveal |
|---|---|---|
| Visible | The ordinary enemy token and its currently visible presentation | Nothing beyond what the current visibility rules permit |
| Contact | A brief, coarse contact cue that says an enemy is nearby | Exact coordinates, identity, unit type, health, order, or direction unless existing rules already reveal them |
| No contact | No enemy cue | Any stale hidden position presented as current information |

Contact is presence-only. It should not become a disguised wallhack or a persistent trail. Drawing a stroke must not reveal a hidden unit; contact can only be emitted from authoritative match state using the game's existing movement and visibility rules.

## Targeting vocabulary

- **Lock:** select an enemy token only while that token is visible under the existing visibility rules. The selected token gets a clear, small target ring.
- **Hunt:** an attack intent against the selected visible target. It should remain an attack stroke, not a second movement command.
- **Intercept:** an attack intent aimed at a route or meeting point the player can justify from information currently visible to them. Do not derive or display a hidden enemy destination.
- **Contact:** if the target becomes hidden, replace the token with a presence-only cue when the server says contact exists. Do not keep painting the exact target position through fog.
- **Lost:** when contact ends, remove the cue. Do not show a false current location.

The UI labels should be short and mutually clear. Prefer a compact state label over a paragraph beside a moving unit.

## Interaction sketch

\`\`\`text
VISIBLE TARGET                 CONTACT ONLY
  [blue squad]                   [blue squad]
       \                              .
        \ HUNT                        .  CONTACT
         \                            (presence)
      [red target]                  [fogged area]

INTERCEPT
  [blue squad] -----> X
                    likely crossing point
                    (based only on visible information)
\`\`\`

The sketch is explanatory, not a map layout or a required art treatment.

## Server and client responsibilities

1. The server remains the authority for whether a target is visible, whether a contact cue is valid, and whether a submitted target reference is legal.
2. The client may render a lock ring or contact cue, but it must not infer hidden enemy positions from private state, animation timing, or stale coordinates.
3. A target reference must be rejected if it is stale, belongs to the same team, was never visible to that player when selected, or is otherwise invalid under the existing rules.
4. If a target disappears into fog, the UI must degrade to contact or no-contact; it must not preserve an exact target marker.
5. Existing order resolution remains authoritative. This proposal does not prescribe a new protocol shape or add a client-authored combat result.

## Pincer idea: deliberately deferred

A two-direction approach may be a useful future tactical read, but do not add a pincer damage bonus in this pass. First test whether the visible paths alone communicate the tactic. Any later mechanical bonus would need a precise server-side trigger, counterplay, non-stacking rules with links and existing effects, and balance simulation against random and trained opponents.

## Acceptance tests before implementation

- [ ] Existing attack/defense order limits remain unchanged.
- [ ] Locking is possible only for an enemy token currently visible to the player.
- [ ] A hidden target never leaves an exact visible marker or trail.
- [ ] Contact cues reveal presence only and disappear when authoritative contact ends.
- [ ] Forged, stale, friendly, or never-visible target references are rejected server-side.
- [ ] Hunt and Intercept never bypass existing movement, combat, or objective resolution.
- [ ] Reconnect, replay, bot matches, 2v2, and 5v5 preserve the same information boundary.
- [ ] Touch users can select, clear, and replace a target without obscuring ATTACK, DEFEND, or READY.
- [ ] A player can explain the difference between Visible, Contact, and Lost after one unaided match.
- [ ] Full-match simulation shows no unintended win-rate or owner-harm shift.

## Review questions for Claude

1. Which existing visibility/contact predicate can support presence-only Contact without duplicating fog logic?
2. Can a target reference be added to the existing attack order without changing the one-attack/one-defense contract?
3. What is the simplest touch interaction that avoids adding another persistent HUD panel?
4. Which scenarios can be proven in current server tests before a visual prototype is considered?
