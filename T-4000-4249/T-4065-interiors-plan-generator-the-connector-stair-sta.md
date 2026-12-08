---
id: T-4065
title: Interiors: plan generator, the connector, stair stack and validator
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

Interiors: plan generator, the connector, stair stack and validator.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4064. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Connect rooms with portals, stack stairs with real headroom and landings, match every exterior door and window with an opening inside, and reject and reseed a plan that fails.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every room reachable from the street door.
- Stairs keep headroom and land on a floor.
- Every exterior opening matched inside.
- Failure rate reported over every commercial_3 building.
