---
id: T-3990
title: 1871 refine business locations from period maps, photographs and address anchors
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
claimed_by: run 12/4/2026, 8:10:19 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T17:36:47Z
claimed_run: null
claimed_at: 2026-12-04T14:10:20.756Z
decision: null
decision_answer: null
---

Owner approved 2026-12-04, improvement #4. Independent research/placement lane, coordinated with T-3989 catalog IDs and T-3738 old-number atlas. Do not rewrite existing geometry indiscriminately.

**Initial research:** directory_fronts.json already distinguishes listing, inferred face/position and reconstructed sign. Pilot north Lake between Dearborn and Clark: Bassett & Hammond 124 Lake (Edwards p.103 OCR line 19223) and Cogswell & Co. 120 Lake (p.1109 line 288397); the existing numbering evidence cites nypl_carbutt_lake_street_east_from_clark_stereo with numbers 124, 120 and 118 visible. Opposite corner B. F. Norris & Co. 123 Lake and 35 Clark (p.671 line 176589; p.1038 line 273625). Re-read actual photo and directory pages; do not upgrade exact coordinates merely from this summary. Other existing source candidates: nypl_carbutt_booksellers_row_state_street_stereo, nypl_carbutt_clark_street_north_from_washington_stereo, ruger_1868_chicago_panorama, jevne_almini_1866_chicago_illustrated, andreas_1885_v2_downtown_plates. Check date, rights, camera and spatial precision before use.

**Acceptance**
- Build reusable, source-cited business/address-to-frontage crosswalk distinguishing attested address, corroborated block/corner, inferred interval and surveyed/photographically solved lot (only if justified). Use independent anchors, historical numbering, actual period map/photo comparisons, residuals and conflicts; record unknowns and no false precision.
- Pilot Lake/Clark then Lake/State/Washington landmarks and subsequent commercial corridors supported by sources. Report per-grade before/after counts, evidence images/locators and unresolved cases; maintain stable firm IDs and don't treat a painted ad as occupancy.
- Renderer consumes optional crosswalk, preserves existing assignments unless an explicit evidence-backed correction is recorded. Coordinate safe walking approach points with T-3991, respect T-3984/3985 residential and open-land constraints. Visual compare desktop/phone and regression/budget gates.

## Resumed dev data audit — 2026-12-04

Confirmed actual stable frontage IDs in data/context/1871/directory_fronts.json (blob d534302e4ba17b1a4e067a0c180185dc2e34bf79): bassett_hammond_124_lake (lake_n_dearborn_clark, along 0.971), cogswell_co_120_lake (same face, 0.857), b_f_norris_co_123_lake (lake_s_dearborn_clark, 0.943), b_f_norris_co_35_clark (clark_e_lake_randolph, 0.026). The two Norris rows share the same alphabetical listing at line 176589; the Lake row also has classified line 273625. Treat the two premises keys as separate address views, not necessarily distinct firms. Existing along values are interpolated, not photographically solved coordinates. Source registry resolves nypl_carbutt_lake_street_east_from_clark_stereo (G90F179_027F), but the image endpoint could not be retrieved in this session; no confidence upgrade or geometry correction made. Preserve the existing face coordinates and keep a separately sourced placement crosswalk.

## Cloud integration verification — 2026-12-04

Seven existing address records were checked against directory pages, maps and photographs. Three have corroborated corners, one a corroborated block, two inferred intervals and one only an attested address. No lot was solved and no geometry moved. The photographed numbers 124 and 118 support the north Lake block; the intermediate reading does not establish Cogswell at an exact entrance. The crosswalk and historical-number residual checks passed.

The seven placement crosswalk checks passed on dev bf2a37e065 with the staged integration. All 24,966 newly regenerated lot rows and all 413 household assignments match that upstream version; only the lot input checksum changes.

Draft for visibility: https://github.com/kevinrhaas/chicago/pull/2683 targets dev from verify/1871-business, head bcdb53376723098313eeb1568a9a40a0962099b0, built on the T-4001 merge 1c7ec5c07b. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47424112809 and requested content build https://github.com/kevinrhaas/chicago/actions/runs/47424179947 are pending. Natural downtown phone memory must remain below 900 MiB. Release acceptance and settlement remain open.

