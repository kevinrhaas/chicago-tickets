---
id: T-4713
title: Make flags drape and flutter with the wind
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-28
pr: 3440
claimed_by: Chicago street light and motion 2026-12-28T11:32:37.749Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T14:28:10Z
claimed_run: null
claimed_at: 2026-12-28T11:32:37.749Z
decision: null
decision_answer: null
group: T-4713,T-4714,T-4715
---

Owner requested the next realism improvements in parallel, matched comparisons and a merge into dev when green.

**Acceptance**

Compare motion in two wind conditions. Keep the hoist fixed and preserve the designs and mounts. Check the fallback and draw cost in the renderer. Document the comparison and keep a reproducible test.

## Review evidence

[Matched captures and test logs](https://github.com/kevinrhaas/chicago-evidence/tree/d3c7af43ee2e9b2bfd044430e04eadee076a804d/evidence/street-light-and-motion-4713-2026-12-28) for [PR #3440](https://github.com/kevinrhaas/chicago/pull/3440). Three wind conditions and six seconds of synchronized motion. Calm, held clock, mounting point and short staff checks passed. Chromium component checks passed. Full town and moving frames checks run on GitHub.
