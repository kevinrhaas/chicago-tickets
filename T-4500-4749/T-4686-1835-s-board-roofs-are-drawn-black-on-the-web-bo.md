---
id: T-4686
title: 1835's board roofs are drawn black on the web: boards run the shingles' shader
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-27
pr: 3419
claimed_by: run 12/27/2026, 4:13:56 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T00:03:24Z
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

## Completion note (PR 3419)

The board roofs of 1812 and 1835 are weathered boards again on the web.

1835, the sawpit shed, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/78c781d368e5602ddafa04e8a95f0aab66768ce9/evidence/unreal-2026-12-26/roofkey-2026-12-27/1835-board-roof-before.jpg?raw=true" width="900" alt="1835 shed with a black roof, before">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/78c781d368e5602ddafa04e8a95f0aab66768ce9/evidence/unreal-2026-12-26/roofkey-2026-12-27/1835-board-roof-after.jpg?raw=true" width="900" alt="The same shed with a grey board roof, after">

1812, a log house, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8a2e1057c766ee90c60fbe55418b8b367b428310/evidence/unreal-2026-12-26/roofkey-2026-12-27/1812-board-roof-before.jpg?raw=true" width="900" alt="1812 log house with a black roof, before">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8a2e1057c766ee90c60fbe55418b8b367b428310/evidence/unreal-2026-12-26/roofkey-2026-12-27/1812-board-roof-after.jpg?raw=true" width="900" alt="The same house with a pale board roof, after">

- The shed's roof went from (14, 22, 35) to (96, 109, 129) of 255; the shingle roofs beside it look the same.
- `tools/test_roof_covering_shader.mjs` fails on the old code and passes now.
- All seven scenes were searched on the running page: only these roofs shared a program with different shader text, in 1812 and 1835. After the change both years have none.
- Merged to dev. The live site changes when dev is next promoted.
