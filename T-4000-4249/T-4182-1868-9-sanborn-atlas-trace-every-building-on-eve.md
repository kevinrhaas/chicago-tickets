---
id: T-4182
title: 1868-9 Sanborn atlas: trace every building on every registered sheet, area by area
state: done
epic: PAPERS
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-13
closed: 2026-12-14
pr: 2926
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T06:04:45Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

1868-9 Sanborn atlas: trace every building on every registered sheet, area by area.

**After:** T-4181 (registrations).

Filed on the owner's word, 2026-12-13 (thread "Assess finishing the 1868-69 Sanborn tracing", decision card "File which Sanborn tickets into the 1871 band?": "All three (register, trace, draw)"). One of three, worked in order: T-4181 register, T-4182 trace, T-4183 draw. They extend T-4059 (#2766), T-4060 (#2768), T-4085 (#2784) and T-4113 (#2796) and redo none of them.

What dev had on 2026-12-13 (3cc9a921b): readings on sheets 9, 10 and 14 only (186 + 136 + 74 = 396 in `data/traces/sanborn_1868_9/readings.json`). They are not full tracings: T-4085 cast rays from each EXISTING 1871 building's centre to the nearest walls, so each reading is the main block round a building the town already draws. Buildings the sheet draws where the town has none, wings and L-shapes, lot widths, printed firm names (357 of 396 have no use) and street numbers were never read. T-4113 changed storeys and brick or frame on generated forms; no footprint changed. Sheets 3, 8, 11, 12 and 13 were fetched at 2000 px and not registered. Source record: `data/sources/sanborn_1868_9_chicago_insurance_map.json` (public domain; holder: "No known copyright restrictions. No known restrictions on use."). Scans are never committed; work from scratch copies and delete them, as T-4060/T-4085 did.

The survey is 1868-9, two to three years before October 1871: a reading is `inferred` for 1871, never `attested`; buildings raised or altered 1869-71 are checked against photographs, Edwards 1871 and newspaper notices, not overwritten.

## What to do

Trace every building the registered sheets draw, not only the ones the town already has, in one PR per area batch:
1. **Downtown**: 3, 8, 11, 12, plus a full re-read of 9, 10 and 14 (keep today's 396 ids stable where the outline is the same building).
2. **River and rail**: 4, 18, 19, 26, 27, 28 (river banks, elevators, warehouses, docks, mills) and the specials 29-30 (Michigan Southern station at Van Buren and Sherman, the 15th-16th St freight houses, railroad shops, the Elston Road hide and leather works).
3. **North and West Divisions**: 1, 2 (North Division west of Dearborn to about Chicago Av) and 5, 6, 7 (West Division river blocks).
4. **Strips and lumber**: 15, 16, 17 (State and Clark south to about 22nd) and 20-25 (lumber districts, at their own scale).

Per building: the whole outline (wings and L-shapes, not just the main block), storeys and construction as T-4085's rules read them, the printed name or firm (`use_label`), street numbers where printed, and illegible fields as null. Reconcile buildings that sit on two sheets, so each is one record. Keep `structures_1871` matching as today. The readings stay data: no exterior changes here.

Batches whose sheet T-4181 could not register wait for it and say so; they are not fitted by hand to the town.

**Unregistered sheets (owner, 2026-12-13: "Are you addressing this also? 11 sheets don't line up yet."):** register them here too, before their batch is traced: tie the State/Clark strips (15-19) to their registered neighbours where sheets overlap and add crossings from the 1870 Mitchell map where the town omits a street; register the lumber and river sheets (13 north_water, 21-25, 28) on Mitchell's streets, the river bank and the slips the town cuts; the depot grounds and specials (12, 29, 30) on the depot tracks and shore where they can be; any area still unplaced is named with its reason.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every registered sheet traced, each batch reporting traced, illegible, matched and unmatched counts; every unregistered sheet named with its reason.
- `register_sanborn_1868_9.py --check`, `tools/test_interiors_sanborn_*.mjs` and the manifest checks pass; T-4085's census reports the new totals.
- A sample of traced outlines over the sheet, per batch, rendered in the PR body and in the completion note.
- One review round, then ship; leftovers listed here, not filed (owner, 2026-11-15).

## Completion (2026-12-14)

Every registered sheet is traced: **12,549 outlines on all 26 registered sheets** (12,340 placed in `tracings.json`; outlines in framed insets and unregistered areas stay on their sheet files). PRs: #2916 (downtown 3, 8-11, 14), #2921 (river and rail 4, 18, 19, 26-29), #2926 (North and West 1, 2, 5-7; strips and lumber 15-17, 20, 21, 24, 25; and sheet 12, the lake-front depots, registered in T-4182 batch 1 and in no batch). Each batch's PR reports traced, storeys-read, matched and unmatched counts per sheet; `--check`, the gate and the staged smoke passed on each.

Unregistered, with their reasons in `registration.json`: sheets 13, 22, 23 and 30, and the framed insets.

**Before / after, sheet 17 (State and Clark from Polk to Twelfth):** the scan, then the traced outlines with storeys read (red brick, blue frame).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbe43082cddf9b3dd84d3f445bf84a0f2ff9dc14/evidence/T-4182/b3s17zb.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cea89a73e8430e8a9f05cb0927069d27f203dd83/evidence/T-4182/b3s17z.png?raw=true" width="640">

**Before / after, sheet 2 (North Division) in the 1871 town:** the town's buildings alone (grey), then the tracings placed on them (orange frame, red brick).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbe43082cddf9b3dd84d3f445bf84a0f2ff9dc14/evidence/T-4182/b3town02b.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cea89a73e8430e8a9f05cb0927069d27f203dd83/evidence/T-4182/b3town02.png?raw=true" width="640">

**Two sheets, one building:** checked across all 12,340 placed outlines. No outline on one sheet overlaps one on another sheet by more than half their union (best IoU 0.46), so no building is recorded twice. 22 outlines overlap a neighbour sheet's outline by over 30% of the smaller one: on the sheet 15/16 strip edge (13), and on 4/8, 8/20, 17/18, 3/11 and 18/19. Their storeys mostly differ, so they are edge misfits of a few metres, not one building read twice; T-4183 fits each building to its block face.

**Leftovers (listed, not filed):**
- North Side and lumber sheets have few controls. Many of their outlines carry `beyond_controls_m` (sheet 6: 692 of 969). Their places are approximate.
- Framed insets are held back on sheets 4, 8, 11, 14, 20, 21, 24, 25 and 26: breweries, tanneries, planing mills and works drawn apart from the plan.
- The 22 edge overlaps above.
