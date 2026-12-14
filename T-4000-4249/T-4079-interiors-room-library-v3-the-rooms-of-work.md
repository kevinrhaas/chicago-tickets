---
id: T-4079
title: Interiors: room library v3, the rooms of work
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-12
pr: 2895
claimed_by: null
blocked_on: the owner lifting the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-13T03:45:15Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: room library v3, the rooms of work.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4075. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Stable stalls, carriage floor, harness room, hay loft, warehouse bay with hoist, factory floor with line shafting, forge and boiler room.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Each kind sourced and rendered standalone.

## Completion (PR #2895, 2026-12-14)

Built in PR #2895 (merged to dev): stable, livery, smithy and workshop schemes now plan their rooms of work, each furnished from the period kit with its sources (`interiors/library/rooms-1871.json`, `interiors/furniture/period-kit.json`): stable floor (stalls, mangers, feed bins), carriage floor (carriage, trough), harness room (pegs, saddle rack, bench, stove), hay loft under the roof (hay, pitchfork, chute), warehouse hoist floor (crab and tackle), factory floor (lathes under line shafting), forge floor (forge on its brick hearth, anvil, coal bin, tool rack) and boiler room (boiler and engine on brick). Gate test: `tools/test_interiors_work_rooms.mjs`.

Each kind rendered standalone (`tools/interior_room_shots.mjs`, the page's own interior code in a bare scene, 11:00, the same stand before and after; "before" is dev just ahead of PR #2895, where these buildings got plain shop rooms).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/boiler-room.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/carriage-floor.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/factory-floor.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/forge-floor.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/hay-loft.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/hoist-floor.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/stable-floor.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/35d86a2dbc6f07bbe9a718d3ba5b26be12085297/evidence/T-4079/tack-room.png?raw=true" width="960">

**Left as built:** the hay is one plain mound and the hoist crab is small beside the doors; no horses stand in the stalls (people and animals inside are T-4094's).
