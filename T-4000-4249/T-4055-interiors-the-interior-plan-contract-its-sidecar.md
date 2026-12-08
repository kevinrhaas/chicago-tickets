---
id: T-4055
title: Interiors: the interior plan contract, its sidecar entry and the generated-interiors liberty
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2746
claimed_by: null
blocked_on: draft PR #2746 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
group: T-4055,T-4057
---

Interiors: the interior plan contract, its sidecar entry and the generated-interiors liberty.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** nothing — it can start now. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

A schema for an interior plan: rooms as polygons with floor level, height and ceiling form; portals with kind (doorway, archway, sliding doors, window, stair well, double-height void) and state; furnishing slots; lamps; and a grade and sources on every element. Era-aware from the start: a plan names its year and the room library it draws on, so 1812, 1835 and 1904 use the same contract. Add a GLB-CONTRACT addendum and liberty L-1871-interiors-generated (generated interiors are `reconstructed`).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- The schema is committed and validated by a node test run from check.sh.
- One hand-written plan of a three-storey commercial block passes it; three broken plans fail it with a clear message each.
- The liberty is recorded in docs/LIBERTIES.md.
- Nothing in the running town changes.
