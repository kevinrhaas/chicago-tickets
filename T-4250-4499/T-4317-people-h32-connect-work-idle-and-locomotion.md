---
id: T-4317
title: People H32 — Connect work, idle and locomotion
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-25
pr: 3229
claimed_by: run 12/24/2026, 2:55:30 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:02Z
claimed_run: null
claimed_at: 2026-12-24T20:55:32.829Z
decision: null
decision_answer: null
---

## H32 · Connect work, idle and locomotion

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4307, T-4314. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P5 P6](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Blend into gardening, sweeping, carrying, resting and standing up using support contacts. Review five flagged work spans. Attach props once across crowd promotion and set-down. Own the activity spans and basket lifecycle from T-3553 P5/P6. Reuse hand sockets.

**Start in** [human-motions.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-motions.js).

**Acceptance**

- [ ] Every flagged span has a supported task or documented rest. No instant reset, sliding kneel, duplicated basket or tool persisting after release. Repeat interruption mid-action ten times.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H32 review · 2026-12-16

H32 is partial. The current task fixture recognizes 343 of 349 work spans across 43 kinds. PR [#2986](https://github.com/kevinrhaas/chicago/pull/2986) preserves the shoulder bundle anchor in handoffs.

**Remaining work**

Reconcile all six unassigned spans against the five originally flagged. Document rests or add tasks. Repeat ten interruptions with support, basket, tool release and single attachment checks.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h32--t-4317) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H32 progress · 2026-12-21

Merged into dev as PR [#3115](https://github.com/kevinrhaas/chicago/pull/3115) (squash 16ef29f2). Node evidence only, so the ticket stays open.

**Done**

- All six unassigned spans now have a task. New `hay` and `quench` tasks, with tongs and trough props, cover the spans that had none.
- A new interruption test repeats a mid-action interruption on each task. It found five bugs (support release, prop left in hand after release, duplicate attach on promotion, reset on stand-up, set-down order), now fixed in humans.js, human-gait.js, human-tasks.js, human-days.js and task-props.js.
- People tests (tasks, stalls, LOD park, ultra budget, motion regression, frame time) pass on dev merged with this change.

**Remaining**

- A basket set down in the crowd is still open (T-3553 P6).
- Matched before and after views in motion on a real browser and phone, which the acceptance asks for.

**Released 2026-12-20** (claim of run 12/20/2026, 5:05:38 PM CT): H32 partial: #3115 merged (all spans assigned, interruption test, 5 fixes); basket set-down and visual review remain

## H32 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3208. The basket leftover (T-3553 P6) turned out to be the 1904 Prairie Avenue maids drawn on the errand body with the basket hidden: in the middle crowd tier (28–110 m) all ten carried a skin-coloured basket that vanished as they came close, and up close each held an empty fist out. The basket and its cloth are now "carried" pieces with their own points in the shared crowd body, a hidden carried piece is not drawn in the middle tier, and a whole figure whose dress hides the basket no longer takes the basket hold. Gated by test_crowd_basket (bake, hand on handle, 80 maid-and-season cases, boundary crossings both ways). The errand body gains 8 shared points; nothing per figure.

Still open: the far card still shows the basket past 110 m (about 3 px); the maid's arm swing comes from the baked walk clip; views in motion and device review.

**Released 2026-12-24** (claim of run 12/23/2026, 10:50:04 PM CT): H32 crowd basket merged into dev as #3208; far card and views remain

## H32 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`qa_human_tasks_t3553.mjs` drew every task for two bodies on Metal with no page errors (360 stills). No one has judged the pictures.

Open: far-card basket (code), views in motion and a phone.

## H32 far card · 2026-12-24

PR [#3229](https://github.com/kevinrhaas/chicago/pull/3229) into dev. The far card is no longer one picture per body. A dress that leaves slots out (the maid's set-down basket and cloth, dressSlots flag 2) draws from its own atlas row, the same body baked with those slots discarded (bake `uGone`). test_crowd_basket part D gates it (fails on dev). Before/after on WebGL, desktop and phone: [evidence](https://github.com/kevinrhaas/chicago-evidence/tree/25a695b45f3163b906bd45b3bb7953772bd666fc/evidence/T-4317) (`tools/qa_crowd_card_basket.mjs`).

Open: views in motion on real hardware and a phone. Pre-existing, not new: a dark red patch at the maid card's waist, before and after (her belt colour through the card mask, by the look of it).

**Released 2026-12-24** (claim of run 12/24/2026, 12:34:22 PM CT): H32 far card in PR #3229; views in motion on real hardware and a phone remain, so the ticket stays open

## H32 views in motion · 2026-12-24

PR [#3229](https://github.com/kevinrhaas/chicago/pull/3229) into dev, second part. Each of the eight kinds of work the audit names was filmed through its joins for a maid and a man (`tools/qa_task_blend_t4317.mjs`: at work, called away, work taken up, on to the next place, work over; software renderer, desktop and phone windows).

Found: a broom, rake or hoe jumped between its carry and the work. Off a skirted figure's shoulder the handle went 116 degrees round in one frame at 30 Hz, a man's 40 to 50 degrees at his side, the hand half a metre off the handle meanwhile, and back the same way when the work was left. Fixed: the tool is swung over about 0.6 s in the fist that carries it, tipped forward over the top off a shoulder, and the hands close on it as it comes. `test_human_task_interrupts.mjs` now holds no tool flip and the carrying hand by the handle; dev fails both.

The other six kinds (weeding, the axe, the wood haul, the pail, the pedlar's basket, the smith's tongs) showed no jump, sliding kneel, or tool left behind.

Before (top) and after, the final build (see the leftovers round below). The rake put by, desktop window:

![rake, desktop](https://github.com/kevinrhaas/chicago-evidence/blob/ba4fa8466f813985781a354128c0222b0b4ec028/evidence/T-4317/rd.png?raw=true)

The broom put by, phone window:

![broom, phone](https://github.com/kevinrhaas/chicago-evidence/blob/ba4fa8466f813985781a354128c0222b0b4ec028/evidence/T-4317/bp.png?raw=true)

The far card, before (left pair) and after, from the first part of the PR:

![far card, desktop](https://github.com/kevinrhaas/chicago-evidence/blob/25a695b45f3163b906bd45b3bb7953772bd666fc/evidence/T-4317/fd.png?raw=true)

Films, before and after side by side: [desktop](https://github.com/kevinrhaas/chicago-evidence/blob/ba4fa8466f813985781a354128c0222b0b4ec028/evidence/T-4317/swing-desk.mp4), [phone](https://github.com/kevinrhaas/chicago-evidence/blob/ba4fa8466f813985781a354128c0222b0b4ec028/evidence/T-4317/swing-phone.mp4).

Left as they are, no tickets: the swing is brisk (0.6 s inside the shared 0.7 s ease); the shouldered tool settles for a second after the swing; a skirted figure carries a trowel before her waist (the owner's earlier ruling); the kneeling maid's apron shows a dark triangle where the skirt comes through (clothing); the far card's dark red waist patch. A real phone in the hand is the owner's look.

Run on real hardware too, the same day: an M5 Max on Metal, 30 Hz, desktop and phone windows, dev against the PR at 3cc062557. Before jumped in one frame at every join; after swung in the fist with no jump. The frames showed the turn bunched into the middle of the swing and the rake's handle close to her cheek: both fixed in the PR's last commit (the turn spread over the whole swing, 23 degrees a frame at most for the maid; the handle tipped a little out to the side). Left: for about a tenth of a second as the rake is lifted, its upper end passes close by her right hip.

## H32 swing leftovers · 2026-12-24

The owner: "Keep going". The three leftovers of the swing, measured frame by frame and fixed in the same PR 3229:

- **The handle slipped through her hand.** Mid-swing the rake's fist went 0.4 m toward its head and the handle's end came out 0.3 m behind her for about seven frames. The fist now slides from the carry's hold to where it last held the tool at work; where the handle comes over level it is let through only as far as keeps its end out of her (`clearBehind`).
- **Brisk.** Long tools take their own ease (`LINE_EASE_S`, 1.1 s); every other kind keeps 0.7 s.
- **Settling late.** The turn out of the skirt is taken only next to the carry, at a hand's rate, and let go on the way to the work: no drift after shouldering. A man's upright broom leans out before him as it crosses (`SWING_LEAN`); it went through his chest and face.
- **With the hands-on-tools change (T-4307, PR 3246)**, merged in: the fist's own line is read as the work's hold has it during the swing, and the tool laid on it flipped 80 to 176 degrees in a frame. The swing leaves from the keyed carry lie instead.

`test_human_task_interrupts` now also holds that the handle never slips more than 8 cm through the fist, the turn at 30 degrees a frame (was 40) and the hand within 0.16 m (was 0.26). Measured on the merged build over 240 interruptions: at most 18 degrees a frame (the maid 10 to 14; dev 116), hand 0.10 m, slip 0.05 m.

### After two films on real hardware · 2026-12-25

The swing was filmed on the owner's Mac (M5 Max, Metal, 30 Hz, every swing frame read, desktop and phone windows). The first film (d1b0371bc) showed faults the test passed: a man's fist jumping 12 to 18 cm as his hand went between two opposite holds, his broom through his head as he shouldered it and 14 to 22 cm inside his coat, a rake's head 15 cm under the ground, a rake's teeth 38 degrees round the handle in a frame, a broom's head flickering on an upright handle, her fist sliding to the rake's very end. Fixed in the same PR 3229: the hands keep one hold through the swing, the handle leans out to the carrying side and goes round his head, the head stays on the ground, its turn about the handle is carried along the swing the shorter way, and a carried tool's roll is steadied. The second film (9b1bbbcc3) found every one of those gone inside the man's swings and no flip anywhere. `test_human_task_interrupts` now holds the film's measures (ground, head, head roll, fist per frame); the earlier head fails them.

The maid puts the rake by, phone window; Glessner puts the broom by, desktop window (dev above, the PR below):

![rake, phone](https://github.com/kevinrhaas/chicago-evidence/blob/5fb1e8c1ea6167384cf40db25cb4ca8ddbcb00b7/evidence/T-4317/rp.png?raw=true)

![Glessner's broom, desktop](https://github.com/kevinrhaas/chicago-evidence/blob/5fb1e8c1ea6167384cf40db25cb4ca8ddbcb00b7/evidence/T-4317/gbd.png?raw=true)

Left from the second film, no tickets: a carried tool jerks in the walk when a man's coat flares (12 to 27 degrees in a frame; dev does it too, the turn-out-of-the-cloth-at-once rule of T-3553); the maid holds the upright rake one-handed near its end for a few frames of each swing; the last 15 cm of her rake's handle is inside her apron as it comes level (hidden); the handle slides 20 cm and more through a man's fist in each swing, smoothly; his free hand hangs open beside the handle for about 8 frames.

Still true, no tickets: at work the last 0.2 m of the rake's handle ends inside her waist behind her hands (keyed pose); the handle passes 0.2 m before her face at the upright; a man's carried tool tilts out for his coat for a second after he puts it by; this final build was filmed in the cloud only.
