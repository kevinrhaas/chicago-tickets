---
id: T-4026
title: Match cold Light city batching when switching detail on touch in 1871
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2720
claimed_by: Codex 12/6/2026, 5:31:42 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T11:10:16Z
claimed_run: null
claimed_at: 2026-12-07T02:13:43.332Z
decision: null
decision_answer: null
---

Match cold Light city batching when switching detail on touch in 1871.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
For touch devices in 1871, cold Light builds the city without subdividing the near tile groups. The same Light tier reached through Settings rebuilds with the default subdivision instead. Use the same build policy in both paths. This is the narrow touch batching follow-up to T-4010, not a claim to fix whole-city triangle limits or the separate T-4009 phone memory ceiling.

- On a touch-emulated 390 × 780 browser, compare the published cold Light city with the city reached through Full → Light at the same recorded stand. Verify that the rebuilt city actually entered Light, uses the same batching mode, and does not retain a prior city group. Verify a known storefront fascia remains pickable in both paths.
- Show that the pre-fix path uses a different batching mode and the fixed one does not. Keep desktop batching, Balanced and Full behavior, building records, signs, people, and route/collision geometry unchanged. Record measured counters and any unrelated budget failures; do not relax thresholds.
- Run the ordinary repository gate and verify actual required jobs before any merge to dev.

## 2026-12-06 matched local browser regression

At 390 × 780 with a coarse pointer, the candidate and unchanged-main control use the same published data on `cdb53f408`. After the browser’s touch boot guard selected Light, the harness entered Full using the runtime Settings transition and verified that tier before switching back to Light. The old group was detached on both runs. Unchanged main switches from 2,494 to 30,221 total near instance batches (58,131 instances in both), and the expected parity assertion fails. Candidate holds 2,494 batches and 58,131 instances across both entry paths, picking the same Northwestern Publishing fascia. At that fixed pose, candidate cold and switched frames both submit 1,258,164 triangles and 1,240 driver draws. The unchanged switched frame culls more tightly (1,016,800 triangles, 1,260 draws), but has many more batches; the candidate matches the existing cold Light tradeoff and is below 1,305,000 triangles at this pose. No claim about physical phone memory or whole-city budget. The local permit-to-commit gate remains underway.

**Released 2026-12-06** (claim of dot 12/6/2026, 2:15:44 PM CT): The focused cold-versus-switched browser regression and local gate part 1/4 passed on the exact patch at dev cdb53f4084. The cloud checkout did not survive long enough to finish parts 2–4, including after a restore attempt. No code PR or merge was made; the tested patch, candidate/control reports and part 1 receipt are retained for the next run. Do not count absent passes as green.

**Released 2026-12-06** (claim of dot 12/6/2026, 5:21:39 PM CT): Kevin is handing this to Codex. Archived patch applies cleanly to dev a4ac6c62ae. The previous focused browser result and one local part are from cdb53f4084; rerun against current dev. No PR at handoff. Resume the tested candidate rather than recreate it; only target dev after the required checks.
