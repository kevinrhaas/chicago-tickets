---
id: T-3991
title: "1871 searchable historical businesses in Go-to, Map and Navigator"
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-3803
opened: 2026-12-04
closed: null
pr: null
claimed_by: run 12/4/2026, 8:11:49 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-04T14:11:54.892Z
decision: null
decision_answer: null
---

Owner approved 2026-12-04, improvement #5. Own UI/index integration, not extraction or placement. Reuse existing data and flows while T-3989/T-3990 extend them.

**Initial code audit:** renderers/web/js/destinations.js createDestinations already accepts businesses and emits kind business/group businesses. goto.js has a searchable business filter and card-only path for unknown addresses. apps/map-view.js uses existing ctx.api.registry/navigation and ctx.actions.goTo; no need for a new search panel. Audit actual 1871 loader and current business index coverage; use existing 732 directory rows first. T-3968 sign Inspect and T-3978 Nearby are already merged; use their stable role IDs and existing input patterns.

**Acceptance**
- Expose named historical firms in existing Go-to/Navigator search by name, trade, old address, alias and proprietor if linked; filter documented versus reconstructed. Search multiple locations separately; unlocated firm opens cited record, never jumps to arbitrary coordinates.
- Map optional business layer with clustered/filtered pins, accurate confidence, source links, inspect and safe walk/Go-to actions. Distinguish business listing and rendered storefront location; map approximate positions honestly, no claim of exact lot. No generic fictive shop presented as attested firm.
- Reuse current 732 records and accept new catalog/crosswalk without UI changes. Stable IDs and deep links; keyboard, mouse, touch and controller parity, accessible layout and return to active jaunt. Avoid existing mobile Inspect overlap; coordinate rather than duplicate T-3968's remaining acceptance.
- Test search and map for named firm, multi-address firm, upstairs office, unlocated firm, generic trade and no results; desktop/phone, all tiers, memory/draw budgets, no new heavy geometry.

## Integration seam — 2026-12-04

`main.js` loads `businesses/index.json` only when the scene enables the businesses layer and passes it to `createDestinations`. The current destination adapter only resolves a premises location when its structure ID exists in the registry. Context frontage firms need a separate, explicit adapter for their resolved role/face/approach point (and card-only when unresolved); don't fabricate a structure ID or use the frontage midpoint as a safe walk target. Reuse existing business detail and confidence filters, rather than duplicating Go-to.

## Resumed dev integration audit — 2026-12-04

Read actual dev renderers/web/js/destinations.js and directory_fronts.json. The 732 catalog rows use address-specific IDs (e.g. b_f_norris_co_123_lake and b_f_norris_co_35_clark), so preserve the address IDs for existing links and introduce an explicit firm grouping only when supported. Found two additional concrete seams: business targets populate grade: b.grade, whereas search's reconstructed filter tests t.presence; the adapter must normalize the confidence field without changing the meaning of the existing 1835 grades. Also resolve() currently sends a non-structure target directly to its e/n without the structure blockedAt check; use the existing openNear/terrain routing path or a verified safe approach for frontage destinations, and keep unresolved entries card-only. Add regression cases for both, including same firm with multiple addresses. No code or gate status changed in this audit.

## Cloud integration verification — 2026-12-04

The integrated 1871 build exposes 755 address records. Desktop and phone browser runs entered through /1871/, searched the two Norris addresses and an upstairs office, opened an unlocated listing without changing position, used Map focus and storefront travel, and followed Clarendon House to James R. Long and back. Desktop also opened the shared address-specific 35 Clark link. Accessibility checks passed at 390 and 1280 pixels. The Light control on unmodified dev 8e7f652b64 recorded 2,093,011 triangles across three consecutive town frames with 727 driver draws at the spawn (900, −534). Its triangle ceiling is 1,305,000. The local implementation has not been merged; no exception to that ceiling was taken.

Matched 390 × 780 Chromium measurements at pose [900, -534, 5.06, 0, 0] on actual Light detail returned 2,093,011 triangles and 727 driver draws per frame for three consecutive drawn frames on both the pre-change dev control and the integrated candidate. The absolute limit is 1,305,000 triangles. The candidate remains blocked from merge. Desktop and mobile accessibility checks passed, including 98 card checks.

All four mandatory repository check parts returned PASS over the integration run (388, 386, 386 and 386 steps). Parts 3 and 4 were rerun following measured writer/step inventory and lot-input-checksum corrections. All 24,981 lot records and 413 household associations compared equal. Desktop Full and mobile Balanced visitor flows passed; the frozen mobile Balanced run opened a four-listing cluster and followed both scan references for the corrected Foote record. The separate phone Light ceiling remains exceeded. Code remains staged in the saved Chicago Cloud workspace, pending the release gate; no code PR or promotion.

