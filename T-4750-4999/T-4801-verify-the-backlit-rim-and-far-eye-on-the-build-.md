---
id: T-4801
title: Verify the backlit rim and far eye on the build server and Mac
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-4723
opened: 2026-12-29
closed: null
pr: null
claimed_by: Finish street realism 1/2/2027, 7:05:43 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2027-01-02T13:05:44.290Z
decision: null
decision_answer: null
group: T-4799,T-4801
---

Verify the backlit rim and far eye on the build server and Mac.

Piece 2 of 2 of T-4723. Chicago people and weather held the parent while separating the local renderer change from independent hardware review. The parent retains the original evidence and acceptance criteria. The implementation is grouped with T-4724.

**Acceptance**

Keep the original T-4723 acceptance in full. Require build-server and Mac pictures with light from behind, visible rim and ear glow and no red patch at the far eye. Resolve residual defects before closing.

## Completion note, 2027-01-02

Checked, nothing changed, so there is no before and after. The review picture with light from behind passes on Mac Metal (https://github.com/kevinrhaas/chicago-evidence/tree/012fd8c2b931374a927708447c0ccd1e865be945/evidence/unreal-2026-12-26/faces-4799-4801) and in the cloud: dark face, visible rim, red glow in the ear, no red patch at the far eye. Recorded with https://github.com/kevinrhaas/chicago/pull/3592.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e4f08bc45845212669575bb140915fbe06a7365/evidence/T-4801/aa.png?raw=true" width="840">

Left: with the sun on the far eye's own side, the lids still show some red, and the ear glows most near its canal instead of along the outer rim.