Draft #2683 advanced to 68c4b59b8212342288581e087c62b5a63740d1d4. On its preceding head all eight gate parts and aggregate passed. Natural phone memory peaked at 904.6 MiB (required under 900), and all 18 phone business tier stands passed. The separate content smoke exposed Guide covering Return from Sources. On the corrected CSS, a real phone-viewport tap closed the 898-record drawer and returned to the original stop. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47431046122 and content build https://github.com/kevinrhaas/chicago/actions/runs/47431091342 are pending. Draft and claims remain open.

The draft’s published branch is 3ff7c2af9f. Latest dev 79decda39b includes the new public facilities from #2682. Integration is staged at tree 0168c4a6db28c6f625b42ca63f39e694718ea841, touching the same 82 draft paths relative to dev. The source-use compiler passed on 898 sources; all 24,941 lots and 413 household placements match current dev. The recovery patch reapplied against 79decda39b to exactly that tree. All four local gate parts, exact final-head CI/content build and browser/performance acceptance remain outstanding. The prior natural phone measurements were 904.6 MiB on the draft and 920.1 MiB on clean T-4001. The corrected phone citation and return paths passed for both a ground-floor firm and an upstairs firm. Desktop Light exceeded its distant stand budget; desktop Full met its budget.

Published facilities checkpoint c8f0c32ac02b6981b509c72cb4309f59414238c2 on draft https://github.com/kevinrhaas/chicago/pull/2683. Its tree is 0168c4a6, independently recovered against facilities baseline 79decda39b; all four local parts passed, 1,549 steps in total. The exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47465968839 and content build https://github.com/kevinrhaas/chicago/actions/runs/47465993355 are running or queued. Before commit, the same tree reached 897.78 MiB on the natural phone walk and passed 35/36 business stands and both phone citation/Back routes. Desktop Light far and the formal whole-city overview exceed budget. Still pending are final-head validation, the newer dev changes including #2684 and #2686, renderer/QA dependency corrections, and applicable review. #2688 is separate and still open.

Original classified pages confirm John Kessel’s Farmers Hotel at 192 W. Randolph and Bradley & Banks at 46 and 48 W. Lake. The staged integration targets address-only for both, removing two filler assignments. An independent comparison preserved all 2,639 other occupant/building/floor assignments. The exact published c8f0c32ac0 ordinary gate passed all eight parts and aggregate. Content build 47465993355 remains incomplete. The published natural phone walk peaked at 999.16 MiB. Draft #2683 and all four claims remain open.

Draft #2683 now publishes 375a5f6eb767efc31029848b9af5ffc77e814197 (tree 575ea462df8d). All four mandatory local parts passed, 1,555 steps. In an emulated phone browser all 18 business stands passed, both cited firms opened via Nearby → Examine, and Back retained Opera House stop 0. The staged natural walk peaked at 1,298.49 MiB against the strict 900 MiB limit; clean 07fa peaked at 945.37 MiB. T-4009 and T-4010 remain open. The next verified local tree 32fc013ee1d5 includes current dev c9b1fa5abb and the two-pose T-4020 repair. It preserves all 4,732 upstream people and 412 household assignments, and adds the same 27 documented individuals. Release and settlement remain pending. https://github.com/kevinrhaas/chicago/pull/2683

## Verification at draft checkpoint 375e967fb0, 2026-12-05