Resumed on the existing verify/1871-business branch, fast-forwarded to bf2a37e065. The 701.80 MB candidate has been published locally for independent phone jaunt, tier and downtown memory measurements. T-4001 remains separately claimed. The staged candidate at this checkpoint is recoverable from refs/recovery/1871-business-bf2a37e0 in the saved Cloud checkout and the corresponding verified Git bundle.

Release checkpoint on dev 8ac910605f after PRs #2670 and #2675. All four business changes are staged together in the saved Chicago environment on verify/1871-business. Verified backup refs/recovery/1871-business-8ac9106 (a75a777aa711017edc36fa89269a96ed70eeed92) contains the index tree 51dd59384626a3c45d787befc497eef226cf6179. The bundle and binary patch are in /workspace/scratch/business-1871/head/. On the preceding bf2a37e065 candidate, the collapsed outing covered source disclosures, and a second Examine incorrectly saved Inspect as its return screen. The corrected phone test tapped two sources and their citations on each of two distinct signs, returned to Nearby with Examine focused and retained the same active stop. That build measured 2,096,877 triangles over three consecutive frames (1,305,000 ceiling). Current-head repeat pending; T-4001 remains separately claimed.

Exact published integration on 8ac910605f, 390×780 Chromium Light: the shared Nearby → Examine path passed for Peter Smith and upstairs Jenney, Schermerhorn & Bogart at the same active Opera House outing stop. Two source disclosures and their full citations were opened by touch in each record. Both Back buttons restored the dock with Examine focused and the same stop active. Zero application exceptions or failed assertions. The same build returned withinBudget=false for three consecutive freshly drawn frames at (900, −534), each 2,096,877 triangles and 729 driver draws, 791,877 triangles over the 1,305,000 ceiling. Screenshot, hit-test and frame reports are under /workspace/scratch/business-1871/head/ in the saved Cloud environment. Tests used software-rendered Chromium and emulated touch.

Ten-station 390×780 downtown mobile memory walk on candidate tree 51dd5938 (base 8ac910605f) completed with zero page errors, peak 945.2 MiB on returning downtown. This fits the old 1,125 MiB tool ceiling and exceeds the separate under-900 acceptance requirement. Desktop Full recorded 5,301,697 and 5,041,345 triangles at the named and generic storefront stands against 5,015,000, and 3,989,048 at the upstairs stand. Simulated standard controller A opened the upstairs J. K. Barry record and source. The active owner’s T-4001 draft PR #2678 reports improved mobile triangle readings but a 1,004.9 MiB peak and retains another known desktop runtime-switch issue. These observations remain blockers to release.

At 1280×800 in Chromium the shared Nearby → Examine route succeeded using a mouse for C. Blauer & Co. and keyboard for the upstairs Jenks & Bradley. A direct canvas click also opened C. Blauer & Co. during the Light probe. The Full simulated-controller path opened J. K. Barry and its source. Full direct mouse and keyboard probes timed out at other fixtures; the keyboard screenshot showed CHEESE opened. The desktop smoke as a whole remains red, including the triangle readings. No physical phone or controller result is claimed.

Draft for visibility: https://github.com/kevinrhaas/chicago/pull/2683 targets dev from verify/1871-business, head bcdb53376723098313eeb1568a9a40a0962099b0, built on the T-4001 merge 1c7ec5c07b. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47424112809 and requested content build https://github.com/kevinrhaas/chicago/actions/runs/47424179947 are pending. Natural downtown phone memory must remain below 900 MiB. Release acceptance and settlement remain open.

Draft #2683 advanced to 68c4b59b8212342288581e087c62b5a63740d1d4. On its preceding head all eight gate parts and aggregate passed. Natural phone memory peaked at 904.6 MiB (required under 900), and all 18 phone business tier stands passed. The separate content smoke exposed Guide covering Return from Sources. On the corrected CSS, a real phone-viewport tap closed the 898-record drawer and returned to the original stop. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47431046122 and content build https://github.com/kevinrhaas/chicago/actions/runs/47431091342 are pending. Draft and claims remain open.

