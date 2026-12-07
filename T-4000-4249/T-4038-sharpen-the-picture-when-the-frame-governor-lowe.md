---
id: T-4038
title: Sharpen the picture when the frame governor lowers resolution
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-06
pr: 2709
claimed_by: Claude thread: Find ideas from four 3D city projects 12/6/2026, 3:42:51 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T01:24:54Z
claimed_run: null
claimed_at: 2026-12-06T21:42:51.775Z
decision: null
decision_answer: null
---

Kevin 2026-12-06: idea from UE5 City Sample's upscaling (TSR is Unreal-only); use AMD FidelityFX FSR 1 (MIT) style sharpening, credited.

**Acceptance:**
- When the frame governor (frame-governor.js) draws below the visitor's Sharpness ratio, a cheap contrast-adaptive sharpen (RCAS-like) pass restores perceived detail; off when the governor is at full scale.
- Measure first on the UHD 630 class stand-in and phone: the pass must cost less than the detail it wins back; if it does not pay, say so in the PR and ship it off by default behind a setting.
- Before/after crops at the reduced scale, desktop and phone, rendered in the PR body.
