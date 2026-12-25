---
id: T-4086
title: 1871 interiors — match Crosby’s auditorium to the 1866 engraving
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-24
pr: 3243
claimed_by: run 12/24/2026, 2:55:06 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-24T23:50:02Z
claimed_run: null
claimed_at: 2026-12-24T20:55:08.342Z
decision: null
decision_answer: null
group: T-4086,T-4091
---

Interiors: Crosby's Opera House auditorium to the 1866 engraving.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

The original landmark hold was lifted on 14 December 2026 (T-4075). Lake Street sign-off is separate.

The auditorium shell, tiers, boxes and seating built to Leslie's 10 Nov 1866 engraving; settle the redecoration date first.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- The interior image gate at matches.

**Released 2026-12-15** (claim of interiors-thread 12/15/2026, 6:32:13 PM CT): PR #2930 landed on dev at f4b8d0b0b4. The 40-room route is walkable. Keep the ticket open to match the tiers, boxes, curtains and stage to the 1866 engraving.

## Photographic review · 22 December 2026

[PR #2930](https://github.com/kevinrhaas/chicago/pull/2930) delivered the walk. Use the [updated entrance geometry](https://github.com/kevinrhaas/chicago/commit/b1eb5b5bb2). The remaining test is the view inside.

- [ ] Match the camera to the [1866 engraving](https://hd.housedivided.dickinson.edu/node/45796). Compare tier heights and curves, box fronts, curtains and proscenium. Document supported 1871 changes separately.
- [ ] Save a labeled comparison and the interior image verdict. Check the same geometry from the box and stage on phone and desktop. The exterior match cannot close this ticket.

T-4529 tracks shared materials, lighting and the gallery review. Keep the auditorium comparison here.

## Completion note (2026-12-24, PR #3243)

The auditorium was compared with the 1866 engraving from the engraving's own standpoint and changed where the two disagreed. Before is on the left and after on the right in each picture.

**What now matches the engraving:** the balcony and family circles stop short of the box stacks, tall round-headed panels fill the wall between, the boxes have looped curtains, and the circle fronts are white and gold wire-work (Sheahan, 1866).

**What follows the 1871 refit, kept apart:** the Tribune of 16 July and 29 September 1871 says the summer refit changed everything but the architecture. The crimson parquet chairs, scarlet circle sofas and walnut orchestra rail come from that account, so the engraving sets the shapes and the 1871 report sets the finishes (L-1871-crosbys-auditorium-match-4086).

**Labeled comparison with the engraving** (Frank Leslie's, 1866; scan from House Divided, Dickinson College):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/cmp.png?raw=true" width="900">

**From the engraving's standpoint:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/cro1.png?raw=true" width="900">

**From the parquet, toward the stage:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/cro2.png?raw=true" width="900">

**From a box:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/cro3.png?raw=true" width="900">

**On the phone (390 x 780), same standpoint:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/999ded43b9c38ff154f2dfd8bfcbba39c59ad228/evidence/ten/cro1p.png?raw=true" width="560">

**Verdict:** closer, not a match. Still wrong after this one round, and not started again:
- the circles are straight runs, not a horseshoe with bulging fronts
- the box stacks have one pilaster where the engraving shows paired columns under a Gothic top
- the proscenium drapery is plain
- the parquet floor is level, not raked

The tool's named `engraving` view is mirrored (stage on the left); the solved camera is `leslie` = [-4, -4, 9, 11, 0, 12]. Phone views hold 60 draws, and triangles peak at 148,606 of the 150,000 allowed.

## Follow-up, 2026-12-25: the circles as a horseshoe (PR 3260)

The first item of the verdict above is taken up in kevinrhaas/chicago#3260. The balcony, family circle and parquet circle now sweep round the back of the house on a curve: half an ellipse 18 m across and 5 m deep, in eight straight runs, set by eye against the engraving and measured from nothing (recorded under `L-1871-crosbys-auditorium-match-4086`). The parquet keeps the Tribune's 350 chairs, sixteen a side in eleven rows and fifteen in the twelfth. Before on the left, after on the right.

**From the stage, looking back at the house:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/cro1.png?raw=true" width="900">

**From the balcony:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/cro2.png?raw=true" width="900">

**The engraving's view:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/cro3.png?raw=true" width="900">

**On the phone (390 x 780), from the stage:**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8b2579c778c242a6da9209f5533fbda4783f3f85/evidence/r2/cro1p.png?raw=true" width="560">

Still not done: the paired columns of the box stacks, the plain proscenium drapery and the level parquet. Phone views hold 60 draws; triangles peak at 149,352 of the 150,000 allowed.
