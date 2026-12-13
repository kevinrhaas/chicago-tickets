---
id: T-4077
title: Interiors: fake rooms behind every window of every building
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-13
pr: 2894
claimed_by: null
blocked_on: the owner lifting the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-13T15:41:48Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: fake rooms behind every window of every building.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4076. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

A fake-room shader on every window of every context and named building samples the room kind its plan puts there; lamps at night.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- No draw-call increase.
- The same room kind is seen outside and inside the slice.
