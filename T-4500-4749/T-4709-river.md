---
id: T-4709
title: Break up repeating highlights on the 1871 river
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-28
pr: 3437
claimed_by: Chicago outdoor realism 2026-12-28T05:15:26.109Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T08:04:23Z
claimed_run: null
claimed_at: 2026-12-28T05:15:26.109Z
decision: null
decision_answer: null
group: T-4708,T-4709,T-4710
---

Owner requested the next realism improvements in parallel with matched comparisons, merging into dev once green.

**Acceptance**

Compare the river with the same camera, wind and time. Check motion, the existing fallback and render cost. Use the existing renderer and add a reproducible test. Keep the previous look available for comparison and document what was measured.

## Review evidence

[Matched captures and checks](https://github.com/kevinrhaas/chicago-evidence/tree/44b6ce9ebb78073db231ddb8c14b8e322fda63d5/evidence/outdoor-light-4708-2026-12-27) for [PR #3437](https://github.com/kevinrhaas/chicago/pull/3437). Across 138 pairs, 42.54% of bright pixels crossed below the threshold after 250 ms, up from 3.78%. Lake, Light, night and Confidence controls matched. Chromium component checks passed. Full gate and moving frames run on GitHub.
