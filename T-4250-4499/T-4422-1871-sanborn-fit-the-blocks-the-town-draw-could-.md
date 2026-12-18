---
id: T-4422
title: 1871 Sanborn: fit the blocks the town draw could not line up (1,595 outlines, sheet 14 first)
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-18
closed: null
pr: null
claimed_by: project thread 12/18/2026, 5:37:08 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-18T23:37:09.585Z
decision: null
decision_answer: null
---

1871 Sanborn: fit the blocks the town draw could not line up (1,595 outlines, sheet 14 first).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

The town draw (T-4183, generators/sanborn_draw_1871.py) leaves 73 of its 284 block-and-sheet groups unfitted: 1,595 outlines drawn as storeys and construction only, 561 of them on sheet 14. In most, the sheet's block runs longer than the drawn one, so its front rows overhang the street. The owner's rule from T-4183 stands: the street wins, and a building is fitted to its block face; nothing may come to stand on a street, walk, alley, rail, bridge approach or quay access.

- A block is judged again with its front rows pushed back off the ways they overhang (the push fitted blocks already get). It is fitted when the outlines that land on it are 90% on it, no more than a quarter of its outlines land off it, and its rows keep its street faces built about as far as the town draws them. Outlines that land off their block are not drawn and are listed with that reason in drawn_1871.json.
- Every changed building is drawn to its reading, or listed with a named reason.
- No building stands on a street, walk, alley, rail, bridge approach or quay access that dev doesn't already have (check_1871_buildings_off_ways, check_city_1871).
- The 1871 phone and desktop memory, triangle and frame gates are no worse than dev, and the 32-bit check passes.
- Before/after pictures in each changed area, desktop and phone, rendered in the PR body and in the completion note.
- The downstream 1871 files are regenerated.
- One review round, then ship. Leftovers are listed here, not filed.
