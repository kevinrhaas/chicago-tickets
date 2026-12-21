---
id: T-4490
title: 1871: Keep interior lighting within the phone frame budget
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: 2026-12-21
pr: 3123
claimed_by: 1871 interior light budget 12/20/2026, 1:21:18 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-21T08:14:10Z
claimed_run: null
claimed_at: 2026-12-20T19:21:20.828Z
decision: null
decision_answer: null
---

Owner request, 20 December 2026. “failing test is the 1871 lighting benchmark, is this being fixed? If not please do”

**Acceptance**

Pass the existing T-4072 tests in tools/test_interiors_light.mjs. Keep the 35 buildings, fourfold CPU throttle, 1 ms slice, 300-frame phone limit, 120-frame page limit and 3.05 ms limit on a frame of lighting work. Preserve the existing lighting, memory and critic-anchor checks. Check the packed textures against the general irradiance calculation.

On dev at 8f99c5355f, the benchmark reached 331 phone frames and 30.03 ms for the page measurement on this shared machine. Record both numbers separately on retest.
