---
id: T-4529
title: 1871 interiors — compare rooms to period references and prioritize realism fixes
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## Photographic review · 22 December 2026

[Read the 23 December handover](../1871-INTERIORS-HANDOVER.md) for the delivery record, proposed tickets, visitor routes, acceptance tests and room scores.

Start with the same views on [dev at b68fbe2409](https://github.com/kevinrhaas/chicago/tree/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/interiors). The earlier hotel review scored materials lowest (4.60/10). The Water Works, elevator, cottage and barn had the lowest group mean (3.24/10). Both reviews preceded later fixes. Verify each defect before assigning work.

### Priority order

1. **Surfaces.** Follow wood grain around chair seats and trim. Scale boards, plaster, marble, cloth and carpet to real dimensions. Break obvious repeats with wear at hands, feet and work areas. Compare the same surface close up and across the room.
2. **Light and shadow.** Preserve detail outside windows and in corners from daytime to gaslight. Check bounced colour, clipped sun, leaking ceilings and contact at legs and steps. Reuse T-4532’s comparison controls when available. Recheck all eight hotel flights after [#3175](https://github.com/kevinrhaas/chicago/pull/3175).
3. **Glass and metal.** Make panes, display cases, goblets and brass respond to a moving eye. Check the street behind glass, reflections and edge highlights against a backlit table.
4. **Geometry and scale.** Start with the elevator scales, machinery, ironwork and barn fittings (T-4093). Check bevels, joints, thickness and support against period evidence. Cover civic benches and rails (T-4090), church pews and altars (T-4092) next.
5. **Room identity.** Compare the hotel shops and offices (T-4088), guest floors (T-4089) and gallery (T-4087). Show a recognizable trade, period stock, work in progress and framed artwork. Check repeated arrangements, floating props and street objects crossing walls. Label reconstruction where evidence ends.
6. **People in motion.** Reuse T-4323 for feet, hats and changing light. Check believable scale, contact with seats and counters, and clear paths through doors.

### Acceptance and evidence

- [ ] Record fixed views for all 14 landmarks plus generated shops, homes and workplaces. Include each building’s weakest view. Use existing evidence for paused Lake Street (T-4075). Keep the engraving comparison in T-4086 and bank and store details in T-4091.
- [ ] Compare published mobile (390×780) and desktop (1280×800) frames at matched poses, times and settings. Save the build, reference, paired frames and a short moving route. Reuse `tools/shoot_landmark_interior_1871.mjs` and the [interior review protocol](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/docs/INTERIORS.md#judging-a-room-t-4061).
- [ ] An independent reviewer scores all eight axes. Report each building and viewport separately. Require mean ≥8/10 and every axis ≥7, with a specific fix below 8. Keep the phone draw, triangle, memory and frame limits. Record unresolved gaps after four rounds.

This epic collects the evidence and work list. Extend the linked tickets before creating more. Implementation priority remains with the owner.

## Progress note (2026-12-24, PR #3243): ten streams from the handover

Ten leftovers from `1871-INTERIORS-HANDOVER.md` were built in parallel and folded into one pull request. T-4086 and T-4091 carry their own notes. Before is on the left and after on the right.

**Sunbeams through windows** (the "flat daylight" leftover):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/sun1.png?raw=true" width="900">

**Churches: pew ends, pulpit screen, half-round lecture room, altars:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/chu1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/chu3.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/chu4.png?raw=true" width="900">

**Hotel public rooms show their trade:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/pub1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/pub3.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/pub5.png?raw=true" width="900">

**Hotel guest chambers differ (Sherman 203 and 210):**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/gst1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/gst3.png?raw=true" width="900">

**Court House and Chamber of Commerce:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/civ1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/civ4.png?raw=true" width="900">

**Water Works and Galena elevator:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/wrk1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/wrk3.png?raw=true" width="900">

**Surfaces (A2): boards no longer repeat across the grain:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/srf3.png?raw=true" width="900">

**Glass and metal (A4):**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/gls2.png?raw=true" width="900">

Still open from the handover after this round: boards repeat every two metres along their length; goblets read as grey cups and the looking glass as a pale plate; lamp shades take no finish; no rotunda under the Court House dome; Crosby's circles are straight, not a horseshoe. The full list is in the pull request.
