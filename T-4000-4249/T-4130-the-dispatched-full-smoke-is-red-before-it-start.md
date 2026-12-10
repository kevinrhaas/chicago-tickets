---
id: T-4130
title: The dispatched full smoke is red before it starts: tools/test_shadow_tier_browser.mjs evaluates main.js's applyGovernor alone, and since T-4106 (#2772) it calls setHumanPixelScale, which that page never defines (ReferenceError on run 48631594187)
state: done
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
closed: 2026-12-10
pr: 2821
claimed_by: run 12/10/2026, 2:23:26 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-10T22:48:35Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48637844495
claimed_at: 2026-12-10T20:23:27.014Z
decision: null
decision_answer: null
---

The dispatched full smoke is red before it starts: tools/test_shadow_tier_browser.mjs evaluates main.js's applyGovernor alone, and since T-4106 (#2772) it calls setHumanPixelScale, which that page never defines (ReferenceError on run 48631594187).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
