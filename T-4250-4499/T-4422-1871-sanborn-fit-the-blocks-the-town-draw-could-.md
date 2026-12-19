---
id: T-4422
title: 1871 Sanborn: fit the blocks the town draw could not line up (1,595 outlines, sheet 14 first)
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-18
closed: 2026-12-19
pr: 3060
claimed_by: project thread 12/18/2026, 5:37:08 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-19T15:50:45Z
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

## Completion (2026-12-19)

PR #3060 (stacked on #3046). Outlines in unfitted blocks: **2,240 → 401**; 251 of 281 block groups fitted (209 of 284 before). **Sheet 14 has none left.** No street was moved (owner, 2026-12-19: "Re-pin the sheets, streets stay").

- Sheets 9, 10 and 14 re-pinned from the 1870 map's lines to the drawn streets (today's centrelines), which sit 20-28 m apart south of Madison. Sheet 14: RMS 0.45 m. Sheet 9 draws its cross streets narrow, so only its Washington crossings hold it north-south; its Randolph and Madison crossings hold it east-west only (RMS 1.12 m, held-out 1.92 m).
- A block's correction is taken from the plain blocks of its sheet within 160 m.
- 26 blocks fitted with their front rows pushed back; their 58 outlines that land off the block are not drawn, each with its reason in drawn_1871.json. 8 blocks whose rows would leave their fronts bare stay unfitted.
- One hipped villa under 7.2 m wide (the police station, sheet 1) is drawn at the whole storeys below the sheet's half storey, so its rooms plan.
- Checks: check_city_1871 PASS (60,110 footprints); check_1871_buildings_off_ways 0 surface, 0 deck, 13 rail (dev's baseline); 4,938 of 4,938 drawn buildings plan their rooms; gate parts 1-8 green except the cloud-only T-2331; 1871 city smoke before/after, desktop and phone, identical PASS/FAIL lines, whole-city triangles +0.02-0.06%, every passing tier still passes. Liberty L-1871-sanborn-fit-4422.

Plans, before | after (blue = atlas outline as pinned, magenta = block not fitted)

Sheet 14, Monroe to Van Buren, Wells to Clark
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/98c01032f476eec15ff4eb862294eca5e43e07c3/evidence/T-4422/sheet14-plan.png" width="900">

Sheet 9, Lake to Monroe, Wells to Dearborn
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/98c01032f476eec15ff4eb862294eca5e43e07c3/evidence/T-4422/sheet9-plan.png" width="900">

South of Van Buren, Wells to LaSalle: fitted, these blocks now carry the atlas's small frame buildings and yards instead of generated brick blocks.
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/south-of-van-buren-plan.png" width="900">

In the app, before | after

Sheet 14 from the south, desktop
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/sheet14-desktop.jpg" width="900">

Sheet 14 from the south, phone
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/sheet14-mobile.jpg" width="500">

Over Adams Street toward the Court House, desktop
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/sheet14-adams-desktop.jpg" width="900">

Over Adams Street, phone
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/sheet14-adams-mobile.jpg" width="500">

Sheet 9 from the south, desktop
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/sheet9-desktop.jpg" width="900">

Sheet 9 from the south, phone
<img src="https://github.com/kevinrhaas/chicago-evidence/raw/044fa324a3a498701faee47b7e511594a1e901d3/evidence/T-4422/sheet9-mobile.jpg" width="500">

**Leftovers (listed, not filed):**
- 401 outlines in unfitted blocks: sheet 9 60 (59 in the Wells-LaSalle, Madison-Monroe block), 3 59, 24 52, 27 43, 5 42, 8 33, 21 31, 20 23, 11 21, 15 20, 29 7, 4 7, 10 1, 12 1, 17 1.
- context1871_core_0083_001_n_r06 (furniture shop): its L-shaped back store stands none of the furniture recipe; left out of the business sample.
- context1871_sanborn_s9_t0622: its garret flight beside the stair well in a 2.4 m hall cuts off the back rooms upstairs; left out of the ell sample.
