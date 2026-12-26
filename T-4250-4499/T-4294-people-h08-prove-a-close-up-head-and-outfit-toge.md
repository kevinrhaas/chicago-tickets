---
id: T-4294
title: People H08 — Prove a close-up head and outfit together
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-25
pr: 3298
claimed_by: run 12/24/2026, 1:53:33 PM CT
blocked_on: null
needs_bake: true
closed_at: 2026-12-26T01:47:35Z
claimed_run: null
claimed_at: 2026-12-24T19:53:34.669Z
decision: null
decision_answer: null
---

## H08 · Prove a close-up head and outfit together

P0 · Character art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3881](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3881-moderate-photographic-skin-mottling-and-join-fac.md).

**Work** — Build one improved John and Mary pair behind a switch. Correct eyelid rims, dark sockets, facial hair roots, neck continuity, collars and shoulder edges together in Blender and the web scene. This ticket owns the paired prototype and approval footage. Keep detailed feature implementation with its downstream tickets.

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] Blind review at 1.5 and 3 m in sun and shade prefers the candidate in at least 8/10 comparisons. No collar holes, separate jaw line, floating hair or lost identity. Attach a turntable and talking shot.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H08 review · 2026-12-16

H08 can reuse skin and eyelid work from PR [#2495](https://github.com/kevinrhaas/chicago/pull/2495), John’s coat and Mary’s apron from [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and neckline work from [#3005](https://github.com/kevinrhaas/chicago/pull/3005). The 286 paired Metal frames in [#2993](https://github.com/kevinrhaas/chicago/pull/2993) cover six people. T-4393 adds Frances’s sleeve and expression motion. T-4393 is a separate candidate at this review.

**Remaining work**

After H02, build a switchable John and Mary pair in Blender and the web scene. Record talking and turntable views at 1.5 and 3 m in sun and shade. Check sockets, hair attachment, jaw, collars and identity. Blind preference must reach 8 of 10.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h08--t-4294) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H08 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here: the John and Mary pair has not been built.

Open: Blender and code work, then a blind review.

## H08 candidate · 2026-12-24 (web scene, behind `?closeup=h08`)

PR [#3256](https://github.com/kevinrhaas/chicago/pull/3256) into dev. Cloud work: code, Node test and software-renderer (SwiftShader) pictures; no device run. [Evidence, rig outputs and blind pairs](https://github.com/kevinrhaas/chicago-evidence/tree/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294).

- **Built (John J. Glessner and Mary Reynolds, detail levels 0 and 1 only):** lash line and socket shade baked per vertex from the lid edges; hair roots speckled into the scalp; hair cap tinted to the strand cards (Mary's lighter cap read as dark bars); hairline and nape broken into strand ends; standing collars eased onto the neck and layered over the bodice (John's neck cut through his collar). Without the switch nothing changes; lower tiers and identities untouched.
- **Round 2 (owner, 2026-12-24: "overall better but she is a little bald here", behind Mary's ear):** the first try cut the cap back up to 2 cm and opened holes under wide cap strips. Now the cap's outline only thins, cover is read from the cap's surface, and scalp under the cap is hair-coloured with a soft fall to bare skin. Pictures below are the fixed version.
- **Blind review, round 1 (owner, 2026-12-24):** six of ten pairs picked; candidate preferred in four (3, 6, 8, 10), today's in two (John at 3 m in shade, John's turntable); "the hair casts a shadow" on Mary's pairs. Below 8 of 10: the switch stays off by default.
- **Round 3:** the scalp tint ends inside the hair's outline (no fall onto the brow or temple), and John's hat fringe no longer greys his cheek and ear. 
- **Round 4 (owner on round 3: "This shadow still shows here", a faint band beside Mary's hairline):** no tint is laid on skin beside the hair at all; the cap keeps the strands' colour and its outline only thins. Pictures below and the fresh blind pairs are from this round.
- **Blind review, round 2 (owner, 2026-12-25, round 4 pairs, seed 23):** "Generally A looks better", no pair-by-pair picks. A was the candidate in six pairs (1, 2, 4, 5, 6, 10) and today's in four (3, 7, 8, 9), so at best 6 of 10: still below 8. The switch stays off by default.
- **Rig:** `tools/closeup_pair_h08.mjs`: talking and turntable, 1.5 and 3 m, sun and shade, desktop and phone, plus ten blind A/B pairs (answer key in `answer/key.json`).
- **Still open:** the owner's blind preference (8 of 10); the Blender side (no Blender in the cloud); moustache roots and shoulder edges; a run on a real graphics card and a phone in hand. At the town's 72 degree lens the change is subtle.

**Behind Mary's ear: first try (left), round 2 fix (right)**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/ef.png?raw=true" width=800>

**Before (top) and after (bottom), detail lens, 1.5 m, sun**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/md.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/jd.png?raw=true" width=640>

**Phone, town lens, sun**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/mp.png?raw=true" width=300> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/jp.png?raw=true" width=300>

**Turntable and talking**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/mt.png?raw=true" width=820>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b391e2c57cbb7ebc266bca5a61443846488c934c/evidence/T-4294/jk.png?raw=true" width=820>

## H08 owner's ruling · 2026-12-25: on, and for everyone

The owner chose "Turn it on" on the review card although his blind reviews preferred the look in at most 6 pairs of 10 (the ticket asked 8), and added: "This should not just be about those two this effort should be about people in general too". The acceptance is met by his ruling, not by the score (liberty L-closeup-h08-4294).

PR [#3298](https://github.com/kevinrhaas/chicago/pull/3298) into dev (draft, with dev and batch #3257 merged in; gate green on all four parts, smoke part 14 green on phone and desktop). Cloud work: code, Node tests and software-renderer (SwiftShader) pictures; no device run.

- **Built:** the look is what every person wears at detail levels 0 and 1; `?closeup=today` shows the look before. Each piece is laid once on the body people already share, when the body is first loaded, so a person looks the same whoever was built before them and only the first person of a body pays for it.
- **Tried on:** 21 people of 1812, 1835 and 1904 (men, women, children, hats, caps, beards), at a desktop's near level and a phone's. Nothing broke on a head, hairline or collar.
- **Left out:** the prototype's speckle of hair colour under a moustache (it would need a copy of the face per person and does not show in pictures).
- **Not fixed:** a bun's cap tinted up close (Mary Reynolds, Mattie Williamson, Mary Flynn) returns to its stock colour beyond level 1 (30 m on a desktop, 20 m on a phone). No Blender side, no run on a real graphics card or a phone in hand.

**Before and after, 18 people at 1.5 m. Each row: before and after on a desktop, then before and after on a phone.**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1efe48640dc6988c2e16fea46e5110804f9b4a53/evidence/T-4294/everyone-1904.jpg?raw=true" width=760>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1efe48640dc6988c2e16fea46e5110804f9b4a53/evidence/T-4294/everyone-1835.jpg?raw=true" width=760>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1efe48640dc6988c2e16fea46e5110804f9b4a53/evidence/T-4294/everyone-1812.jpg?raw=true" width=760>
