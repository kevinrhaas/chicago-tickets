---
id: T-4013
title: Verify current 1871 scene provenance, river-lot census and confidence attributes in the formal city smoke
state: done
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-13
pr: 2925
claimed_by: run 12/13/2026, 8:01:20 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T05:41:26Z
claimed_run: null
claimed_at: 2026-12-14T02:01:21.968Z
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

**2026-12-05 UTC diagnostic.** The corrected probe completed a facilities-control phone Light run through actual GPU-release, pick, readable context card, ten citation links, walking and bridge checks. Hiding reconstructed geometry changed 188,526 of 304,200 pixels, restoration changed zero. No present grade had an incorrect value. Two omitted channels were traced to the Union Depot yard pole and insulators, now tracked independently in T-4018. The formal census and scene/date provenance passed. Separate findings remain visible: the overview measured 2,413,349 triangles (T-4010 tracks the geometry limit), 17 of 540 declared quay paths did not reach the endpoint within 0.6 m (all started on dry land with supported feet), two of 1,144 town households lack a walk and the external narration index failed certificate validation. A subsequent contested e485fe1656 run timed out at boot on both viewports before measurement; an uninterrupted serialized exact-candidate run is pending. Negative self-tests reject foreign years, wrong count components, incorrect or nonfinite grades and stale GPU-upload versions without retaining attribute arrays.

## Completion (PR #2925, 2026-12-14)

An uninterrupted serialized run of `tools/smoke_city_1871.mjs` on dev 4abb9ac2a, published, at both viewports and all three tiers. It now completes every assertion: provenance against the manifest with the negative tests kept, the census with river lots (58,932 + 136 + 406 − 1,535), townspeople, confidence hide and restore (phone 188,178 of 304,200 pixels change, 0 after restore), released grades (phone 1,069 read through upload), pick, a card with 11 citation links, the plank-walk step, 22 bridges and all 574 quays. Two real faults it found are fixed in the PR:

- On a phone, the T-4120 sign close-ups threw at the first board and switched off, because a phone drops the city's uvs after upload. Sign meshes now keep their uvs and normals as read-back arrays.
- F. A. Mange & Co.'s coal yard stood on quay_south_branch_00_right_11 and stopped a walker 1.7 m short. It now stands on the bank.

The check now tells an empty close-up carrier from a missing, mismatched or wrong grade, and that is self-tested.

Phone, dev on the left, fixed on the right:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0f9a39c657d5872db3cbd8e5b94737aab6938a43/evidence/T-4013/saloon.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0f9a39c657d5872db3cbd8e5b94737aab6938a43/evidence/T-4013/coalyard.png?raw=true" width="760">

Recorded unchanged:
- The whole-city overview is over the triangle budget at every tier (phone Light 2,028,685 against 1,305,000; desktop Light 2,549,974). The desktop residential stand is over too (Light 1,436,399).
- 1 of 1,205 households has no walk.
- The narration index host is refused in the cloud container.

Reports: chicago-evidence `evidence/1871-city-smoke-T-4013-2026-12-14/`.
