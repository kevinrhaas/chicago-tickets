---
id: T-4718
title: People: seated women on 1933 fair benches, knees and hands break through their skirts (owner iPad, dev, 2026-12-28)
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-28
pr: 3443
claimed_by: run 12/28/2026, 5:39:06 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T13:53:22Z
claimed_run: null
claimed_at: 2026-12-28T11:39:07.308Z
decision: null
decision_answer: null
---

People: seated women on 1933 fair benches, knees and hands break through their skirts (owner iPad, dev, 2026-12-28).

**Acceptance:** on the real 1933 people (frock, blouse and skirt, girl's frock) seated on a fair bench at every level, no knee or leg skin shows through the skirt, the hands rest on the lap and none sinks under the cloth, standing figures unchanged; confirmed on drawn pictures, not Node alone.

## Evidence (2026-12-28)
- Owner's iPad screenshot: evidence/T-4718/owner-ipad-bench-1933.png (two women in navy dresses, knees and hands through the skirts).
- Cause: the skirt's lap rows had no knee bone, so the cloth was cut straight across the bent knee and the knee came through; seated hands hung down into the skirt.
- Fix, PR kevinrhaas/chicago#3443 (merged into dev, 5ef1821979): human-skirt.js LAP_KNEE (a half-bend knee bone, the next row pulled up onto the knee), human-hem.js UNDER_SEATED (coarse levels hide leg skin under a seated skirt), human-actions.js LAP_HANDS (hands palm-down on the thighs). New tools/test_seated_skirt_breakthrough_t4718.mjs.
- Node: leg skin over the lap through the cloth, levels 0/1/2/3: 0/14.4/136.3/132.2 cm² → 0/0/2.7/2.1 cm²; hand area under the cloth 316–3372 → 0.
- Pictures: build server review runs 52298869648 (fix) and 52298921500 (dev before). Independent reviewer: knee patches gone in every bench frame, hands rest naturally on the lap, seated men unchanged, no new faults. Fixed.

