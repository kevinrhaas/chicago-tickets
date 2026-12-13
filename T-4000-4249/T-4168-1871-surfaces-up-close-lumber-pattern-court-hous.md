---
id: T-4168
title: 1871 surfaces up close: lumber pattern, Court House and landmark photo maps, cemetery track, Fort Wayne roof, Real Estate Journal band
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-13
pr: 2892
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T16:52:57Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

1871 surfaces up close: lumber pattern, Court House and landmark photo maps, cemetery track, Fort Wayne roof, Real Estate Journal band.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **W9** The target photo's corner-block band lettering (CHICAGO REAL ESTATE JOURNAL) (checked: not on dev) (source: PR 2718)
- **W10** Court House reads flat grey close up; landmark materials have no photo maps (source: PRs 2710, 2615)
- **W22** Horse-car track across the City Cemetery's graves; Fort Wayne freight depot's grass-like roof (Linux bake) (source: PRs 2854, 2852)
- **W25** Lumber up close still reads as a repeated pattern (the wear is one made pattern on every load of a kind). (source: PRs 2843, 2664)

## Notes

W22 needs a texture rebuild through the content bake, which CI can run (it rebuilt the cemetery's markers for PR 2848). W9 is the band lettering on Kevin's target photo (CHM ICHi-050225).

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Done (PR #2889, landed in dev in batch PR #2892)

Every picture is before (left) and after (right), noon 8 October 1871. All four items were still open on dev a7aaffabc.

**W25 lumber.** The dock and yard piles no longer tile in bands and each pile weathers by its own lot; flat-car lumber loads are packs in staggered courses; train cars' grime is seeded per car.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/lumber-pile.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/lumber-yard.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/lumber-cars.png?raw=true" width="900">

**W10 Court House and W22 Fort Wayne roof.** A landmark can opt into `"finish": "photo"` (CC0 ashlar, sooted limestone, slate). The Court House and both Fort Wayne freight depots do; the depot roofs are slate, no longer grass-like. Other landmarks byte-identical.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/court-house.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/court-house-ne.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/fw-roof.png?raw=true" width="900">

**W22 cemetery track.** North Clark's horse railway follows the City Cemetery's west front 4.5 m out, on a packed-earth roadbed, off the graves.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/cemetery.png?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/track.png?raw=true" width="900">

**W9 journal band.** CHICAGO REAL ESTATE JOURNAL lettered on the Dearborn and Washington corner block from CHM ICHi-050225.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c4f0567653542ab6c1920da3ea7e4ec368854d7e/evidence/T-4168/journal.png?raw=true" width="900">

**Leftovers (not ticketed):** the Fort Wayne depots' web GLBs grow about 1 MB each; the journal lettering is pale on pale stone and reads only close up; the pile change is modest on a single pile seen head-on; the cemetery roadbed stands in for a North Clark Street the plan does not draw there.

**Reopened 2026-12-13:** PR #2889 was closed without merging.