[Draft #2683](https://github.com/kevinrhaas/chicago/pull/2683) now publishes [375e967fb055ddff8eac47fe9356e1f4a450382f](https://github.com/kevinrhaas/chicago/commit/375e967fb055ddff8eac47fe9356e1f4a450382f), tree `25e702536bac3156ca1f3ef08dbfb68e7cd5272a`. All four mandatory local parts passed, 1,555 steps. The [exact-head gate](https://github.com/kevinrhaas/chicago/actions/runs/47510565220) and [requested content build](https://github.com/kevinrhaas/chicago/actions/runs/47510569228) were still running at this update.

Both printed address corrections remain address-only. The seven placement cases retain their evidence grades and original frontages. The later projection links the existing W. W. Egleston & Co. record at 147 State and William Newton & Co. at 54 Madison to their respective modeled stables. It preserves their named signs and separate firm and building cards. The model offsets accommodate neighboring geometry. Both exact lots remain unresolved.

Chromium measurements used the identical staged tree before its final commit stamp. All 18 phone business stands passed, with a Light maximum of 1,272,151 triangles. On desktop 17 of 18 passed. Northwestern on Full submitted 5,133,544 triangles against 5,015,000. The natural phone walk completed all ten stations at 988.08 MiB peak; clean harbor dev peaked at 992.74 MiB. Both exceed the strict sub-900 MiB release target. [Matched memory evidence](https://github.com/kevinrhaas/chicago-tickets/blob/b8039b55613777159ee016a41318af9a1b41e0a4/evidence/T-4009/2026-12-05-clean-33af-and-staged-25e.json)

An independent recovery patch replayed from [dev 18a00dd982](https://github.com/kevinrhaas/chicago/commit/18a00dd9826915a5d4ebb5e37fd5e934828b498a) to local tree `834b1606525ebe3fc59ede7b0b02140bc17071e2`, including the West Side revision and 90 additional structures. It preserves 756 firms, 4,712 people, 24,375 lot rows, 411 household assignments and 909 resolving sources. Catalog, placement, destination, occupancy and sign-card checks passed. This projection awaits full gates and browser and performance measurements on the new geometry. The ticket remains claimed.

## Published business checkpoint ad3db9acb6, 2026-12-05

[Draft #2683](https://github.com/kevinrhaas/chicago/pull/2683) publishes commit [ad3db9acb64786349711516c63feb6601ee9db33](https://github.com/kevinrhaas/chicago/commit/ad3db9acb64786349711516c63feb6601ee9db33), tree `756cdc206cdf99c298822f309932cf781faa6b97`, with dev `c6f6ef8cf7` as its second parent. All four mandatory local parts passed: 390 + 391 + 390 + 390 = 1,561 checks. The reconciled scene preserves dev’s 44,473 lot rows and 590 household assignments.

Egleston at 147 State and William Newton at 54 Madison retain their original directory IDs, signs, printed addresses and face geometry. The named stable models share their visitor destinations; their exact lots remain unresolved. Bradley & Banks at 46 and 48 West Lake and John Kessel’s Farmers Hotel at 192 West Randolph are address-only. Across the current 8,522 occupancy listings, only those two reviewed address rows differ from dev; only Bradley’s former filler assignment changed. The other occupant now shown at Kessel’s former filler is preserved with its own source line.

Release checks remain open. The earlier matched natural phone walk peaked at 989.43 MiB on staged `834b1606` and 1,024.74 MiB on clean `18a00dd982`, above the strict sub-900 MiB target. On tree `756cdc20` the adverse 1835 X-RAY view met the draw ceiling at 8,610 but reached 4,630,134 triangles against 3,870,000. The 1871 desktop and mobile performance budgets and hosted gate/content acceptance still require exact-head results. [Matched phone evidence](https://github.com/kevinrhaas/chicago-tickets/blob/91173b64f7e75d4a66a1b91b9c677fc3496a6dc0/evidence/T-4009/2026-12-05-clean-18a-staged-834b-crib-return.json) · [Same-tree X-RAY evidence](https://github.com/kevinrhaas/chicago-tickets/blob/6d7f1bbac5af1b521916fef5890d4e2cffc5f239/evidence/T-4021/2026-12-05-staged-756cdc20-hiram-xray.json) · [Hosted gate](https://github.com/kevinrhaas/chicago/actions/runs/47532582173) · [Content build](https://github.com/kevinrhaas/chicago/actions/runs/47532623335)

## Completion note (2026-12-06, PR #2683)

Merged to dev at 865dbcc9b on Kevin's call (2026-12-06). 756 searchable 1871 firms: 732 named firms placed on 74 block faces, 24 address-only listings that open a cited card instead of a map jump, and 28 sourced roles linking 27 people to 14 firms. The Navigator's Map has a Business listings filter (firm, trade or old address) with pins, Directory record and Go to storefront. Lapped onto dev by re-deriving the 1871 lots, occupancy, housing, residents, scene sidecar and source use; CI gate 8/8, content build and moving frames green on 47aa65f26. 1871 phone memory and Light triangles stay over, as they are on dev and main without this PR; that work stays with T-4009/T-4010. Before (dev) on the left, after on the right.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/c88fbb8320b58ca9c4e41905e1aea49970aa9e62/evidence/t3989-1871-business-2026-12-06/biz-desktop-before-after.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/c88fbb8320b58ca9c4e41905e1aea49970aa9e62/evidence/t3989-1871-business-2026-12-06/biz-phone-before-after.jpg?raw=true" width="640">
