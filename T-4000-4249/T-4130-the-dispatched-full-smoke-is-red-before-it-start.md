---
id: T-4130
title: The dispatched full smoke is red before it starts: tools/test_shadow_tier_browser.mjs evaluates main.js's applyGovernor alone, and since T-4106 (#2772) it calls setHumanPixelScale, which that page never defines (ReferenceError on run 48631594187)
state: open
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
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

The dispatched full smoke is red before it starts: tools/test_shadow_tier_browser.mjs evaluates main.js's applyGovernor alone, and since T-4106 (#2772) it calls setHumanPixelScale, which that page never defines (ReferenceError on run 48631594187).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
