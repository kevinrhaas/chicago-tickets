---
id: T-4072
title: Interiors: interior light from a probe grid, lamps and reflection probes
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2792
claimed_by: null
blocked_on: the owner lifting the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T23:47:29Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: interior light from a probe grid, lamps and reflection probes.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4067. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

A LightProbeGrid baked over a few frames at load; gas jets or oil lamps by room kind; one box-projected reflection probe per room; one tone mapper and LUT shared with the street.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- No clipped blacks or blown windows at the critic anchors.
- Bake time measured on the phone profile.
