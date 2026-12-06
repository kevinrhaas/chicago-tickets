---
id: T-3989
title: 1871 expand documented businesses beyond the eight downtown streets
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-3803
opened: 2026-12-04
closed: 2026-12-06
pr: 2683
claimed_by: run 12/4/2026, 8:10:05 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T17:36:47Z
claimed_run: null
claimed_at: 2026-12-04T14:10:07.575Z
decision: null
decision_answer: null
---

Owner approved 2026-12-04, interactive business improvements #3. Work in parallel with T-3990, T-3991 and T-3992; own directory ingestion and catalog records, not geometry, UI or person identity. Preserve T-3968/3969's 732 named firms and current placements; do not overwrite the historical trade weights.

**Initial research (2026-12-04):** current dev directory_fronts.json has 732 firms, 74 block faces and eight local streets. The retained citywide classified audit already records candidates outside those limits, e.g. Bradley & Banks at 40 and 48 W. Lake (Edwards p.977 OCR line 260040); Bader E. at 174 Cottage Grove av. (p.981 line 260835); Bagley Burton at 686 Archer av. (p.981 line 260836); Binninger Jacob at 241 W. Randolph (p.981 line 260846); Clark & Parish at 115 W. Madison (p.981 line 260861); Crowley & Kennedy at 259 Randolph (p.979 line 260386). These are candidate transcriptions, not yet independently verified firms or geocoded lots. Source edwards_chicago_directory_1871, original OCR SHA and locators in trade_weight_audit. Distinguish W. Lake from Lake; retain old numbers.

**Acceptance**
- Re-extract alphabetical/classified entries citywide from original Edwards OCR, retaining stable IDs, multiple occupants, addresses, raw entries, page/line, source IDs, trade and date. Deduplicate conservatively, audit ambiguous OCR and street aliases, preserve unresolved addresses rather than inventing places.
- Deliver a reproducible first expanded cohort on West Lake, West Randolph, West Madison, South Water and North Clark where evidence permits; count all accepted/ambiguous/rejected candidates per street and document remaining citywide coverage. Use original directory scans to verify a stratified sample. Do not impose an arbitrary target by inventing firms.
- Publish engine-neutral catalog rows for both located and unlocated firms; map placement is a separate crosswalk (T-3990). Search consumers T-3991 and proprietor T-3992 use stable IDs. Keep current 732 entries/locations intact; new signage only where location supports it. Avoid assigning shop signs to documented residential/park frontage (T-3984/3985).
- Generator reproducibility, schema/source validation, named assignment regression and desktop/mobile budgets; report exact before/after coverage and independent evidence.

## First candidate triage — 2026-12-04

Screened the 452 retained OCR examples from T-3969; 158 contain directional streets or other potentially out-of-core street mentions. [Candidate evidence](../evidence/1871-business-expansion-T-3989/candidates.json) retains the exact raw entry, OCR SHA, page and line, and candidate ID. This is a re-reading, not 158 newly verified businesses; the next pass must verify the printed pages, deduplicate and determine actual address coverage.

## Resumed candidate audit — 2026-12-04

Re-read the committed candidate evidence (blob 4e8694d8b9834ac408f3e4db4f1397dce204e2fb) and the actual dev directory_fronts.json (blob d534302e4ba17b1a4e067a0c180185dc2e34bf79; 732 rows). A strict numbered directional-address screening pass selects 58 unique OCR lines: W. Lake 12, W. Randolph 19, W. Madison 14, N. Clark 13, South Water 0. This is triage, not a new reading or verified count of firms. None of the 58 lines duplicates a listing line already in the current catalog. Across all 158 candidates, one exact line overlap exists (264489, Adams S. F. & Co., 151 and 153 Clark; s_f_adams_co_151_clark); firm/address identity duplicates can still occur across different OCR lines. No South Water text appears in the retained sample; extract it separately from the full OCR. Preserve directional qualifiers, multiple numbered addresses, raw text and line identifiers. Examples of multi-address entries requiring conservative handling: Fay J. W., line 264775; Baab Peter, line 282406; Flavell Georse W., line 287796 (OCR spelling uncorrected). Original scans remain to be checked; no catalog records promoted.

## Cloud integration verification — 2026-12-04

The integrated catalog has 755 address listings on 13 streets. Its first 23 additions have printed-page evidence and no assigned frontage. The original 732 stable IDs and 74 calibrated faces are preserved. The two sources for Dewitt C. Foote at 57 Randolph are printed pp. 325 and 996 (Archive images 318 and 993). The OCR form Poole remains an alias on the original ID. The original OCR reproduces the catalog byte for byte.

