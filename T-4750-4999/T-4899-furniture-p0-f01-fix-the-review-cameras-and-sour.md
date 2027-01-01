---
id: T-4899
title: Furniture P0 F01 — Fix the review cameras and source comparisons
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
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

[Furniture handover](../FURNITURE-HANDOVER.md#proposed-tickets) · Art QA

**Current scope.** Use the current 1835 museum side chair for new captures. Keep the original armchair evidence as a dated comparison.

- **Work.** Extend [T-4529](../T-4500-4749/T-4529-1871-interiors-compare-rooms-to-period-reference.md) with a furniture sheet. Pair the [1812 chest](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/chest_of_drawers_federal_gchest_of_drawers_met2004), Windsor, [1871 Meeks chair](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/parlor_chair_g1871), 1893 parlor, [1904 sideboard](https://dev.chicago.polecat.live/4d/dev/walk/architecture/#piece/sideboard_1900_gsideboard_d1904) and 1933 refrigerator with their best permitted references. Keep the gallery and kitchen as scale checks.

## Acceptance

- [ ] Verify that a second reviewer can replay the same camera, lens, lighting, build, device and quality mode. Capture front, rear, three-quarter, joint detail and a moving orbit for objects. Record source, rights, measured or estimated dimensions and unseen sides. Keep an independent score and worst defect for each example using the [review protocol](../FURNITURE-HANDOVER.md#review-protocol).

Use the [review protocol](../FURNITURE-HANDOVER.md#review-protocol). Record the build, test conditions, results, links to evidence and any unresolved gaps here. December figures are the original baseline. Recheck them before work starts.

## 1 January 2027 · [PR #3548](https://github.com/kevinrhaas/chicago/pull/3548)

The current [review tool](https://github.com/kevinrhaas/chicago/blob/0cf8cbcb565504aeb17726efb282b95f80de31ce/chicago/4d/tools/review_furniture.mjs) covers one object per era, the refrigerator in both modes, and three rooms. It records world poses, references pinned to the code revision, viewports, a still set and 24 orbit frames per object. The 1835 subject is now the D. E. Cutter side chair. V8 verified the finite camera poses and inputs. The selected rooms and referenced files exist.

From `chicago/4d`, run `node tools/review_furniture.mjs /tmp/A desktop` on the baseline with the tool available, then `node tools/review_furniture.mjs /tmp/B desktop /tmp/A/capture.json` on the candidate. Repeat with mobile and fresh folders. Give the two review directories to an independent reviewer in randomized order. Keep the manifests separate until scoring. Both captures, scoring and photo sign-off remain outstanding.

Recount at dev 4e183a9 and the PR, using Architecture's compressed room index, gives 532 designs and 301 detailed IDs with 300 distinct media paths. Of these, 219 IDs are placed and 82 have no placement here. The 931 plans contain 4,996 rooms, of which 646 have no detailed ID. Use these figures when revisiting F11.

## Merged to dev · 1 January 2027

[PR #3548](https://github.com/kevinrhaas/chicago/pull/3548) landed as [84aefa4796](https://github.com/kevinrhaas/chicago/commit/84aefa4796467f68d179fad8c28cf9016e04b214). [All eight gate parts, the 32-bit browser room and the final gate passed](https://github.com/kevinrhaas/chicago/actions/runs/53168190051) on `e6578257e5`.

The review tool now records fixed cameras, source references, orbit frames and comparison sheets for the six eras. It reuses the detailed refrigerator camera for the simplified view.

**Still open.** Capture matched desktop and mobile views from the baseline and candidate, then have an independent reviewer score them blind. Attach scores and the weakest view for each subject.
