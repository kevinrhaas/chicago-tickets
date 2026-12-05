---
id: T-4013
title: Verify current 1871 scene provenance, river-lot census and confidence attributes in the formal city smoke
state: claimed
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: 1871 formal smoke verification 12/4/2026, 6:28:55 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T00:28:57.315Z
decision: null
decision_answer: null
---

Verify current 1871 scene provenance, river-lot census and confidence attributes in the formal city smoke.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> Clean facilities dev and draft #2683 both fail the formal 1871 city acceptance probe on outdated scene and census assumptions, then throw while reading released CPU geometry.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

The maintained probe is `tools/smoke_city_1871.mjs` (T-3654). The following checks failed on both clean facilities dev 79decda39b and the facilities-integrated business tree 0168c4a6. Each phone run produced twelve real city render frames before the confidence readback. Reproduce on the published mirror with `node tools/smoke_city_1871.mjs --root <published> --viewport both --tiers light,balanced,full`.

- The probe currently requires the entire named structure registry to be empty. Both builds load 152 named structures. Verify provenance and dates against the real scene manifest, and retain a negative test against structures from other years.
- The probe rejects a human layer unconditionally. Both builds include the 1871 human layer. Verify the human, resident and street-grid inputs belong to the active scene, and show the check still rejects genuine contamination.
- The census assertion omits river lots introduced by T-3947. On these builds 38,444 source buildings + 130 wall fronts + 408 river lots − 461 dropped overlaps = 38,521. Keep independent coverage for each component and reject an unexplained mismatch.
- At the confidence assertion after the tier frames, Three's BufferAttribute.getX reads from a released CPU attribute array and throws. Verify grades via an appropriate supported representation or pre-release evidence while retaining real confidence-hide/readback, pick and restoration assertions. Preserve the production memory release. The thrown test currently prevents the remaining card, input and walker checks.

Acceptance includes successful completion of the separate confidence, interaction and provenance assertions on the real published scene at both viewports, plus test coverage that rejects wrong scenes and incorrect counts/grades. Record every actual rendering and resource failure unchanged. On the whole-city Light pose the phone measured 2,419,013 triangles on the clean facilities build and 2,413,349 on the business stage. The external narration index failed TLS validation in this environment. These independent results also remain visible in the formal reports.
