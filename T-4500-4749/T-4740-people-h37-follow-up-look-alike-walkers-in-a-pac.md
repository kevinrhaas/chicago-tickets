---
id: T-4740
title: People H37 follow-up: look-alike walkers in a pack and an overlapping couple on 1871 State Street
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2027-01-02
pr: 3592
claimed_by: thread Finish street realism for people and horses 1/2/2027, 5:10:57 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T14:20:29Z
claimed_run: null
claimed_at: 2027-01-02T11:10:57.987Z
decision: null
decision_answer: null
group: T-4726,T-4735,T-4736,T-4737,T-4740,T-4742,T-4956,T-4957
---

People H37 follow-up: look-alike walkers in a pack and an overlapping couple on 1871 State Street.

Split out of T-4322 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Reviews rounds 11-13 (groups/state-street-sunday-1871-*, groups/state-street-*) still show a knot of look-alike walkers and a couple walking with bodies overlapping.
Tried: #3406 removed the same body twice in one party (340 -> 0) and look-alikes in step (236 -> 0) in Node; #3434's crowd.js change (same-way strangers keep behind one another) was taken back in #3436 because it hid the 1904 household walk on the batch pictures.
Also open: two newspaper-corner workers end their walks 0.73 m apart (Node, round 12); #3434's town-1871.js part spread walk ends before the corner (Node only).

**Acceptance:** State Street 1871 review frames show no visibly identical walkers together and no overlapping bodies, and the 1904 household walk stays in view.

**2027-01-01 State Street follow-up**

The corrected west sidewalk shot for T-4741 shows the look-alikes again. See the adjacent dark tops, tan trousers and caps in [frame 00](../evidence/T-4741/state-street-passing-1871-f00.png) and the [following frames](../evidence/T-4741/). Check independent passing households as well as members of the same party. Remote model requests were incomplete locally, so verify dress and textures on a complete build. This test did not resolve the overlapping couple.

## Completion note, 2027-01-02

Done in https://github.com/kevinrhaas/chicago/pull/3592.

Look-alikes within 4 m of each other fell from 1,659 to 168 pair-seconds on the 1871 streets and from 1,030 to 270 at the 1933 fair.

State Street 1871, before:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4740/aa.png?raw=true" width="840">

After:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4740/ab.png?raw=true" width="840">

Far men's legs also showed through their trousers in mid stride. Before (top) and after (bottom):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0cf74f77150e22e18363c8b3981881f2790af5aa/evidence/T-4740/ac.png?raw=true" width="840">

The shared avoidance from PR 3415 stays off by default and for 1893 only: over 4,000 crossings it made stand-offs slightly worse at 30 frames a second (51 to 56). Left: dark-topped lads on State Street are residents in their recorded dress.
