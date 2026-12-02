---
id: T-3961
title: 1871 rooftop flags flutter in the wind with period-correct 37-star colours
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-02
closed: 2026-12-02
closed_at: 2026-12-02T19:09:25Z
pr: 2626
claimed_by: run 12/2/2026, 11:08:47 AM CT
claimed_run: null
blocked_on: null
claimed_at: 2026-12-02T17:08:47.639Z
needs_bake: false
---

Kevin reports the flags above 1871 buildings appear rigid (Madison Street between State and Wabash in his screenshot). Reuse Fort Dearborn's existing flag animation, preserving the flag appropriate to each scene date. Owner explicitly requests filing, claiming and working this through the ticket system.

**Acceptance:**
- All 1871 rooftop flag instances use the existing animated cloth path, including flags authored by the landmark generator; remove any overlapping rigid cloth.
- U.S. flags in the 1871 scene have 37 stars and 13 stripes; retain the distinct 1812 and 1835 patterns. The 37-star period is 4 July 1867–3 July 1877 (Smithsonian: https://www.si.edu/spotlight/flag-day/flag-facts).
- Observe moving cloth at a representative rooftop in desktop and 390×780 published views; holding animation freezes the cloth and resuming advances it.
- Use shader animation with no per-frame geometry uploads; pass the complete project gate and applicable smoke, and merge a focused PR into dev.

Existing flag work: T-2124 / PR #459 (fort flutter), T-2333 / PR #672 (cloth and halyards). These are done; no open flag-specific ticket or open flag PR was found.

Operational note: the Cloud runtime tools are not attached to this chat, and the local shell cannot resolve GitHub. Ticket writes use the connected GitHub API with an expected-head lease, keeping the same separate-repository, atomic-main-commit claim semantics.

## Prepared fix and validation — 2026-12-02

Four rigid rooftop flags converted: McVicker’s Theatre, Crosby’s Opera House, Tremont House and the Merchants’ Insurance Building. Source records, phase sidecars, master/compressed GLBs and manifests are prepared, using the existing Fort Dearborn cloth shader and the period 37-star/13-stripe pattern.

Durable recovery patch, base SHA, completed checks and exact remaining work: [T-3961 checkpoint](https://github.com/kevinrhaas/chicago-evidence/tree/44cae4614762aafe773087ecbde81f8bf92b058f/evidence/t-3961-rooftop-flags-2026-12-02). The patch readback matches and its `git apply --check` passed.

Original master and compressed models reproduce byte for byte; baseline input hashes match. New geometry has no rigid cloth; the actual flag factory receives each anchor, advances/holds its shader uniform, and performs no position uploads. Canvas was stubbed for this wiring check.

**Not done:** complete project gate and published desktop/mobile rendering. Local HTTP binding is denied and Chromium startup fails before an app frame; Cloud runtime tools are absent. No code PR, merge or deployment is claimed. A local pre-commit-gate exception for full GitHub CI was requested; the input control returned no answer, which is not approval. This is a technical hold, not a completed ticket or a live unattended claim.

## Owner-approved continuation — 2026-12-02

Kevin explicitly approved using GitHub CI in place of the unavailable local pre-commit gate and instructed: "merge to dev when green"; then confirmed "yes you May use GitHub CI for those checks, then merge to dev when green". Reclaimed to open the focused code PR, validate it in CI, and merge only after passing checks. The approval does not waive assertions or authorize production promotion.

## In review

Code PR: https://github.com/kevinrhaas/chicago/pull/2626 . Full CI and applicable published smoke are required before the owner-authorized dev merge; no production promotion.

## CI evidence — 2 December 2026

- [All eight native gate parts passed on the prepared flag source](https://github.com/kevinrhaas/chicago/actions/runs/46933591862), commit `5a2722266d5b5195214e7cf68cc2af1b22d1ebb0`.
- [Real Chromium moving-frame probe passed](https://github.com/kevinrhaas/chicago/actions/runs/46933942636): all four compressed rooftop GLBs at 1280×800 and 390×780; one 37-star/13-stripe cloth each; held canvas frames identical, moving frames different; no position-attribute uploads; zero page errors. Input hashes pin the unchanged flag runtime and assets to the fix. [Sixteen before/after PNGs](https://github.com/kevinrhaas/chicago/actions/runs/46933942636/artifacts/15635517014) are retained by Actions (ZIP SHA-256 `7f32fbc2b32087e76c5c3471d2426622043944a9a96073bb3c4a1faffb7dba76`). The validation-only draft PR is #2627 and is not for merging.
- Merged current dev `dda0c11467400fbc1d2acf008245e8084e52d408` into the fix, keeping its omnibus/tunnel changes and both status notes. PR #2626 head is now `94ce1bb8f966daff365b5cd505936668d1a07b8f`; its [full gate](https://github.com/kevinrhaas/chicago/actions/runs/46934251157) and [published desktop/mobile core smoke](https://github.com/kevinrhaas/chicago/actions/runs/46933386048) remain pending. State stays review until the authorized green dev merge.

## Completed — 2 December 2026

[PR #2626](https://github.com/kevinrhaas/chicago/pull/2626) merged into `dev` at 2026-12-02T19:09:25Z as [`878edaa`](https://github.com/kevinrhaas/chicago/commit/878edaa74156542a38ba83e4fce3407b518eacbf).

[All eight native gate parts and their aggregate passed](https://github.com/kevinrhaas/chicago/actions/runs/46935220092) on the validated source head `f0650a3b83bd858ba56498a1e768dd048dcade7c`. [Published core smoke](https://github.com/kevinrhaas/chicago/actions/runs/46933386048) passed 190 checks at desktop and 390×780, with no failures or page errors. [Real compressed-model motion checks and PR-only preflight](https://github.com/kevinrhaas/chicago/actions/runs/46935240312) passed: all four flags move, hold reproducibly, use 37 stars and 13 stripes, and do not upload CPU position geometry. The normal PR workflow repeats the same gate on the same head; no assertion was omitted from the completed CI validation. Validation-only PR #2627 is closed unmerged.

Settlement follows `ticket.mjs settle`: retain the claim receipt, set the merged timestamp, and remove this ticket's queue line. Production promotion was not performed.
