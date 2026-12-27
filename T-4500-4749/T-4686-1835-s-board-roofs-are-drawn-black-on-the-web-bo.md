---
id: T-4686
title: 1835's board roofs are drawn black on the web: boards run the shingles' shader
state: claimed
epic: RENDERING
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: run 12/27/2026, 4:13:56 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-27T22:13:57.006Z
decision: null
decision_answer: null
---

Found while comparing 1835 in Unreal with the web page (2026-12-27).

**What is wrong.** The sawpit shed and other buildings with a board roof have a black roof. Without light their colour is exactly (0, 0, 0), where the model says (.34 .30 .27).

**Cause.** `metricRoofUv` in `renderers/web/js/roof-relief.js` adds a tone line to the shingle's shader only (T-3041), but three.js tells programs apart by the hook's source text, which is the same for both coverings. Boards run the shingle's program and multiply by a channel that is empty on their sheet. Same class of fault as T-0053.

**Acceptance**
- The board roof of `inf_sawpit_shed`, seen from e 118, n -44, yaw 184, is weathered grey and not black; the shingle roofs in the same view do not change.
- A test fails on the old code: two coverings with different shader text have different program keys.
- The other six scenes are searched for materials that share a program though their shader text differs, and the result is written here.
