---
id: T-4570
title: 1893 Columbian Fountain: round the sea horses, rowers, heralds and dolphins
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: null
pr: null
claimed_by: run 12/24/2026, 11:31:44 AM CT
blocked_on: null
needs_bake: false
closed_at: null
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