The draft’s published branch is 3ff7c2af9f. Latest dev 79decda39b includes the new public facilities from #2682. Integration is staged at tree 0168c4a6db28c6f625b42ca63f39e694718ea841, touching the same 82 draft paths relative to dev. The source-use compiler passed on 898 sources; all 24,941 lots and 413 household placements match current dev. The recovery patch reapplied against 79decda39b to exactly that tree. All four local gate parts, exact final-head CI/content build and browser/performance acceptance remain outstanding. The prior natural phone measurements were 904.6 MiB on the draft and 920.1 MiB on clean T-4001. The corrected phone citation and return paths passed for both a ground-floor firm and an upstairs firm. Desktop Light exceeded its distant stand budget; desktop Full met its budget.

Published facilities checkpoint c8f0c32ac02b6981b509c72cb4309f59414238c2 on draft https://github.com/kevinrhaas/chicago/pull/2683. Its tree is 0168c4a6, independently recovered against facilities baseline 79decda39b; all four local parts passed, 1,549 steps in total. The exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47465968839 and content build https://github.com/kevinrhaas/chicago/actions/runs/47465993355 are running or queued. Before commit, the same tree reached 897.78 MiB on the natural phone walk and passed 35/36 business stands and both phone citation/Back routes. Desktop Light far and the formal whole-city overview exceed budget. Still pending are final-head validation, the newer dev changes including #2684 and #2686, renderer/QA dependency corrections, and applicable review. #2688 is separate and still open.

The reviewed arrival-caption correction passed 80 isolated visual checks. Runtime Light refresh and formal whole-city checks are under verification. On the prior business tree both cited firms opened from Nearby and Back retained the Opera House stop. A known quay defect is tracked separately in T-4019. The exact published c8f0c32ac0 ordinary gate passed all eight parts and aggregate. Content build 47465993355 remains incomplete. The published natural phone walk peaked at 999.16 MiB. Draft #2683 and all four claims remain open.

The c8f0c32ac02b6981b509c72cb4309f59414238c2 content-build desktop 1280×800 stage 1–2 failed one of 198 assertions. At the 1835 Sauganash Hotel the X-RAY view submitted 11,865 driver draws against its 8,900 limit, with 400 ghost targets, one ghost pass and 63 renderer calls in that pass. The driver's expanded multidraw tally and the renderer's pass tally use different units. The exact clean dev 07fa4d346cd90230e37efb5058f9056d6795d22f desktop 1–2 dispatch passed the same assertion and all 198 checks. The candidate content job uses a freshly baked published mirror; the clean dispatch publishes the assets in its checkout. The green comparison does not isolate the commit from the bake. Final-head required content smoke remains a release condition with the existing ceiling. No claim or status change. [Candidate content smoke](https://github.com/kevinrhaas/chicago/actions/runs/47465993355/job/145510672715) and [clean published-checkout smoke](https://github.com/kevinrhaas/chicago/actions/runs/47473787217/job/145528325567).

Focused testing subsequently reproduced 11,866 X-RAY driver draws at the same 1835 Sauganash pose on clean dev 07fa4d346c. T-4020 tracks the shared performance defect and its first/settled-frame acceptance. Final-head content smoke remains required.

The heading of the failed check names Sauganash framing. T-4020's camera evidence localizes the matched 11,865/11,866 draws to Hiram’s pending shore landing, E 785.211 / N 59.873, after that framing call. The hotel origin is E 101.4 / N −130.6. T-4020 retains the adverse landing view and adds separate verification of the true hotel stand.

T-4020’s isolated renderer correction passed full-resolution physical comparison on the actual c8 content artifact. Hiram landing X-RAY dropped from 11,865 to 8,596 driver draws; the true hotel from 4,550 to 2,393. Both preserved every RGBA byte and met the 8,900 draw ceiling. The Hiram landing still draws 4,580,705 triangles against its 3,870,000 triangle budget. Formal final-head checks, ticket review and the original business acceptance remain open.

Draft #2683 now publishes 375a5f6eb767efc31029848b9af5ffc77e814197 (tree 575ea462df8d). All four mandatory local parts passed, 1,555 steps. In an emulated phone browser all 18 business stands passed, both cited firms opened via Nearby → Examine, and Back retained Opera House stop 0. The staged natural walk peaked at 1,298.49 MiB against the strict 900 MiB limit; clean 07fa peaked at 945.37 MiB. T-4009 and T-4010 remain open. The next verified local tree 32fc013ee1d5 includes current dev c9b1fa5abb and the two-pose T-4020 repair. It preserves all 4,732 upstream people and 412 household assignments, and adds the same 27 documented individuals. Release and settlement remain pending. https://github.com/kevinrhaas/chicago/pull/2683
