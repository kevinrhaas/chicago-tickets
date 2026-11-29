---
id: T-3860
title: Photo likeness follow-up: smoother blinking eyelids and consistent skin on primary faces
state: claimed
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: null
pr: null
claimed_by: interactive photo-likeness session (own claim renewal) 11/29/2026, 12:59:59 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-11-29T07:00:01.446Z
decision: null
decision_answer: null
group: T-3860,T-3861
---

Photo likeness follow-up: smoother blinking eyelids and consistent skin on primary faces.

Owner approved the photographic-likeness follow-up on 29 November 2026 after the T-3836/T-3839/T-3848 assessment. This is one shared rendering pass, not a separate ticket for each person. Keep T-3553's clothing scope and T-3857's real-GPU measurements with their existing workers.

**Acceptance:**

- Diagnose and correct remaining eyelid shading/deformation errors on the existing native geometry; moving lids contain skin, with one iris/sclera pair per eye. Keep natural open, intermediate and closed blinking.
- Review Dorothy, Alice, both Greys and both Glessners from the actual app, including front and side views. Improve visible skin/lid defects without losing the owner-approved identities; report remaining head-shape or hair differences honestly rather than claiming exactness.
- Shared corrections benefit generic adult/child and archival faces without changing individual identity, age, complexion, portrait provenance or visitor choices.
- Keep Light inside the existing geometry, texture and draw budgets. Record any incremental allocation and initialization cost; do not claim hardware frame rates from software rendering.
- Before/after actual-app images, focused regression checks, the complete required native gate and applicable published desktop/mobile smoke pass before merge to dev. Existing assertions, timeouts and acceptance bars stay intact.

## Owner screenshot — Charles Nelson, cloud instance (28 November, Chicago time)

During this work the owner supplied a cloud-instance screenshot: "charles nelsons face is all blotched". Dark disconnected patches around the nose and mouth need comparison with the retained Kalén stand-in photograph. Include Charles in the actual-app before/after review and inspect the other staff for the same albedo/facial-hair masking problem. Preserve the explicit stand-in label; no photograph of Charles himself has been identified.

The owner then supplied George A. McKinlock beside Alex. Dumas Jr.: "looks like mckinlock has a problem with his face also". Include McKinlock in the actual-app comparison and expand the source review to the other moustached portraits. McKinlock's registered reference age is an estimate of 50; the canonical record states no age, so the runtime's approximately 29 is a seeded rendering estimate. Flag that uncertainty in the coverage audit; do not invent a birth date or silently change historical age claims.
