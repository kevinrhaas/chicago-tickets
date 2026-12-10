---
id: T-4056
title: Interiors: price the memory, draw-call and triangle ceilings for one walkable interior
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-09
pr: 2794
claimed_by: null
blocked_on: the owner lifting the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-10T05:49:20Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: price the memory, draw-call and triangle ceilings for one walkable interior.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4055, T-4009. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Ceilings for the shared interior kit, one building's pack, draw calls and triangles inside, at each device tier, argued in numbers before any interior ships (T-1674). Starting proposal: one live interior plus one prefetched; shared kit at most 40 MiB on phone; one building at most 25 MiB; at most 60 draw calls inside.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Numbers argued in tools/memory_ceilings.json and RENDERING.md.
- A measured empty-interior reading at 390 x 780 and 1280 x 800.
- Waits on T-4009: the phone walk must be under its ceiling first.
