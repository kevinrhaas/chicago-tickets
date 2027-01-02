---
id: T-4739
title: People H26 follow-up: the 1904 ridden horse floats above the road
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2027-01-02
pr: 3597
claimed_by: run 1/2/2027, 4:20:59 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T19:44:10Z
claimed_run: null
claimed_at: 2027-01-02T10:21:00.375Z
decision: null
decision_answer: null
---

People H26 follow-up: the 1904 ridden horse floats above the road.

Split out of T-4311 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Round 10 review (run 52060776579) saw the 1904 horse floating above the road and called it a horse fault, not a seating fault; no later note mentions it.
Recheck on current dev; if it belongs to a horse or transport ticket, move it there.

**Acceptance:** in the riders review shots the 1904 horse's hooves meet the road through its gait.

## Round 14 · 2027-01-01

In dev via #3551: saddle_horses.json / riding.js place every ridden horse's planted hooves on the ground; new test_saddle_hoof_ground.mjs. Node (1812/1835/1904): lowest hoof clear 2.3/9.3/0.8 -> 2.0/4.5/0.2 mm; 1904 hoof spots off the carriageway 276 -> 0. 1835's planted-hoof gap on uneven ground is still 37.5 mm. Pictures (run 53148716948): the reviewer could not judge, since the horse casts no contact shadow and the before frames already looked grounded. Needs a road-level side frame with a contact shadow before this can close.

**Released 2027-01-01** (claim of run 1/1/2027, 7:24:49 AM CT): no reason given

## Round 15 · 2027-01-02

PR #3594 (shots only), in batch PR #3597: the review shot tool's riders group now draws each ridden horse's hooves at road level from both sides, low, and alone from above, in 1812, 1835 and 1904, printing each hoof's gap to the drawn ground. Runs 53292785957, 53298085423, 53302857419, 53306177940 on unchanged dev 1962d787d1. Independent review (REVIEW-2027-01-02-r15.md): planted hooves meet the ground in 1904 (within 2.4 mm, the horse's shadow meets them), 1812 (within 4 mm) and 1835 (farmer within 1 cm); the worst 1835 cross-fall spot sinks one fore hoof up to ~3 cm, not visible at review size. The 1904 horse does cast a shadow; round 14's "no shadow" was street-tree shade. FIXED on pictures.
