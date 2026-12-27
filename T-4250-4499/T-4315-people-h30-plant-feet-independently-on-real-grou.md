---
id: T-4315
title: People H30 — Plant feet independently on real ground
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-26
pr: 3363
claimed_by: people tickets thread (project-thread-hs9g9v) 12/26/2026, 2:54:35 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-27T02:07:17Z
claimed_run: null
claimed_at: 2026-12-26T20:54:36.215Z
decision: null
decision_answer: null
---

## H30 · Plant feet independently on real ground

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4313. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P3 P4 P9](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Probe heel and toe against planks, treads, slopes and moving decks. Adjust hips and ankle orientation with reach limits. Fix the Pullman courtyard drop and separate the 1812 runner destination from the overlook camera. Own the surface and destination portions of T-3553 P3/P4/P9.

**Start in** [humans.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/humans.js).

**Acceptance**

- [ ] Record routes in both directions. No airborne runner or sudden 23 cm drop. Loaded shoe gaps and penetrations below 10 mm p95 on supported surfaces. Preserve the far crowd at plank edges.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H30 review · 2026-12-16

H30 is partial. PR [#2993](https://github.com/kevinrhaas/chicago/pull/2993) samples stepped support and the gait suite covers a moving deck. T-4393 improves flat shoe height only. It still permits a brief 11.82 mm gap on an interpolated child walk. T-4393 is a separate candidate at this review.

**Remaining work**

Trace heel and toe on real treads, slopes, planks and decks both ways. Check Pullman’s 23 cm drop, the 1812 runner destination and far edge visibility. Report p95 gaps and penetration below 10 mm.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h30--t-4315) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H30 progress · 2026-12-21

PR [#3117](https://github.com/kevinrhaas/chicago/pull/3117) merged into dev (squash 1e4269c7). Each planted foot now reads the real ground under its heel, ball and sides; slopes lie along the shoe, nosings and kerbs stand the foot on the higher side, and the hips come down to the lower stance foot. `standOn` eases the root onto a path's height a step at a time, and crowd walkers read the walk 0.6–3 m ahead. The 1812 Errands covered-way stop now stands the visitor on the ground by the sally port (new anchor `first_fort_sally_port`). Merged on top of H28's foot timing (T-4313).

**Evidence**

- `tools/human_ground_trace.mjs` traces four bodies over the 1904 Kimball stoop, the 1812 river bank and an 1871 plank edge, both ways. p95 planted gap and penetration ≤ 3.1 mm (worst frame 8.4 mm), down from 160–170 mm sinking on the stoop. Largest one-frame root move 34 mm (was 159). Gated by `test_human_ground_trace.mjs` (127 checks).
- `qa_human_landing --check`, `test_human_gait`, `test_crowd` and `check_jaunt_views` pass on the merged head.

**Still open**

- Node only: no device or visual review.
- Pullman's 23 cm drop is partly done: the groom's staged mark sits on the conservatory floor grid and his walk goes off its edge; moving the mark needs in-app review.
- The 1812 runner stop's framing needs in-app review.
- Far edge visibility is not measurable in Node.
- Not covered: moving decks, running, idle stance on steep cross-slopes (clipped at 20° roll), and toe dips of up to 133 mm for a few frames at impact on the stoop.

**Released 2026-12-21** (claim of run 12/20/2026, 5:05:35 PM CT): H30 ground-reading feet merged to dev (#3117); device and visual review still open

## 1871 review · 22 December 2026

Use the [T-4486 street circuit](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/T-4486/README.md) for the 1871 grade check. Record a planted shoe through a real plank edge or approach ramp in both directions, with a moving pedestrian on screen. Log gap, penetration and slide through contact and release against the existing tolerances. The level-ground sample does not establish behavior on a change of grade. Keep the other eras and the outstanding device review in scope. T-4323 owns contact shadows.

[Citywide review](../evidence/1871-photo-review-2026-12-22/README.md)

## H30 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3210. Feet now stay on the ground at landing, when standing, and on decks (human-gait.js, humans.js deckGround, fleet-helm.js actor.deck):
- Landing reads the ground where the heel actually lands, a planted foot is no longer clamped to reach, and swing clearance checks the pitched toe. Worst planted-shoe dip on the Kimball stoop 137.6 → 4.6 mm; swinging toes 73.7 → 36 mm worst.
- Standing soles are fitted to the ground under each: on the 20% 1812 bank the worst sunk heel 69 → 3.1 mm, across the slope 60 → 3.1 mm.
- Deck hands on a heeled deck under way 6–12 mm into the deck → 2.4 mm or less.
test_human_ground_trace now covers cross-slope, worst-frame stance (≤10 mm) and swing (≤50 mm), standing soles and deck hands (314 checks).

Still open: Pullman's staged mark, the 1812 runner framing, the far crowd as seen in the app, walking on a moving deck (no figure does yet), views in motion and device review.

**Released 2026-12-24** (claim of run 12/23/2026, 10:49:58 PM CT): H30 landing, standing and deck feet merged into dev as #3210; staged marks and views remain

## H30 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here beyond the general motion audit.

Open: Pullman's mark and the 1812 runner framing need in-app review; views in motion and a phone.

## Finding from T-4316 · 2026-12-24

Sweeping `qa_human_ground_trace.mjs` over walker ids (the instance id with `#0`-`#7` appended; 3 grown bodies × 4 fixtures, dev `8a8d672fc`): going down Kimball's stoop a planted heel can land inside the riser behind it, 146 mm for five frames at impact (private `#7` on dev; John Glessner `#2` and Mary Reynolds `#2` on the 1871 plank edge, 164 mm, with a 4 % step of their own). And a child's swinging shoe going down the stoop brushes a nosing for a frame by 20-46 mm on dev depending on id, up to 69 mm with a step moved 4 %. The gate passes because each body is traced at one pinned id. [Evidence](https://github.com/kevinrhaas/chicago-evidence/tree/ac97309d1361d63dbe997283d09f472887a575c9/evidence/people-gait-step-T-4316-2026-12-24) (Limits).

## H30 progress · 2026-12-26 (stairs, and the groom's mark)

[PR #3363](https://github.com/kevinrhaas/chicago/pull/3363) (merged into dev 2026-12-27). Coming down a step no heel lands inside the riser behind it (143 to 155 mm before), and a swinging shoe cuts a tread's edge by 29 mm at most (53 mm before): 512 walks, four bodies, sixteen gaits, a stoop and a plank edge, both ways.

The Pullman groom's mark was on the conservatory floor, 2 m above the yard. He now comes through the middle of the yard's gate and stands in the yard.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e5b4c8d987f2ea1cad31dea68174c50aef33dfcb/evidence/T-4315/gr.png?raw=true" width="900" alt="The Pullman groom, before on the conservatory floor and now in the yard">

- Left, by eye on a device (T-4504): the 1812 runner stop's framing, and stairs in motion.
