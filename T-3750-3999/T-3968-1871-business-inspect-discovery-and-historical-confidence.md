---
id: T-3968
title: "1871 storefront businesses: discoverable Inspect, directory citations and historical confidence"
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-3803
opened: 2026-12-02
closed: null
pr: 2632
claimed_by: interactive ChatGPT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-02T20:20:00Z
decision: null
decision_answer: null
---

Owner approved 2026-12-02: make historical business signs clickable and show the original address, directory citation, description and historical location confidence. T-3803 already delivered an Inspect card; extend and audit it rather than invent a second interaction system. T-3885 extended signage beyond detail rings; use the actual resolved sign plan for the front.

**Acceptance**

- In free exploration and jaunts, a named street-level or upstairs business can be discovered and deliberately inspected via mouse, touch, keyboard and controller through the existing Navigator; reuse T-3967 input and nearby-object conventions, no duplicate panel or unsolicited focus.
- Display name, trade/description grounded in the source, original pre-1909 address, directory edition, printed page and entry text with source link when available. Distinguish attested listing, inferred block/side and approximate front position, reconstructed sign design. If the sign is a wall advertisement for a nearby firm, distinguish advertiser from occupant. No invented biographies or exact-location claims.
- Generic signs identify a reconstructed trade only, without suggesting a verified proprietor or address. Where a building has multiple tenants, identify each without attributing one to another. Near and far signs must agree with the visible lettering; support all tiers and avoid per-sign heavy geometry or texture overhead.
- Test named, generic, upstairs, wall advertisement, distant frontage, and landmark cases, plus desktop/phone and controller interaction; record evidence and no material performance regression.

## Work in progress — 2026-12-02

