---
id: T-4019
title: Restore the dry-land walk to the declared endpoints of 17 pre-fire Chicago quays
state: done
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-06
pr: 2707
claimed_by: run 12/6/2026, 2:11:21 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T22:06:40Z
claimed_run: null
claimed_at: 2026-12-06T20:11:22.564Z
decision: null
decision_answer: null
---

Restore the dry-land walk to the declared endpoints of 17 pre-fire Chicago quays.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The actual 1871 city acceptance for draft #2683 fails traversal of 17 out of 540 dry-land quay paths on facilities control and e485fe1656. The dated deck heights, real walker and 0.6 m endpoint tolerance must stay intact.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

On the e485fe1656 published city with only the Union Depot confidence-channel correction (no changed positions, indices, triangles or collision geometry), 390 × 780 phone and 1280 × 800 desktop independently failed the same 17 direct-access paths. Each of 540 started on dry land and supported the walker's feet. The 22 bridges passed in both directions. The older facilities phone control reproduced the same 17 endpoint failures.

Use the actual walk_decks access paths and real walker in tools/smoke_city_1871.mjs to diagnose why the following stops end short. Do not teleport across a collision or widen the endpoint/floor tolerance. Restore existing, historically supported access without weakening terrain, building or deck collision. Acceptance is 540/540 reachable declared quay endpoints from dry land on phone and desktop, preserves the 22 bridge crossings and all geometry budgets, and shows real walker feet/floor evidence. Ownership is independent of business records, T-4013 probe maintenance and housing.

| Declared quay | Remaining distance (m) | Final floor (m) |
| --- | ---: | ---: |
| `quay_main_stem_01_right_00` | 4.48 | 3.32 |
| `quay_main_stem_03_left_00` | 9.12 | 3.32 |
| `quay_main_stem_03_left_01` | 3.62 | 3.32 |
| `quay_main_stem_03_left_04` | 5.09 | 3.32 |
| `quay_main_stem_08_right_00` | 3.59 | 3.32 |
| `quay_main_stem_08_right_04` | 12.42 | 3.32 |
| `quay_main_stem_08_right_05` | 5.09 | 3.32 |
| `quay_main_stem_08_right_06` | 12.34 | 3.32 |
| `quay_south_branch_00_right_08` | 15.38 | 3.20 |
| `quay_south_branch_01_right_11` | 1.60 | 3.32 |
| `quay_south_branch_04_right_07` | 3.59 | 3.32 |
| `quay_south_branch_04_right_08` | 4.09 | 3.32 |
| `quay_south_branch_04_left_05` | 3.59 | 3.32 |
| `quay_south_branch_04_left_06` | 2.53 | 3.32 |
| `quay_south_branch_05_left_01` | 3.59 | 3.32 |
| `quay_south_branch_05_left_02` | 3.59 | 3.32 |
| `quay_south_branch_06_left_00` | 1.80 | 3.32 |

The decks above are at 3.32 m. All endpoint distances should be below 0.6 m. The south-branch 00 right 08 case also finishes below its deck.

## 2026-12-06 current-dev reproduction

On the published dev artifact `cdb53f408`, a 390 × 780 Chromium Light run walked the current inventory of 529 quays. 514 reached their endpoints and 15 did not. The older 540 inventory is not the current artifact's; this check did not remove any decks. Thirteen of the 15 declared straight approaches have all three sampled waypoints in the solid bounds of modeled grain elevators (Wheeler, Galena, Munger & Armour, Illinois River, National, Armour & Dole, Rock Island A and B). The two others, `quay_south_branch_00_right_10_p2` and `quay_south_branch_04_right_11`, meet contextual building collision. Diagnostic rerun reproduced all 15 and observed no people or trains causing the stops. Do not weaken footprints, the 0.6 m tolerance, or the deck heights. First check for actually continuous open boards reached from land alongside the elevator rather than routing through its nominal center. No fix or desktop/full gate result yet.

## 2026-12-06 candidate walk verification

Focused Chromium mobile emulation (390 × 780), with the exact candidate client modules and route manifest overlaid on published dev `cdb53f408`: loaded all 15 revisions, walked all 529 current quay approaches from dry land and all 22 bridges in both directions. No failures in this traversal run; existing 0.6 m tolerance held. The candidate preserves all existing deck polygons, heights, collision rules, and modeled buildings. The fifteen dry starts and same-deck landings were separately checked against the live walker. Desktop, formal all-tier visual/performance acceptance and the required gate remain unverified; no code PR or merge yet.

**Released 2026-12-06** (claim of dot 12/6/2026, 12:33:12 PM CT): Dry-land walker passed 529 quay approaches and all 22 bridges on desktop and phone viewports. Full city acceptance remains red: unchanged dev already exceeds Light and Balanced whole-city triangle limits. Candidate patch and evidence preserved for handover; no code PR or merge.

## Completion (2026-12-06, PR #2707, merged to dev 4e86bf598)

Fifteen of the 529 current quay approaches (the inventory is 529, not 540; see docs/RESEARCH/quay-access-1871) ran into a modeled grain elevator (13) or works building (2). They now follow measured routes round those buildings onto the same decks (`data/context/1871/quay_access.json`, tier reconstructed, guarded by the original waypoints). No building, deck, floor height, collision rule or the 0.6 m tolerance changed.

Acceptance on the published build: real walker reaches **529/529** quays from dry land and crosses **22/22** bridges both ways at 390 × 780 and 1280 × 800. The geometry-budget reds (1871 whole-city triangles on every tier) are red on unchanged dev too and are not this ticket's.

Before (red: walker stops short at the elevator) and after (green: new route reaches the deck):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fefc3af3d8fa360e7cb2aadab3fb38d20f0b00db/T-4019/sbs-quay_main_stem_03_left_04.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fefc3af3d8fa360e7cb2aadab3fb38d20f0b00db/T-4019/sbs-phone-quay_main_stem_03_left_04.jpg?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fefc3af3d8fa360e7cb2aadab3fb38d20f0b00db/T-4019/sbs-quay_south_branch_04_right_08.jpg?raw=true" width="900">
