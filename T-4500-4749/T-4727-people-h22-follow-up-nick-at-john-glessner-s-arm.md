---
id: T-4727
title: People H22 follow-up: nick at John Glessner's armhole and a ragged shoulder outline when he turns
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

People H22 follow-up: nick at John Glessner's armhole and a ragged shoulder outline when he turns.

Split out of T-4308 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Seen in reviews rounds 10-13 (collars/john-turn-f00, f03, f05, f06) and confirmed real in the Mac check of 12/27 (shoulder and armhole seams look torn on a turn).
Tried: #3409 cut seam edges 437 -> 103; #3428 stopped the shoulder seams at the armhole; the nick at the armhole is still listed in round 13.
Also open from Node: his far-side neck clips up to 2.5 mm on a wide left turn (round 8); recheck the collar edge at the neck that looked jagged in round 9 (john-turn-f02, f04).

**Acceptance:** collars/john-turn-* frames and a Mac Metal render through a wide turn show a smooth shoulder outline and no nick at the armhole.

## Round 14 · 2027-01-01/02

Draft PR #3560 (claude/people-t4727-t4728-r14, head 29afe24be6), held by me, but merged into dev on 2027-01-02 by the batch PR #3577 (merge thread, on Kevin's ask). human-pits.js eases the outer sleeve in the sampled pose and takes armpit normals from the posed cloth; human-trim.js layStrap. Pictures (runs up to r14-h22r14b-1 vs 53145111678), two independent reviews: the jagged armhole notch is gone in john-turn-f01..f06, but a soft dark pocket remains at the front armhole; the black slits on top of the shoulder (f04-f06) and the step in the f05 outline are unchanged. Held because the same PR's strap change is not fixed and darkens a seam line (see T-4728).

**Released 2027-01-01** (claim of run 1/1/2027, 7:24:37 AM CT): no reason given

## Round 15 · 2027-01-02

PR #3593, in batch PR #3597. Node: seam-end slits 69 -> 25; armhole pocket unchanged (21.1/27.5 mm). Pictures (independent review REVIEW-2027-01-02-r15.md): armhole pocket (john-turn-f01..f04), shoulder-seam slits and f05 kink (f05, f06) NOT FIXED, identical to dev at review size.

Batch PR #3597 merged into dev 2027-01-02 (the seam-end slits 69 -> 25 in Node; not visible on pictures). Released, not fixed.

**Released 2027-01-02** (claim of run 1/2/2027, 4:20:47 AM CT): no reason given
