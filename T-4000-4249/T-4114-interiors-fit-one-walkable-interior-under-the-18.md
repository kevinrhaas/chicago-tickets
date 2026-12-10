---
id: T-4114
title: Interiors: fit one walkable interior under the 1871 phone memory ceiling
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-08
closed: 2026-12-09
pr: 2794
claimed_by: null
blocked_on: worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08: "Merge to dev when green"), never by the loop
needs_bake: false
closed_at: 2026-12-10T05:49:20Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: fit one walkable interior under the 1871 phone memory ceiling.

T-4056 (#2794) measured the Lake Street slice on CI (run 48193400156) at 390 x 780: control street stand 952.2 MiB after GC without interiors, 1,011.2 with ?interiors=1 at the street, 1,052.4 inside at most, against the phone ceiling of 925. Its model puts about three quarters of a building in the 0.05 m walk grid, and the kit textures at 14.0 MiB compressed but 56.0 MiB through the RGBA8 fallback.

Worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08); never by the loop. No existing ceiling is raised: that is the owner's call.

**Acceptance:** (state it before working: the definition of done, never weakened to pass)
- What one interior adds over the same stand without interiors, measured on the phone profile, is under T-4056's per-building and kit ceilings.
- Where the downtown street itself is over the phone ceiling without interiors, that overage is measured, named and filed, not hidden by the interior figures.
- T-4056's interior-memory gate green for the phone, or the remaining shortfall stated in numbers for the owner.