Draft PR [#2632](https://github.com/kevinrhaas/chicago/pull/2632) adds card provenance and separates advertisers, generic storefronts and upstairs tenants. Tests added, not yet verified. Interaction discovery across mouse/touch/keyboard/controller, desktop/phone evidence and performance gates remain outstanding. Do not merge before all acceptance is satisfied.

## In progress — 2026-12-02

Draft PR #2632 implements clearer attested listing versus inferred location, generic trade, upstairs tenant and wall advertiser provenance in the existing Inspect card, with regression assertions. Still needs all input/discovery paths checked (coordinate T-3967), desktop and phone visual checks and performance evidence. CI queued; not ready to merge.

## Work in progress — 2026-12-02

[Draft PR #2632](https://github.com/kevinrhaas/chicago/pull/2632). Added direct ray-picking of actual visible batched sign quads (including projecting signs, upstairs boards and wall advertisements), click-specific business titles, hidden/burnt sign exclusion, and filtering of undrawn sign plans. No new draw meshes or textures; added vertex-range metadata and regression assertions. Latest head 37eb2eb; real CI and browser/memory evidence pending. Controller/Navigator integration still depends on T-3967 draft PR #2630: existing hitUnderAim/nearbyTargets already discovers a context hit, but inspectHit still falls back to the floating card for dynamic records. Integrate with the existing Navigator after #2630 lands, then verify all four inputs.

2026-12-02 — Recovered existing PR #2632; T-3967 #2630 has merged and dev now routes dynamic Inspect records through Navigator, including Nearby and hand inspection. Added stable role-specific IDs for upstairs/advertiser/landmark records and regression assertions. Added draft-only real published-mirror desktop/mobile Playwright evidence workflow (mouse, touch, keyboard, simulated standard controller, source link, tier screenshots, heap/draw readings). Current head `5cb64fac03fa3758c9bdea52aea6dfc23affd27c`; [evidence run](https://github.com/kevinrhaas/chicago/actions/runs/46990419065), [gate](https://github.com/kevinrhaas/chicago/actions/runs/46990419012), [moving frames](https://github.com/kevinrhaas/chicago/actions/runs/46990419337) queued/pending; earlier head gate and moving frames green, not transferable. No reviews or unresolved threads reported; branch protection requirements not independently exposed. Local clone DNS unavailable, so full local check.sh could not be run. Browser harness still needs actual successful results, including Nearby/jaunt and memory acceptance; remove temporary evidence workflow before readiness. Retain draft and existing claim; no merge.

2026-12-02 — Inspected actual previous-head jobs: all eight gate parts and aggregate gate passed (46990419012); moving-frames and upload-release passed (46990419337). Both desktop/mobile evidence jobs timed out/cancelled during sign search, and artifact steps were skipped (46990419065); no browser acceptance claimed. New head `331a7e47c976cd29e02ecbbf8f5f6e7de6fc90c0` adds bounded and logged search, camera-only draw hold during candidate search (same pattern as smoke_renderer.mjs), real draws before statistics/screenshots, polling rather than per-frame waits, partial report checkpointing, and delays stopping the loop until entry. [New browser evidence](https://github.com/kevinrhaas/chicago/actions/runs/47003467920), [gate](https://github.com/kevinrhaas/chicago/actions/runs/47003467966), [moving frames](https://github.com/kevinrhaas/chicago/actions/runs/47003467919) are queued/running, not green. PR currently reports mergeable, still draft; no submitted reviews/threads. Content build and required review policy not independently verified. Nearby/jaunt, all-input and tier visual/performance acceptance still pending; emulated phone/controller is not a physical device. Local clone DNS unavailable; retain existing claim and do not hand off to merge-ready automation.

2026-12-02 — Actual head 331a7e4: all eight gate parts and aggregate passed ([gate](https://github.com/kevinrhaas/chicago/actions/runs/47003467966)); moving-frames passed but upload-release cancelled ([run](https://github.com/kevinrhaas/chicago/actions/runs/47003467919)). [Browser evidence](https://github.com/kevinrhaas/chicago/actions/runs/47003467920) completed red on both desktop and mobile: no sign hit in any tier, no input acceptance or screenshots, only partial heap reports. Identified a test-harness defect: second teleport without altitude lands the walker, so its aim was calculated from a different eye height. New head `96a1fbff9abe447abbc49451030326c9112f573d` keeps both teleports on foot, uses the real sign quad normal (including side walls), expands street sign forms and records blocked/hidden/occluded/missed candidates and projected NDC. [Browser](https://github.com/kevinrhaas/chicago/actions/runs/47013160492), [gate](https://github.com/kevinrhaas/chicago/actions/runs/47013160467), [moving frames](https://github.com/kevinrhaas/chicago/actions/runs/47013160479) queued. This is a diagnostic correction, not evidence that production picking works. Draft remains; all-input, Nearby/jaunt, memory comparison, required review/content build and final checks still outstanding.

2026-12-02 — Head 96a1fbf: [all eight gate parts and aggregate](https://github.com/kevinrhaas/chicago/actions/runs/47013160467) and [moving-frames/upload-release](https://github.com/kevinrhaas/chicago/actions/runs/47013160479) succeeded. [Browser jobs](https://github.com/kevinrhaas/chicago/actions/runs/47013160492) found real sign hits (desktop J. B. Dudley glass, mobile William Sharp fascia), but both failed the light triangle ceiling before input tests; no full Inspect acceptance. T-3969's base/candidate evidence independently shows dev already exceeds that ceiling at certain storefront stands. New head `238a272433c18487e3c724269870fd169623fde4` records the full budget failure while collecting independent input, tier and memory evidence, with final assertion retaining red status; individual interaction failures are logged and screenshotted rather than aborting all other tests. No budget relaxation. Local check.sh unavailable; no reviews/threads returned; content build and required review policy not independently established. Retain draft/claim; do not merge.

2026-12-02 — Actual head 238a272: [gate](https://github.com/kevinrhaas/chicago/actions/runs/47021098836) all eight parts and aggregate green; [moving frames and upload-release](https://github.com/kevinrhaas/chicago/actions/runs/47021098875) green; [browser](https://github.com/kevinrhaas/chicago/actions/runs/47021098883) red. Mouse/keyboard/simulated controller worked across tiers; mobile tap reached Inspect but visible-name assertion failed balanced/full, consistent with the existing Inspect view deliberately remembering its last tab for the same ID (William Sharp, Sources selected in light). New head b00414ca446e574004d7743da830b405451c9c73 requires the panel visibly open, returns via real Overview tap/click if the remembered tab is not Overview, uses real Sources tap/click and requires every input in every tier. This is a test-harness hypothesis, not yet a confirmed production fix. [Browser](https://github.com/kevinrhaas/chicago/actions/runs/47033940310), [gate](https://github.com/kevinrhaas/chicago/actions/runs/47033940313), [moving frames](https://github.com/kevinrhaas/chicago/actions/runs/47033940385) queued. Absolute triangle overages remain red; no threshold relaxation. Nearby/jaunt, full visual and memory acceptance, content build and required review policy still outstanding. Local git DNS failed again; retain claim and draft.

2026-12-03 UTC — Actual head b00414c: [gate](https://github.com/kevinrhaas/chicago/actions/runs/47033940313) all eight parts and aggregate green; [moving frames/upload-release](https://github.com/kevinrhaas/chicago/actions/runs/47033940385) green. [Desktop/mobile browser evidence](https://github.com/kevinrhaas/chicago/actions/runs/47033940310) now records all 12 required device/input/tier combinations, including touch in all three tiers, with six sign cases per device/tier and source-link assertions for named/upstairs cases. No interaction failure remains in this matrix; both jobs still red on absolute triangle budgets (light desktop named 2,787,080 versus 1,305,000 ceiling). Nearby/jaunt, comparative memory and visual acceptance, required review/content build and final checks remain open. No submitted reviews or review threads. No new code this run; retain draft/claim, do not merge. T-3969 comparison confirms base already exceeds light budgets; no thresholds relaxed.
