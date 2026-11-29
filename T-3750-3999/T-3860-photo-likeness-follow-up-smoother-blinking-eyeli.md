---
id: T-3860
title: Photo likeness follow-up: smoother blinking eyelids and consistent skin on primary faces
state: open
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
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

Photo likeness follow-up: smoother blinking eyelids and consistent skin on primary faces.

Owner approved the photographic-likeness follow-up on 29 November 2026 after the T-3836/T-3839/T-3848 assessment. This is one shared rendering pass, not a separate ticket for each person. Keep T-3553's clothing scope and T-3857's real-GPU measurements with their existing workers.

**Acceptance:**

- Diagnose and correct remaining eyelid shading/deformation errors on the existing native geometry; moving lids contain skin, with one iris/sclera pair per eye. Keep natural open, intermediate and closed blinking.
- Review Dorothy, Alice, both Greys and both Glessners from the actual app, including front and side views. Improve visible skin/lid defects without losing the owner-approved identities; report remaining head-shape or hair differences honestly rather than claiming exactness.
- Shared corrections benefit generic adult/child and archival faces without changing individual identity, age, complexion, portrait provenance or visitor choices.
- Keep Light inside the existing geometry, texture and draw budgets. Record any incremental allocation and initialization cost; do not claim hardware frame rates from software rendering.
- Before/after actual-app images, focused regression checks, the complete required native gate and applicable published desktop/mobile smoke pass before merge to dev. Existing assertions, timeouts and acceptance bars stay intact.