The recovered integration is staged against dev bf2a37e065. The pinned Edwards OCR reproduces the catalog on this base. All 732 preexisting IDs and 74 calibrated faces are preserved, and the 23 additional listings remain unlocated.

Draft for visibility: https://github.com/kevinrhaas/chicago/pull/2683 targets dev from verify/1871-business, head bcdb53376723098313eeb1568a9a40a0962099b0, built on the T-4001 merge 1c7ec5c07b. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47424112809 and requested content build https://github.com/kevinrhaas/chicago/actions/runs/47424179947 are pending. Natural downtown phone memory must remain below 900 MiB. Release acceptance and settlement remain open.

Draft #2683 advanced to 68c4b59b8212342288581e087c62b5a63740d1d4. On its preceding head all eight gate parts and aggregate passed. Natural phone memory peaked at 904.6 MiB (required under 900), and all 18 phone business tier stands passed. The separate content smoke exposed Guide covering Return from Sources. On the corrected CSS, a real phone-viewport tap closed the 898-record drawer and returned to the original stop. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47431046122 and content build https://github.com/kevinrhaas/chicago/actions/runs/47431091342 are pending. Draft and claims remain open.

The draft’s published branch is 3ff7c2af9f. Latest dev 79decda39b includes the new public facilities from #2682. Integration is staged at tree 0168c4a6db28c6f625b42ca63f39e694718ea841, touching the same 82 draft paths relative to dev. The source-use compiler passed on 898 sources; all 24,941 lots and 413 household placements match current dev. The recovery patch reapplied against 79decda39b to exactly that tree. All four local gate parts, exact final-head CI/content build and browser/performance acceptance remain outstanding. The prior natural phone measurements were 904.6 MiB on the draft and 920.1 MiB on clean T-4001. The corrected phone citation and return paths passed for both a ground-floor firm and an upstairs firm. Desktop Light exceeded its distant stand budget; desktop Full met its budget.

Published facilities checkpoint c8f0c32ac02b6981b509c72cb4309f59414238c2 on draft https://github.com/kevinrhaas/chicago/pull/2683. Its tree is 0168c4a6, independently recovered against facilities baseline 79decda39b; all four local parts passed, 1,549 steps in total. The exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47465968839 and content build https://github.com/kevinrhaas/chicago/actions/runs/47465993355 are running or queued. Before commit, the same tree reached 897.78 MiB on the natural phone walk and passed 35/36 business stands and both phone citation/Back routes. Desktop Light far and the formal whole-city overview exceed budget. Still pending are final-head validation, the newer dev changes including #2684 and #2686, renderer/QA dependency corrections, and applicable review. #2688 is separate and still open.

Integration now includes merged #2684 and #2688. All 23 classified source rows shared with the new occupancy data agree after correcting two printed addresses in the reviewed patch. Munson has no matching occupancy entry. The exact published c8f0c32ac0 ordinary gate passed all eight parts and aggregate. Content build 47465993355 remains incomplete. The published natural phone walk peaked at 999.16 MiB. Draft #2683 and all four claims remain open.

Draft #2683 now publishes 375a5f6eb767efc31029848b9af5ffc77e814197 (tree 575ea462df8d). All four mandatory local parts passed, 1,555 steps. In an emulated phone browser all 18 business stands passed, both cited firms opened via Nearby → Examine, and Back retained Opera House stop 0. The staged natural walk peaked at 1,298.49 MiB against the strict 900 MiB limit; clean 07fa peaked at 945.37 MiB. T-4009 and T-4010 remain open. The next verified local tree 32fc013ee1d5 includes current dev c9b1fa5abb and the two-pose T-4020 repair. It preserves all 4,732 upstream people and 412 household assignments, and adds the same 27 documented individuals. Release and settlement remain pending. https://github.com/kevinrhaas/chicago/pull/2683

## Verification at draft checkpoint 375e967fb0, 2026-12-05

