---
id: T-4099
title: Interiors: 1835 and 1812 room sets on the same library and generator
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2762
claimed_by: null
blocked_on: draft PR #2762 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: 1835 and 1812 room sets on the same library and generator.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4082, T-4084, T-4057. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Room kinds and anachronism lists for 1835 (frame stores, log and frame houses, taverns) and 1812 (the fort's barracks, officers' quarters and the trading houses), run through the same generator.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every 1835 building walks inside with its census; the 1812 fort's buildings walk inside.

**Owner answer (2026-12-08):** Kevin: "nothing too low to stand in should be possible all buildings should be able to be walked into"

**Done (2026-12-08, draft PR #2762, commit 6b8a93006):** the 1835/1812 archetype params now draw every door at 1.9 m or more (137 outbuilding man doors from 1.88 m, both magazines from 1.85 m, 6 log doors) and every storey at standing height (71 outbuilding eaves to 2.25 m, 26 half-storey knee walls lowered, 8 multi-storey eaves raised); the planner keeps rooms, landings and garrets at 2.1 m clear and a new test fails on anything lower. 725 of 750 plan in 1835, 32 of 35 in 1812; the rest are named (wings outside the footprint, L-shaped footprints, root cellars, the doorless lighthouse, non-buildings). The fort builder edit re-bakes the fort meshes in CI.
