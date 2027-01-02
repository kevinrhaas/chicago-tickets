---
id: T-4743
title: People H23 follow-up: Frances Glessner keeps her standing front silhouette when seated
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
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

People H23 follow-up: Frances Glessner keeps her standing front silhouette when seated.

Split out of T-3553 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Reviews rounds 10-13 (clothing/six-roles-seated): seated, Frances keeps her standing silhouette, with the seat box showing beside her skirt.
Tried: #3370 seat drape, #3395 lap lowered onto the thighs, #3404 pressed the drape flat (her points past the seat back 70 -> 10); John's coat and the coat tails now sit, hers does not.

**Acceptance:** clothing/six-roles-seated and a Mac render show Frances's skirt draped over the seat from the front and side, with no seat box visible beside it.

## Round 14 · 2027-01-01/02

#3559, merged into dev 2027-01-02 in batch PR #3577: human-skirt.js drapes a seated skirt over the seat's side edges; humans.js setPosture seat {reach, side}. Pictures (r14-cloth14b-3 vs dev r14-cloth14bdev-1), two independent reviews: no seat box shows in any of ten seated frames; side views much better; from the front the skirt widens into a bell below the knees. Not fixed: a squared block at her left side at seat height (seated, seated-above, frances-close, front-low), rectangular from behind (seated-back, frances-back-quarter). Small new marks: a black slit in Mary's apron in frances-side-close and a faint hatch on Frances's left drape in frances-close. John's jagged coat tails on the box are on dev too.

**Released 2027-01-01** (claim of run 1/1/2027, 7:24:51 AM CT): no reason given

## Round 15 · 2027-01-02

Draft PR #3585 (human-skirt.js SEAT_ROUND: the skirt rounds over the seat's edge and keeps 0.35 of its own widening), HELD, not merged. Runs 53285713150, 53312819992, 53316572108. The first version's full flare made the bell below the knees wider and flared Mary into a trapezoid; the rework removed that. Second independent review (REVIEW-2027-01-02-r15b.md) on the final version: box stays hidden; bell, left block, rectangular back, hatch and Mary's apron slit all about as on dev, so the PR gains nothing. Still open: squared block at her left side at seat height, rectangular from behind, bell below the knees, faint hatch (frances-close), Mary's apron slit (frances-side-close).

**Released 2027-01-02** (claim of run 1/2/2027, 4:21:02 AM CT): no reason given
