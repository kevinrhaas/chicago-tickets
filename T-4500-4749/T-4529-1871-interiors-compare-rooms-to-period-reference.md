---
id: T-4529
title: 1871 interiors — compare rooms to period references and prioritize realism fixes
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: run 12/24/2026, 6:15:35 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-25T00:15:36.857Z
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

## Progress, 2026-12-25: board lengths and screened sunbeams (PR 3260)

Two leftovers of the ten streams are taken up in kevinrhaas/chicago#3260. Before on the left, after on the right.

**Floor boards cut to lengths.** A board ran the whole room and the scan came round on it every two metres. A plain floor's boards are now cut to lengths of 1.2 to 2 m with a butt joint between, each with its own grain; walls, ceilings, furniture, parquet and carpeted floors keep their boards whole. The lengths are shorter than a period floor's because the scan holds two metres of any board (`L-1871-surfaces-interiors`).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/brd1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/brd2.png?raw=true" width="900">

**Sunbeams that no longer whiten a room.** Three windows' beams seen together turned the Chamber of Commerce's stair hall to milk. The beams are now part screened and grow from the glass, so they show against dark wood and shadow and stay soft over sunlit plaster.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/sun1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/sun2.png?raw=true" width="900">

**On the phone (390 x 780):**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/sun1p.png?raw=true" width="560">

Still listed, not started: no rotunda in the Chamber; boxy barber chairs, grey goblets and pale looking glasses in the hotels; millinery where Emerson sold hats; a street tree inside St. Michael's east aisle.

## Progress, 2026-12-25: indoor white balance, glass goblets, Emerson's hat shop (PR 3263)

Round three takes one item from each of three priorities above, in kevinrhaas/chicago#3263. Before on the left, after on the right.

**Light and shadow: the eye's white balance.** A room lit only by the sky has blue light, so its white plaster read lavender. The eye now answers a fifth of each room's colour of light, eased in as you walk; sky light stays cool and gaslight warm. A fuller answer turned the same plaster pink and was dropped.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2cd2f19a79c87c5c1c7839ece8d5094f4cd3d60c/evidence/r3/bal1.png?raw=true" width="900">

**Glass and metal: goblets that are glass.** Glass showed the floor under the table, so a goblet on a white cloth read as a brown cup; it now shows a pale stand lit as the glass is. The goblets at each place were painted cups and are now glass with a foot and an open bowl.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2cd2f19a79c87c5c1c7839ece8d5094f4cd3d60c/evidence/r3/gls1.png?raw=true" width="900">

**Room identity: Emerson's is a hat shop.** Emerson sold hats and caps (Edwards' 1871 directory); his room in the Tremont was a milliner's workroom. It is now a hatter's sales room with a counter, a show case, hat stands, a looking glass and an open shop window.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2cd2f19a79c87c5c1c7839ece8d5094f4cd3d60c/evidence/r3/hat1.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2cd2f19a79c87c5c1c7839ece8d5094f4cd3d60c/evidence/r3/hat2.png?raw=true" width="900">

**On the phone (390 x 780):**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2cd2f19a79c87c5c1c7839ece8d5094f4cd3d60c/evidence/r3/hat1p.png?raw=true" width="560">

Still listed, not started: hotel plates read grey on the cloth and the goblets are grey rather than bright; no rotunda in the Chamber; boxy barber chairs and pale looking glasses in the hotels; Crosby's paired box columns and level parquet; a street tree inside St. Michael's east aisle.
