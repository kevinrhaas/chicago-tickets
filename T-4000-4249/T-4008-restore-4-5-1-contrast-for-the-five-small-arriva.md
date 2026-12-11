---
id: T-4008
title: Restore 4.5:1 contrast for the five small arrival telemetry and device labels across themes
state: done
epic: META
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-10
pr: 2833
claimed_by: run 12/10/2026, 7:07:34 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T03:49:14Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48674471260
claimed_at: 2026-12-11T01:07:34.994Z
decision: null
decision_answer: null
---

Restore 4.5:1 contrast for the five small arrival telemetry and device labels across themes.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> T-3991 on draft #2683 requires the visual accessibility sweep to pass. Clean dev also reproduces five below-threshold arrival labels.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

The clean T-4001 development build at 1c7ec5c and the pre-facilities business candidate at bcdb5337 report identical failures in `node tools/test_a11y_visual.mjs`. The affected gate labels are Payload, Link, ETA, Years to go and This device. Brass measures 3.63:1, World's Fair 4.33:1 and Deep Space 4.03:1 under both light and dark tone selections. All five small-text labels require at least 4.5:1 under the T-3671 accessibility acceptance criteria. This is shared arrival UI. The business PR has no shared arrival palette changes.

Run the visual suite from chicago/4d with `PW_EXECUTABLE=/usr/bin/chromium` when using system Chromium. Verify all 80 screen/theme combinations, including keyboard focus, text spacing and 200% text reflow. A local isolated trial changed the opacity of only the telemetry labels and device caption from .62 to .8 and passed those 80 screens. The ticket owner should confirm the chosen correction on current development code. Draft #2683 depends on the result for complete visual acceptance.

## 2026-12-06 verification on dev

The scoped opacity change is already in [merged PR #2683](https://github.com/kevinrhaas/chicago/pull/2683): the arrival readout labels and device caption are at `.8` in current `walk.css`. On dev `cdb53f4084b12923b3ae77cc65fe8458bf8d13b3`, the unmodified `node tools/test_a11y_visual.mjs` passed all 80 Chromium screens across the four themes and both tones, including text contrast, focus rings, text spacing and 200% reflow at 1280 and 390 pixels. No duplicate code change is needed. This verifies the arrival UI, not the separate city rendering budgets.
