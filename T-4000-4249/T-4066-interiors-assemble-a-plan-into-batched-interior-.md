---
id: T-4066
title: Interiors: assemble a plan into batched interior meshes in a worker
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2769
claimed_by: null
blocked_on: draft PR #2769 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: assemble a plan into batched interior meshes in a worker.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4063, T-4065. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Build a plan into one BatchedMesh per material class in a worker, using the interior kit.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- The slice building assembles off the main thread within the I02 budget.
- Draw calls counted and reported.
