---
id: T-4708
title: Give tree bark depth at walking distance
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

Render the same trunk under matched light. Preserve the canopy and check the inexpensive path. Use the existing renderer and add a reproducible test. Keep the previous look available for comparison and document what was measured.

## Review evidence

[Matched captures and checks](https://github.com/kevinrhaas/chicago-evidence/tree/44b6ce9ebb78073db231ddb8c14b8e322fda63d5/evidence/outdoor-light-4708-2026-12-27) for [PR #3437](https://github.com/kevinrhaas/chicago/pull/3437). Matched elm renders kept two draws and six textures. The distant, Confidence and low detail views were unchanged. Chromium component checks passed. Full gate and moving frames run on GitHub.
