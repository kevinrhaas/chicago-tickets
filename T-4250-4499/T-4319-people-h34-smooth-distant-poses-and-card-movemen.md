---
id: T-4319
title: People H34 — Smooth distant poses and card movement
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3248
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T01:52:17Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H34 · Smooth distant poses and card movement

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4289, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Standard and strong desktops use Full with different sharpness and worker settings. Pose strides, hair budgets and card poses constrain motion. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/device-profile.js#L241-L253). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Interpolate skipped actor poses at display time. Test directional atlas resolution and more walk poses only where visible. Include run, stop, carried object and seated silhouettes as needed.

**Start in** [crowd.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/crowd.js).

**Acceptance**

- [ ] A 4K lateral pan and follow pass has no obvious freeze, heading flip, half-cycle strobe or missing prop. Log projected height and cost at 30/50/70/110 m and confirm fallback budgets.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H34 review · 2026-12-16

H34 is partial. PR [#2974](https://github.com/kevinrhaas/chicago/pull/2974) provides eight interpolated shared walk samples. renderers/web/js/crowd.js still bakes idle and two walking poses for cards.

**Remaining work**

Run matched 4K lateral pan and follow shots with projected heights and costs at 30, 50, 70 and 110 m. Check freeze, heading changes, props, stop, run and seated silhouettes, including fallback budgets.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h34--t-4319) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H34 progress · 2026-12-20

[PR #3089](https://github.com/kevinrhaas/chicago/pull/3089) merged into dev. Far people now use more card poses and blend between them, headings wrap without flipping, and low-memory devices get the compact atlas. `tools/test_crowd_cards.mjs` covers this in the gate.

- Atlas memory: Light and Balanced are unchanged, so phones are unaffected. Full grows by 8.13 MiB, and by 13.54 MiB on 1871 with the run cycle. 1871 desktop was already over its 1675 line before this. Setting `CARD_RUN.full` to 0 holds the growth to 8.1 MiB.

**Still open:** the 4K lateral pan and follow on real hardware, with before and after footage, to judge freeze, heading flips, strobe and props. The shader has only been compiled by CI's browser smokes. Seated far people are still standing bodies sunk into their seats. Loads are drawn only to 260 m. Prerequisite T-4291 was not rechecked.

**Released 2026-12-20** (claim of run 12/19/2026, 7:51:50 PM CT): Card poses merged in PR #3089; the 4K pan and follow on real hardware and seated far poses remain

## Run cycle trimmed at Full · 2026-12-20
- On Kevin's decision (Dec 20, "Trim it"), Full no longer bakes the far-people run phases (`CARD_RUN.full = 0`); a far runner reads the walk's eight phases at a quicker rate.
- 1871 desktop card atlas at Full: +8.13 MiB (12.19 vs 4.06 MiB) instead of +13.54 MiB. Light and Balanced unchanged, so phones are unaffected.
- PR #3096 into dev.

## H34 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3213. Seated far people: on Full, the shared crowd bodies store a bench-sitting rest pose (same `bench` posture as the near figure) and the card atlas bakes one picture from it. The 1933 fair sitters and built figures held in bench, sit or bench_feet past their drawing range now use it at their near figure's seat height, so the hip matches at the hand-over. Gated by test_crowd_seated (far joints within 0.3 mm of the near figure; body below the seat behind the knees 15–21% → 0–1.5%). Memory: Light and Balanced unchanged; Full atlas +1.35 MiB plus about 0.2 MiB of stored animation.

Still open: on Light and Balanced a seated far person is still a standing body sunk to the hip; figures seated by a clip (drivers on a box); loads drawn past 260 m; the 4K pan and follow on real hardware with before and after footage.

**Released 2026-12-24** (claim of run 12/24/2026, 12:21:06 AM CT): H34 seated far poses merged into dev as #3213; hardware pans and lower tiers remain

## H34 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run: this Mac has no 4K display, and the repo has no pan-and-follow check.

Open: the 4K pan, and seated far people on Light and Balanced (code).

## H34 round 7 · 2026-12-24

[PR #3248](https://github.com/kevinrhaas/chicago/pull/3248) into dev. Far seated people now sit at Balanced and Light off the memory diet. Phones and weak computers are always on the diet, so they are unchanged. Far loads are drawn past 260 m for as long as they cover 1.5 px, out to the far edge. New `tools/qa_crowd_pan_follow.mjs` runs a 4K pan and follow on a stepped clock and reports flips, strobes, freezes, hand-over gaps, missing loads and sitters drawn standing. It also logs projected height and cost, and `REAL_GPU=1` runs it on hardware.

SwiftShader 4K results at Full, Balanced and phone, before and after: 0 flips, 0 strobes, 0 freezes. Sitters drawn sitting at Balanced went from 0 to 1,788 of 1,788 frames, and 350 m loads from 0 to 288 of 288. [Evidence](https://github.com/kevinrhaas/chicago-evidence/tree/7d5b57d6f8e77bfdbc5f736a36365507a8330a88/evidence/T-4319).

Still open: the pan and follow on real 4K hardware; seated far people on the memory diet (phones), which would cost about 1 MiB; drivers seated by a clip; dark patches through a long skirt's lap on the seated middle body.

**Released 2026-12-24** (hand-reopened after `done --pr`, as round 6 was): the real-hardware pan and the phone seats remain, so the merge must not settle the ticket done.

## H34 closed · 2026-12-26

Closed on Kevin's decision (2026-12-26, "Yes" to closing merged people tickets and moving what is left to the device-check ticket). Merged into dev as #3089, #3213 and #3248. Far seated people sit instead of standing in their benches on computers (not yet on phones), far loads stay drawn while they can be seen, and the 4K pan and follow showed no flips, strobes or freezes in the cloud's software renderer.

Far seated people, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7d5b57d6f8e77bfdbc5f736a36365507a8330a88/evidence/T-4319/seat70.png?raw=true" width=900>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7d5b57d6f8e77bfdbc5f736a36365507a8330a88/evidence/T-4319/seat200.png?raw=true" width=900>

On a phone, unchanged by this work (far sitters there are still on the T-4504 list):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7d5b57d6f8e77bfdbc5f736a36365507a8330a88/evidence/T-4319/phone.png?raw=true" width=700>

**Not done here, moved to [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md):** the checks by eye and on devices, and the small leftovers. The acceptance boxes above are not ticked for those.

## H34 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, Metal, headed Chromium 159, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27).

**The measured checks pass at 4K size; watching it move is still to do.** `REAL_GPU=1 qa_crowd_pan_follow.mjs`, 3840×2160 buffer, 300 frames each of pan and follow, on the check's own test ground, not in a town.

- No freezes, no heading flips, no backwards or jumping strides, and every bundle and board drawn from 30 to 350 m. Far seated people stay seated at Full.
- Crowd update cost p95 0.2 ms; the longest was 13.3 ms. Average height on screen was 92 px at 30 m, 58 at 50, 42 at 70 and 27 at 110.
- Stills were looked at, not footage, and this Mac has no 4K display.

![Pan and follow, cropped](https://github.com/kevinrhaas/chicago-evidence/blob/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27/hardware/h34-pan-4k.jpg?raw=true)

This ticket stays closed; what is left is on [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md).
