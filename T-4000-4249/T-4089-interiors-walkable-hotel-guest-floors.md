---
id: T-4089
title: Interiors: walkable hotel guest floors
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-19
pr: 3050
claimed_by: run 12/18/2026, 7:13:36 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-19T18:38:38Z
claimed_run: null
claimed_at: 2026-12-19T01:13:37.000Z
decision: null
decision_answer: null
---

Interiors: walkable hotel guest floors.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4088, T-4078. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Generated guest floors for the three hotels: corridors, guest rooms and stairs, walkable (owner, 2026-12-07).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every guest floor walks cleanly within the I02 budget.

## Completion note (2026-12-19, PR #3050)

The Sherman House and the Tremont House each have a guest floor you can walk. The Palmer House keeps the one drawn on 2026-12-17.
- **Sherman House.** Climb the flight at the west end of the grand hall to a stair hall off the Clark Street corridor. There are 24 chambers, one to each window along Clark and Randolph. A corridor runs behind each range, and the two corridors meet at the corner.
- **Tremont House.** Climb the flight on the west side of the exchange to the Dearborn Street corridor. There are 17 chambers, one to each pair of windows along Dearborn and Lake.
- **The rooms.** Each chamber has a bedstead, bureau, washstand, wardrobe, rocker and chair. Chambers are carpeted, with the house's paper over a walnut dado. Corridors and stair halls are boarded and papered, with a settle and a hall table. The guest rooms in all three hotels now share that paper and dado.

The plan is laid from each hotel's own street windows by `interiors/lib/hotel-guest-floor.mjs`. No plan of either hotel's chamber floors survives here, so the partitions, corridors, room numbers and furniture are reconstructed (L-1871-hotel-guest-floors-4089). The landmark walk test reaches every room in all three hotels within the phone's 60-draw ceiling.

**Critic pass:** an independent reviewer graded the first pictures 4.1 of 10 (Sherman 3.9, Tremont 4.3). It marked them down for bare chambers, unpapered walls and marble in the corridors (chicago-evidence evidence/T-4089/critic-scores-round1.json). One review round followed:
- carpet, paper and dado in the chambers
- a fuller set of furniture
- boards and paper in the corridors and stair halls
- a settle and a hall table in each corridor

There was no re-grade. The leftovers are listed in the PR:
- room numbers on the doors
- curtains over the blinds
- chamber globes that read unlit
- no runner showing in the corridors
- a low bedstead headboard

| Before: no way up | After |
| --- | --- |
| ![Sherman grand hall before](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/before/grand_hall.png) | ![Sherman Clark Street corridor](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/sh-corridor.png) |
| ![Tremont exchange before](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/before/exchange.png) | ![Tremont Dearborn Street corridor](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/tr-corridor.png) |

![A Sherman House chamber](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/sh-chamber.png)
![A Tremont House chamber](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/tr-chamber.png)
![Sherman stair hall](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/sh-stair_hall.png)
![Tremont stair hall](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/tr-stair_hall.png)
![Sherman Randolph Street corridor](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after/sh-side_corridor.png)

| Phone: Sherman chamber | Phone: Tremont chamber |
| --- | --- |
| ![Sherman chamber, phone](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after-phone/sh-chamber.png) | ![Tremont chamber, phone](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/after-phone/tr-chamber.png) |

**Kevin's leftovers round (2026-12-19), PR 3050:** four of the five leftovers are fixed. Every hotel's chamber doors carry a black plate with gilt numbers, over the door where the corridor is tall enough (Sherman) and beside it where it is not (Tremont), and each chamber's door stands open, folded against the wall. Chamber windows have crimson drapes over the blinds, with a valance. Chamber and corridor gas is lit by day, as a hotel kept it. Chambers have a carved walnut bedstead with a tall headboard and crest. The corridor runner is still not drawn.

| Sherman corridor: numbered doors | Tremont corridor: numbers beside the doors |
| --- | --- |
| ![Sherman numbered doors](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers/sh-doors.png) | ![Tremont numbered doors](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers/tr-doors.png) |
| ![Sherman chamber: drapes, lit globe](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers/sh-chamber.png) | ![Tremont chamber: drapes, lit globe](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers/tr-chamber.png) |
| ![Sherman chamber: carved bedstead](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers/sh-chamber_back.png) | ![Tremont chamber: carved bedstead](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers/tr-chamber_back.png) |

| Phone: Sherman chamber | Phone: Tremont corridor |
| --- | --- |
| ![Sherman chamber, phone](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers-phone/sh-chamber.png) | ![Tremont corridor, phone](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/leftovers-phone/tr-corridor.png) |

**Corridor runner (Kevin 2026-12-19, "Keep going"), PR 3050:** the last leftover is done. Every guest corridor now has a 0.9 m runner of the chambers' carpet down the middle. Where one corridor turns off another, the runner turns with it.

| Sherman corridor | Tremont corridor | Phone: Sherman, round the corner |
| --- | --- | --- |
| ![Sherman runner](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/runner/sh-runner_doors.png) | ![Tremont runner](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/runner/tr-runner_doors.png) | ![Sherman runner, phone](https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/claude/project-thread-ia8hyp/evidence/T-4089/runner-phone/sh-runner_turn.png) |
