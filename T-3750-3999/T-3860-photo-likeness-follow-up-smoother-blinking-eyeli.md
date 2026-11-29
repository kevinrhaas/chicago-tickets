---
id: T-3860
title: Photo likeness follow-up: smoother blinking eyelids and consistent skin on primary faces
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: 2026-11-29
pr: 2478
claimed_by: interactive photo-likeness session (own claim renewal) 11/29/2026, 12:59:59 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T09:42:24Z
claimed_run: null
claimed_at: 2026-11-29T07:00:01.446Z
decision: null
decision_answer: null
group: T-3860,T-3861
---

Photo likeness follow-up: smoother blinking eyelids and consistent skin on primary faces.

Owner approved the photographic-likeness follow-up on 28 November 2026 after the T-3836/T-3839/T-3848 assessment. This is one shared rendering pass, not a separate ticket for each person. Keep T-3553's clothing scope and T-3857's real-GPU measurements with their existing workers.

**Acceptance:**

- Diagnose and correct remaining eyelid shading/deformation errors on the existing native geometry; moving lids contain skin, with one iris/sclera pair per eye. Keep natural open, intermediate and closed blinking.
- Review Dorothy, Alice, both Greys and both Glessners from the actual app, including front and side views. Improve visible skin/lid defects without losing the owner-approved identities; report remaining head-shape or hair differences honestly rather than claiming exactness.
- Shared corrections benefit generic adult/child and archival faces without changing individual identity, age, complexion, portrait provenance or visitor choices.
- Keep Light inside the existing geometry, texture and draw budgets. Record any incremental allocation and initialization cost; do not claim hardware frame rates from software rendering.
- Before/after actual-app images, focused regression checks, the complete required native gate and applicable published desktop/mobile smoke pass before merge to dev. Existing assertions, timeouts and acceptance bars stay intact.

## Owner screenshot — Charles Nelson, cloud instance (28 November, Chicago time)

During this work the owner supplied a cloud-instance screenshot: "charles nelsons face is all blotched". Dark disconnected patches around the nose and mouth need comparison with the retained Kalén stand-in photograph. Include Charles in the actual-app before/after review and inspect the other staff for the same albedo/facial-hair masking problem. Preserve the explicit stand-in label; no photograph of Charles himself has been identified.

The owner then supplied George A. McKinlock beside Alex. Dumas Jr.: "looks like mckinlock has a problem with his face also". Include McKinlock in the actual-app comparison and expand the source review to the other moustached portraits. McKinlock's registered reference age is an estimate of 50; the canonical record states no age, so the runtime's approximately 29 is a seeded rendering estimate. Flag that uncertainty in the coverage audit; do not invent a birth date or silently change historical age claims.


## Implementation review — frozen source b7e764 (29 November 2026, Chicago)

The 43 published-app captures and their loaded module/texture hashes are available in the [review gallery](https://github.com/kevinrhaas/chicago-evidence/blob/5c91a34a844ece493217717da49da18bac225dce/evidence/photo-likeness-T-3860-T-3861/README.md). Charles and McKinlock have front, both profiles, mobile and Light views; the six primary people have front and profiles; Dorothy/Alice/Sarah also have native open/intermediate/near-closed blinks. Browser errors are zero. This is a pending release candidate, not a claim it is already on dev.

The shared fitted-blink correction preserves target counts and GPU dimensions; checked Full fixtures copy at most about 0.33 MiB of CPU target data and Light without blink slots adds none. Eleven reviewed moustache outlines separate hair coverage from scan shadows. Keith's texture-only mouth registration is monotone and keeps the canonical nose/chin/head fit unchanged. All 411 catalogue fits/identities/ages/original photos and all 384 generic face images are preserved.

The existing coarse eyelid topology still makes angular folds at extreme magnification; hair-cap silhouette and unseen-angle reconstruction also remain limits. The gallery explicitly shows those limits. Full native and combined published release qualification are continuing, with every original assertion and cap retained. Hardware measurements are separate: T-3857 has since merged in PR #2475; this work claims no new physical-GPU frame rate.
