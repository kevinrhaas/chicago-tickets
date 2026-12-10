---
id: T-4127
title: Bring 1835 Full triangles at the Hiram shore landing under the X-RAY 3,870,000 and ordinary 3,630,000 ceilings
state: split
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
closed: 2026-12-10
pr: null
claimed_by: run 12/10/2026, 11:10:52 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-10T17:42:49.302Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48596117728
claimed_at: 2026-12-10T17:10:52.880Z
decision: null
decision_answer: null
---

Bring 1835 Full triangles at the Hiram shore landing under the X-RAY 3,870,000 and ordinary 3,630,000 ceilings.

Split out of T-4020, whose draw count is met. Found by `tools/measure_xray_landing.mjs` (T-4020) on dev 79d72f05c8, desktop 1280×800, ratio 1, Full, clock held, at the shore pose the original T-4020 red stood at (E 785.21, N 59.87, the hotel's heading, yaw −3.7616). The reading is `docs/measurements/T-4020-xray-landing.json` in kevinrhaas/chicago.

| View | Driver draws | Triangles | Ceiling |
| --- | ---: | ---: | ---: |
| Normal / BY GRADE | 6,143 | **3,662,333** | 7,800 / 3,630,000 |
| X-RAY first = settled | 8,617 | **4,652,989** | 8,900 / 3,870,000 |

Triangles by pass, X-RAY: shadow 374,345, ordinary 2,021,473, ghost 2,257,011. The ghost pass draws each ghosted object twice (back faces, then front). `structures:merged` is 878,264 (439,132 per pass), `trees|timber` 694,624 (347,312 in normal), and `flora-near-gpu` is drawn in the ordinary pass (133,308) AND twice in the ghost pass (266,616). The actual helm landing on today's dev (E 790.73, N 94.65, facing south) and the true hotel stand (E 122.5, N −100) are both inside every ceiling. No gate stands at this pose for triangles: desktop stage 2's landing check holds only its draws.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- At this pose, Full X-RAY ≤ 3,870,000 triangles and Full normal ≤ 3,630,000, read with `tools/measure_xray_landing.mjs` on the published mirror. No grade is hidden, and nothing a visitor sees is simplified at a distance that would show, to meet the count. Alternatively, a conscious re-budget priced from this stand, the way T-3655 and T-3971 did it, if the owner prefers that.
- If the ghost pass changes (e.g. a single front pass for closed, single-sided ghosts, or flora not drawn in both the ordinary and ghost passes), X-RAY pixels are compared before and after at this pose and at the hotel stand, and normal restores byte for byte.
- The stage-2 landing check asserts the triangle ceiling as well as the draws, and desktop stages 1–2 and 13 pass.
