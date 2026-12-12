---
id: T-4164
title: No freezes on long trips and first loads: route planning off the frame, weak-PC 1871 load stalls, jaunt starts and 1812 group set-offs
state: claimed
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: null
pr: null
claimed_by: run 12/12/2026, 10:05:45 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-12T16:05:46.070Z
decision: null
decision_answer: null
---

No freezes on long trips and first loads: route planning off the frame, weak-PC 1871 load stalls, jaunt starts and 1812 group set-offs.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **F2** Route-planning freezes on long trips: 1871 Go to 1 to 3.4 s, 1812 ~3 km walks 2.4 to 2.8 s, far Follow 1.5 to 2.8 s (source: PRs 2545, 2585, 2490)
- **F3** Weak-PC 1871 load: one 3.5 to 3.9 s stall, storefront stalls 1.8 to 2.5 s, first-frame shader links 2 to 3.5 s; first 1835/1812 jaunt on a fresh browser ~5 s (source: PRs 2839, 2490)
- **F6** Jaunt route window: one hitch when a jaunt starts; phone walks over ~1.9 km are flown, not walked (source: PR 2285)
- **F7** 1812 groups setting off together plan in one frame: a 0.7 to 1.0 s hitch about once a minute (source: PR 2227)

## Notes

Measure on the Bill-class PC recipe (UHD 630, the 32-bit browser check) before and after. Route planning sliced across frames or moved to a worker; a phone jaunt walk over ~1.9 km is walked, not flown.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).
