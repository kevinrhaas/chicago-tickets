---
id: T-4720
title: 1933 fair walks: other ground surfaces still flip against the walks (bridge feet, flower beds, pageant apron, rail track bed, south-side sidewalks)
state: done
epic: RENDERING
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-28
pr: 3459
claimed_by: run 12/28/2026, 9:53:20 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T01:37:43Z
claimed_run: null
claimed_at: 2026-12-28T15:53:21.699Z
decision: null
decision_answer: null
---

Found while fixing T-4719 (owner iPad, dev, 2026-12-28). T-4719's Node measure of 1933 fair ground pieces that sit within a few cm of the fair walks and can swap with them in the depth test still finds about 679 m² after its fix (down from 728). The places it names:
- bridge feet where the walks cross the lagoons
- flower beds beside the walks
- the pageant stage apron
- the rail display's track bed (about 19 m²)
- a few pavilion aprons
- south-side sidewalks laid over yards (about 12,622 m² counted by the wider sweep; check which of these are actually visible from the walks)

None of these were in the owner's screenshots. Each needs a picture on dev from a walking camera before it is fixed, so only the ones that really show through get changed.

**Acceptance:** walking each named place on the build server's review job at 1933, no second surface shows through the walk in any frame, and tools/test_fair_walk_showthrough_t4719.mjs's flip area falls to the places judged out of sight, with its gate lowered to match.

## Burlington walk edge, 28 December 2026

On dev at 2695ad810f, the patch across the path in T-4719 is gone. A separate small triangular slab still projects into the grass just outside the right brick edging as you face the locomotives. Check the apron outline against the curved walk at that edge. The projection stays in place in these two frames. They do not establish a depth-order fault.

Light renderer, July 1 at 10:30 a.m., eye 1.65 m, bearing 207°, vertical field of view 60°. Local east and north coordinates in metres.

- [Approach from 2523.50, −5818.10](../evidence/T-4720/train.jpg)
- [Closer from 2522.30, −5820.47](../evidence/T-4720/trainNear.jpg)

When reviewing the rail display, check for paving sticking past the brick edge as well as surfaces showing through it. Keep the continuous tan path and the apron beneath the locomotive steps.

## Matched walking review, 29 December 2026

[Earlier run](https://github.com/kevinrhaas/chicago/actions/runs/52423411186) and [revised run](https://github.com/kevinrhaas/chicago/actions/runs/52423430466) recorded two views 2 m apart at 16 sites in both tiers. The Science Bridge approach now shows the plank deck instead of the approach pavement. At Electrical the grey stripe and exposed grass through the path have gone. The Burlington projection and the two Lakeside breaks are corrected. [Review, coordinates and measurement limits](https://github.com/kevinrhaas/chicago/blob/96ebbc267032abfbfbc551d40ae439d663cdae97/chicago/4d/docs/RESEARCH/worlds-fairs/1933/WALK-EDGES.md).

Separate South Side finding for the next parcel pass. In the revised run, see materials/t4720-side-full-f00 and f01. Start at E 1423.5, N −4100 facing north. The ground layers hold their order, but a yard fence crosses the sidewalk and blocks the second view. Check the right of way against the parcel trace before altering either edge. The fence remains in this PR.
