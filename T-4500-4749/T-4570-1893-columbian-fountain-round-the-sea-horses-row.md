---
id: T-4570
title: 1893 Columbian Fountain: round the sea horses, rowers, heralds and dolphins
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-24
pr: 3224
claimed_by: run 12/24/2026, 11:31:44 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-24T20:43:36Z
claimed_run: null
claimed_at: 2026-12-24T17:31:45.580Z
decision: null
decision_answer: null
---

Kevin 2026-12-24 ("Keep at it", continuing the 1893 fidelity sweep T-4450/T-4452: "anything that's supposed to be rounded and is faceted blocky, please improve the fidelity of it"). A walk of 1893 on dev found the bridges, peristyle, lion fountain, pier and Republic reading well; the blockiest thing left is MacMonnies' Columbian Fountain, whose figures are built from six-sided rods and six-by-four ovals (`sculptor()` in columbian-fountain-1893.js), so limbs read as hexagonal sticks, the sea horses' heads as wedges, the dolphins as boxes.

**Acceptance:**
- On Full, every limb, body, head and tail of the fountain's figures (sea horses and riders, rowers, heralds, Fame, Columbia, the tritons and dolphins at the stern) is round to the eye from the basin rim on desktop and on a 390x780 phone: no visible hexagonal sides or faceted heads in the before/after pictures.
- Light keeps its own lower count and stays below Full (test_basin_sculpture_1893).
- Proportions, poses and the measured checks in test_basin_sculpture_1893 are unchanged; the test's triangle budget is restated for the new count with the reason.
- Before/after pictures (desktop + phone) in the PR and here.

## Completion (2026-12-24, PR 3224)

Built in `columbian-fountain-1893.js`: every rod and oval of the barge and its figures takes the sides its girth needs (`roundCount`: sea horse bodies 20, limbs 16, wrists 12, reins 8; Light 6 to 8, never the old 4); the sea horses' manes are flat overlapping locks instead of cones; the figures' vertices carry a carved surface byte, so they show a faint grain and no ashlar courses, while the basin, rim wall and flanking columns keep their stone. Columbia goes from 57k to 164k triangles on Full and 16k to 27k on Light. `test_basin_sculpture_1893.mjs` keeps its measured checks, restates the budget (231,437 / 43,663), checks the counts and the surface byte, and joined the gate.

Close to a sea horse, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/zb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/za.png?raw=true" width=420>

From the south rim, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/sdb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/sda.png?raw=true" width=420>

From the east, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/fdb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/fda.png?raw=true" width=420>

Phone (390x780), before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/smb.png?raw=true" width=195> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/sma.png?raw=true" width=195> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/hmb.png?raw=true" width=195> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/524a822c722bac5fb833cb339ca976d93aebdaf8/evidence/T-4570/hma.png?raw=true" width=195>

Left as they are: the riders and rowers are still joined pieces (rounder, not one continuous sculpted surface); the island trees' leaf cards look jagged up close (shared tree system).
