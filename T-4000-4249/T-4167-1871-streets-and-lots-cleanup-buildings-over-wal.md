---
id: T-4167
title: 1871 streets and lots cleanup: buildings over walks, hedges at churches, Pine St, coplanar roofs, Water Works ground, street numbers, alarm boxes, car barns
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-13
pr: 2883
claimed_by: run 12/12/2026, 10:05:57 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T23:14:35Z
claimed_run: null
claimed_at: 2026-12-12T16:05:58.036Z
decision: null
decision_answer: null
---

1871 streets and lots cleanup: buildings over walks, hedges at churches, Pine St, coplanar roofs, Water Works ground, street numbers, alarm boxes, car barns.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **W7** About 77 named structures still overlap a walk or road by footprint (source: PR 2809)
- **W8** Hedges only on house lots, none at churches or institutions (source: PR 2809)
- **W17** Pine St runs through the McCormick works; lake-edge fill steps; plank-walk corner overlaps (source: PR 2615)
- **W19** 1871 street numbers only on the 71 block faces round the jaunt stops (source: PR 2655)
- **W20** 92 fire-alarm stations unplaced (outside the drawn grid) (source: PR 2423)
- **W21** Two merged roofs coplanar at State and Madison; pale protection pier under the State St bridge (source: PRs 2718, 2851)
- **W23** Water Works ground still lawn; yard ground in boxes, not lot by lot (source: PR 2469)
- **W24** Horse-railway car barns and stables on unnumbered streets unplaced (no source) (source: PR 2696)

## Notes

W7's overlaps follow the filler-overlap rule (fillers never inside a landmark or each other). W24 had no source for the car barns' places: search again; if none, write why they stay unplaced.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Completion (PR #2883)

Each picture is dev (left) beside this PR (right), a desktop render of the published site.

**W7, named buildings on walks and roads.** 75 named 1871 buildings are back on their building lines (tools/seat_1871_structures_off_streets.py, checked in the gate). Three are refused in writing: the Rock Island depot laps Van Buren's walk by 0.7 m because its train house runs the whole block, and Moseley School and the Protestant Orphan Asylum stand where the plan draws Michigan Avenue twice.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/sherman-house.jpg?raw=true" width="860">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/holy-family-church.jpg?raw=true" width="860">

**W8, hedges only on house lots.** The street fronts of 51 churches, schools and institutions now have hedges, about 1,066 m in all.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/st-james-episcopal-hedge.jpg?raw=true" width="860">

**W17, Pine Street through the McCormick works.** Pine Street now ends at North Water Street. No lake-edge fill steps showed in the before pictures. The plank-walk corners are decals with no doubled ground (test_ground_overlaps passes), so neither was changed.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/pine-north-water.jpg?raw=true" width="860">

**W19, street numbers.** street_numbering.json covers 341 streets: 12 numbered from directory anchors, 2 from an anchored origin and 327 at the period rate. The THEN line now gives an address on every 1871 street, reading "about N Street" where only the rate is known (L-1871-street-numbering-4167).

**W20, fire-alarm stations.** 114 boxes are placed, up from 56 on dev. The 67 still unplaced each have their reason written.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/alarm-box-8.jpg?raw=true" width="860">

**W21, roofs at State and Madison, and the pale pier.** The coplanar roofs were the St. James Hotel's wing lying over its own State Street row, so the wing is now 10.5 m deep instead of 24 m. The pale pentagon under the State Street bridge is the protection pier, which is now drawn in dark timber.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/st-james-hotel-roofs.jpg?raw=true" width="860">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/state-bridge-pier.jpg?raw=true" width="860">

**W23, Water Works lawn and yard ground in boxes.** This was already done on dev by T-3870, and the pictures match.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/water-works-ground.jpg?raw=true" width="860">

**W24, horse-railway car barns.** Two are built. The Chicago City Railway's barn is at State and Twentieth (Andreas v.2 p.695), and the West Division Railway's barn is on West Madison at the city limits (Edwards, alarm box 264). The North Chicago barn and the South Side car shop are not placed because no source found gives their ground (L-1871-horse-car-barns-4167).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/city-railway-barn.jpg?raw=true" width="860">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c8e415728116283c41159aa54569a092cff90af8/evidence/T-4167/west-division-barn.jpg?raw=true" width="860">

**Leftovers (not filed):** Moseley School and the orphan asylum wait on the doubled Michigan Avenue. 67 alarm stations stay unplaced. Trimming the St. James wing leaves a small light court. The town's houses were laid again, so some drawn directory residents changed, and Dr. Dunne at 105 W. Adams is no longer drawn. The visitor's 1871 lady's outfit now follows its town record, which is a navy silk dress.
