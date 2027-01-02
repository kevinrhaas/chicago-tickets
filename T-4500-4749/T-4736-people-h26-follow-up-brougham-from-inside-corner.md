---
id: T-4736
title: People H26 follow-up: brougham from inside: corners, lining and clear glass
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
claimed_by: thread Finish street realism for people and horses 1/2/2027, 5:11:06 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T14:20:29Z
claimed_run: null
claimed_at: 2027-01-02T11:11:07.562Z
decision: null
decision_answer: null
group: T-4726,T-4735,T-4736,T-4737,T-4740,T-4742,T-4956,T-4957
---

People H26 follow-up: brougham from inside: corners, lining and clear glass.

Split out of T-4311 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

H26 acceptance asks that cabin corners do not reveal exterior holes from the passenger's view; #3349 closed rays through the panels in Node only (390/4000 -> 0), and round 8 noted the interior showing the outside paint colour (#3354 added a drab lining).
#3413 put clear cab glass in cab-door.js but left it off by default (cab_inside.clear_glass) because it drew an orange reflection band over the street-side lights.
No inside view of the cab has been reviewed on pictures (T-3553 P7 is owned here).

**Acceptance:** passenger-view pictures inside the brougham show no exterior holes at the back corners, the lining in its own colour, and glass that can be turned on without a reflection band.

## Owner decisions · 2027-01-01

Kevin answered the four open people choices in the main chat on 2027-01-01 at 14:16 UTC, in his words: "Keep the glass, keel find brown and ok for now on all Others". Read as:
- Carriage back windows: keep the glass (no drawn blind).
- Carriage lining: keep the drab brown cloth.
- The 1812 private, Peck and Mahoney beside their period pictures: accepted for now, not as a final standard.
- Skin across ages and complexions: accepted for now, not as a final standard. He had not seen a skin picture set when he said this.
Faults already ticketed (for example the 1812 belts T-4729 and Peck's heels T-4744) stay open.

## Completion note, 2027-01-02

Done in https://github.com/kevinrhaas/chicago/pull/3592.

The view from the seat is clear: 31 of 5,000 sight lines were blocked by the lining and door, now none. The passenger sides were measured again with the new glass.

From the seat, after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4736/aa.png?raw=true" width="840">

From the street, after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4736/ab.png?raw=true" width="840">

Left: the cab floor is a little too shiny, and this was seen on a test page, not in the full 1904 town.
