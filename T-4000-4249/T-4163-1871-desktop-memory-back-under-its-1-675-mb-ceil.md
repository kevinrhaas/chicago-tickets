---
id: T-4163
title: 1871 desktop memory back under its 1,675 MB ceiling, Light applied while running, a smaller minimap canvas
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
claimed_by: run 12/12/2026, 11:15:09 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-12T17:15:10.548Z
decision: null
decision_answer: null
---

1871 desktop memory back under its 1,675 MB ceiling, Light applied while running, a smaller minimap canvas.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **F1** 1871 desktop memory 1,798 to 1,860 MB against a 1,675 MB ceiling (red row on dev) (source: Merge thread 11 Dec, PR 2793)
- **F4** A desktop switched to Light while running keeps its Full-built 1871 city (source: PR 2678)
- **F5** The minimap's 57 MiB canvas is the biggest canvas left on a 1871 phone (source: PR 2723)

## Notes

The 1871 desktop memory row is red on dev (1,798 to 1,860 MB), and the interiors (T-4075 onward) cannot land under it. Never drop people, horses, carriages or wagons to get there (owner, 2026-11-10): lower resolution instead. Phone memory stays with T-4009.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).
