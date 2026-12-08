---
id: T-4064
title: Interiors: plan generator, the program and the structural-bay placer for commercial_3
state: done
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2747
claimed_by: null
blocked_on: draft PR #2747 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:06Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
group: T-4062,T-4064,T-4065
---

Interiors: plan generator, the program and the structural-bay placer for commercial_3.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4055, T-4062. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

From a building's kit, footprint and storeys, choose its program (which rooms, how many) and place them on the structural-bay grid, seeded by building id so the same building always gets the same plan.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Node tests: same seed, same plan; every room inside the footprint; storey heights match the exterior.
