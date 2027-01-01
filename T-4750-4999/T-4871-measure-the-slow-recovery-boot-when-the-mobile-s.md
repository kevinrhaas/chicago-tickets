---
id: T-4871
title: Measure the slow recovery boot when the mobile scene-detail sweep runs before the crash test
state: open
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Measure the slow recovery boot when the mobile scene-detail sweep runs before the crash test.

## Reproduction

On fd9182b9b1, the [mobile 5–8 smoke](https://github.com/kevinrhaas/chicago/actions/runs/53118803265) timed out three times in the second browser context in stage 6. The first scene reported a clean boot. The next context seeds a failed 1835 Full startup, navigates to the published walk and waits for `__chicago4d.ready`. It reached the unchanged 240 s limit before reporting the stepped-down boot. The page-error count was zero.

[Stage 6 alone](https://github.com/kevinrhaas/chicago/actions/runs/53128879604) passed on the same revision with the stepped-down boot ready in 145.8 s. The earlier [grouped run on 6f636a135d](https://github.com/kevinrhaas/chicago/actions/runs/53091428275) also passed, in 170.7 s for this step. Runner variance and retained scene resources are both possible. No cause has been established. The nightly matrix already runs the ladder in stage 5 separately. This surfaced while verifying PR #3541, whose files do not enter the published 3D walk.

## Acceptance

Compare memory, render work and second-context startup after the mobile detail ladder and on its own. Identify the first stage that retains resources or explain the variation with measurements. If the test carries avoidable work into the second boot, release it while preserving the first page checks, the 240 s ceiling, the lower-detail notice and both genuine WebGL loss checks. Record the grouped and standalone results on the same revision.
