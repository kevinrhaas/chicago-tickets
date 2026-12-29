---
id: T-4668
title: Smooth branch and leaf transitions on Chicago trees and offer optional desktop high detail while retaining mobile models
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: run 12/27/2026, 10:04:25 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-27T16:04:27.245Z
decision: null
decision_answer: null
---

Smooth branch and leaf transitions on Chicago trees and offer optional desktop high detail while retaining mobile models.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

### Reproduction from the T-4752 city walk, December 29

On Mac Metal, Full, hold the clock at 10:30. Compare arrival against the same camera after a 35 m walk and return at Wooded Island (1893, E4522 N−11409.04 yaw 175°) and the Glessner arch (1904, E1366 N−3207.7 yaw 222.6°). Both return to exactly the same eye and ground heights. The tree shadows can differ. On the lower 35% of the captures, the proportion of pixels changing by over 24 in at least one RGB channel was 37.65% and 15.71%, respectively. Those are image differences, not a measurement of terrain displacement.

The diagnostic replay with the sun and shadow matrix fixed showed fading trees on return. Settling the fade reduced the difference. Resetting tree selection from outside the area restored the arrival image. Check the history of tree selection around each transition, including a continuous return and a jump back to the start. No reset or reduction of tree detail shipped with the walk.

### December 29 · Return shadows verified on [PR #3469](https://github.com/kevinrhaas/chicago/pull/3469)

The settled canopy now uses the final eye position. With the clock held the fade completes immediately. Repeated the two 35 m returns above on Mac Metal, Full, with the same sun and camera. In the lower 35% of each image the share of pixels changing by more than 24 levels in any RGB channel fell from 38.03% to zero on Wooded Island and from 32.62% to zero at the Glessner arch. Settled tree counts held at 3,625 and 3,687 respectively. The replay isolates the return defect. Changes from natural wind and light, broader moving leaf transitions and the desktop detail option are separate checks.
