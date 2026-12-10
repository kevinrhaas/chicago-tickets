---
id: T-4116
title: Interiors: models for the furniture and dressing pieces
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-09
closed: 2026-12-10
pr: 2799
claimed_by: null
blocked_on: worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08), never by the loop
needs_bake: false
closed_at: 2026-12-10T06:01:30Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: models for the furniture and dressing pieces.

T-4075's sign-off run (#2793) found that none of the 147 furniture pieces T-4073 places has a model, so neither furniture nor dressing is drawn and the critic cannot score a furnished room.

Worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08); never by the loop. Nothing to prod. No existing memory ceiling is raised.

**Acceptance:** (state it before working: the definition of done, never weakened to pass)
- Every furniture and dressing piece kind that T-4073 and T-4074 place has a model, made in the repo (procedural or authored) or from a CC0 source with its record, dated to the scene years it serves.
- The pieces draw instanced from the shared kit, inside T-4056's kit and draw allowances.
- Each model is checked against a period reference (catalogue plate, photograph or museum piece) recorded with it.