[Draft #2683](https://github.com/kevinrhaas/chicago/pull/2683) now publishes [375e967fb055ddff8eac47fe9356e1f4a450382f](https://github.com/kevinrhaas/chicago/commit/375e967fb055ddff8eac47fe9356e1f4a450382f), tree `25e702536bac3156ca1f3ef08dbfb68e7cd5272a`. All four mandatory local parts passed, 1,555 steps. The [exact-head gate](https://github.com/kevinrhaas/chicago/actions/runs/47510565220) and [requested content build](https://github.com/kevinrhaas/chicago/actions/runs/47510569228) were still running at this update.

The catalog contains 756 distinct firm-address records. It retains 732 legacy frontage records and 24 unlocated transcriptions. Farmers Hotel at 192 West Randolph and Bradley & Banks at 46 and 48 West Lake open their source evidence without offering travel. Search also retains both printed scans for Foote and the OCR alias Poole.

Chromium measurements used the identical staged tree before its final commit stamp. All 18 phone business stands passed, with a Light maximum of 1,272,151 triangles. On desktop 17 of 18 passed. Northwestern on Full submitted 5,133,544 triangles against 5,015,000. The natural phone walk completed all ten stations at 988.08 MiB peak; clean harbor dev peaked at 992.74 MiB. Both exceed the strict sub-900 MiB release target. [Matched memory evidence](https://github.com/kevinrhaas/chicago-tickets/blob/b8039b55613777159ee016a41318af9a1b41e0a4/evidence/T-4009/2026-12-05-clean-33af-and-staged-25e.json)

An independent recovery patch replayed from [dev 18a00dd982](https://github.com/kevinrhaas/chicago/commit/18a00dd9826915a5d4ebb5e37fd5e934828b498a) to local tree `834b1606525ebe3fc59ede7b0b02140bc17071e2`, including the West Side revision and 90 additional structures. It preserves 756 firms, 4,712 people, 24,375 lot rows, 411 household assignments and 909 resolving sources. Catalog, placement, destination, occupancy and sign-card checks passed. This projection awaits full gates and browser and performance measurements on the new geometry. The ticket remains claimed.

## Published business checkpoint ad3db9acb6, 2026-12-05

[Draft #2683](https://github.com/kevinrhaas/chicago/pull/2683) publishes commit [ad3db9acb64786349711516c63feb6601ee9db33](https://github.com/kevinrhaas/chicago/commit/ad3db9acb64786349711516c63feb6601ee9db33), tree `756cdc206cdf99c298822f309932cf781faa6b97`, with dev `c6f6ef8cf7` as its second parent. All four mandatory local parts passed: 390 + 391 + 390 + 390 = 1,561 checks. The reconciled scene preserves dev’s 44,473 lot rows and 590 household assignments.

The catalog has 756 firm-address records, including 732 legacy frontage records and 24 unlocated transcriptions. The canonical source-use index passed with 910 resolving sources. The new Census household aggregates and Edwards residence rows are separate from the business catalog.

Release checks remain open. The earlier matched natural phone walk peaked at 989.43 MiB on staged `834b1606` and 1,024.74 MiB on clean `18a00dd982`, above the strict sub-900 MiB target. On tree `756cdc20` the adverse 1835 X-RAY view met the draw ceiling at 8,610 but reached 4,630,134 triangles against 3,870,000. The 1871 desktop and mobile performance budgets and hosted gate/content acceptance still require exact-head results. [Matched phone evidence](https://github.com/kevinrhaas/chicago-tickets/blob/91173b64f7e75d4a66a1b91b9c677fc3496a6dc0/evidence/T-4009/2026-12-05-clean-18a-staged-834b-crib-return.json) · [Same-tree X-RAY evidence](https://github.com/kevinrhaas/chicago-tickets/blob/6d7f1bbac5af1b521916fef5890d4e2cffc5f239/evidence/T-4021/2026-12-05-staged-756cdc20-hiram-xray.json) · [Hosted gate](https://github.com/kevinrhaas/chicago/actions/runs/47532582173) · [Content build](https://github.com/kevinrhaas/chicago/actions/runs/47532623335)

## Completion note (2026-12-06, PR #2683)

Merged to dev at 865dbcc9b on Kevin's call (2026-12-06). 756 searchable 1871 firms: 732 named firms placed on 74 block faces, 24 address-only listings that open a cited card instead of a map jump, and 28 sourced roles linking 27 people to 14 firms. The Navigator's Map has a Business listings filter (firm, trade or old address) with pins, Directory record and Go to storefront. Lapped onto dev by re-deriving the 1871 lots, occupancy, housing, residents, scene sidecar and source use; CI gate 8/8, content build and moving frames green on 47aa65f26. 1871 phone memory and Light triangles stay over, as they are on dev and main without this PR; that work stays with T-4009/T-4010. Before (dev) on the left, after on the right.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/c88fbb8320b58ca9c4e41905e1aea49970aa9e62/evidence/t3989-1871-business-2026-12-06/biz-desktop-before-after.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/c88fbb8320b58ca9c4e41905e1aea49970aa9e62/evidence/t3989-1871-business-2026-12-06/biz-phone-before-after.jpg?raw=true" width="640">
