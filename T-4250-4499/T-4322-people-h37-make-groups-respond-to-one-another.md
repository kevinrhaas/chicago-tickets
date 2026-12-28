---
id: T-4322
title: People H37 — Make groups respond to one another
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-28
pr: 3436
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T08:58:39Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H37 · Make groups respond to one another

P2 · Behaviour · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4299, T-4316, T-4320. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The rollout fixture assigns 50 distinct generic faces to 1,046 generic people from a catalogue of 320. Measure local repetition in scenes. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/test_photo_face_rollout.mjs#L41-L62). Recheck current dev. Reuse [T-3554](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3554-everyday-motion-for-people-exported-talk-gesture.md).

**Work** — Add listener turns, pauses, personal space, brief greetings and group pace. Prioritize documented daily roles. Keep invented incidental behaviour distinct from historical claims.

**Start in** [human-actions.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-actions.js).

**Acceptance**

- [ ] Review 60 s of household conversation, queue, work and children at play in different years. Visible addressees and interruptions agree, no synchronized crowd gesture or persistent stare.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H37 review · 2026-12-16

H37 is partial. PR [#2969](https://github.com/kevinrhaas/chicago/pull/2969) adds passing conversations in 1871 and PR [#2982](https://github.com/kevinrhaas/chicago/pull/2982) directs attention. The current fixture covers 865 rounds of talk.

**Remaining work**

Review 60-second household, queue, work and play interactions across years. Verify listeners, interruptions, personal space, group pace and freedom from synchronized gestures or staring.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h37--t-4322) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H37 progress · 2026-12-21

Merged into dev as [#3125](https://github.com/kevinrhaas/chicago/pull/3125) (squash 2e7a60f4). A new `renderers/web/js/group-talk.js` gives each turn an addressee, short pauses between turns, interruptions only by the addressee, listeners who turn at their own moments and glance away, nods one at a time, companies of more than four split into conversations of two to four, and a seeded start per conversation. `main.js` passes it to `human-days.js` (knot talks) and `human-duties.js` (garrison knots). Invented incidental behaviour under the existing liberty L-human-life-3402; nothing is said.

**Evidence:** `tools/test_group_talk.mjs` (gated, 833 checks). All 147 knot talks over 60 s, old talk against new: longest stare 59.5 s → 4.23 s; companies starting in the same 0.25 s window 147 → 18; most nods in one conversation on one frame 22 → 1. Node-model evidence only.

**Still open (so this stays open):**
- No browser or human 60 s visual review across years, and no matched before/after views in motion.
- Knot talks exist only in 1812 (144) and 1904 (3); 1835 and 1871 have none, and there is no queue behaviour to review.
- Group walking pace is not done; personal space is unchanged.
- No new liberty entry was written (the PR cites L-human-life-3402).

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:31 PM CT): H37 merged into dev as #3125; progress recorded; visual review and group walking pace still open

## H37 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3171 (squash 46967645). Two people walking out together now keep one pace side by side (new group-pace.js): apart by more than 0.6 m for 4 s of a 137 s walk, was 96 s. In 1835 and 1871, people talking at their doors now stand in groups of three to six (new street-knots.js): 243 groups in 1835 at 20:15 and 268 in 1871 on 8 Oct at 14:30, where there were none. New gated test_group_pace_knots.

Still open: the 1871 crowd parties walking together (only outings of two keep a shared pace), personal space unchanged, and the 60 s visual review.

**Released 2026-12-23** (claim of run 12/21/2026, 11:29:52 PM CT): H37 merged into dev as #3171; crowd parties walking together and visual review remain

## H37 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: 1871 parties walking together needs code; the 60 s review needs a person.


## H37 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3339, plus a party-aside limit (1.2 m) added after dev's crossing re-tune #3341 split some parties. 4461/5861 walk in company; out of place 32.8% → 0.1%; p95 spread 1.67 → 0.31 m; split after #3341 1.6% → 0.0%.

Still open: 1871 street frame strip judged by eye (#3351 review), and a Mac browser re-run.


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): COULDN'T JUDGE: 1871 walkers pass in pairs but nobody converses (groups/f00-f07); no household, queue or play scenes. Also seen: a walker's rear leg kicked out ~40 cm with a parcel floating free (groups/f02); three near walkers share the same blue sweater and cap.

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given


## H37 progress · 2026-12-27 (round 9)

#3359 (in #3361): a push no longer reads as a run; tools follow spacing moves; LOD-swap feet fixed. Dev's #3360 keeps a walking crowd figure in place.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. No running or duplicates seen. In the encounter John and Frances drift apart, she walks off and he tips his hat to the camera (encounter f06–f09); the 1871 groups are too far to read.

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:32 PM CT): no reason given


## H37 progress · 2026-12-27 (round 10)

#3369 (in #3376): a look no longer breaks up a two-person chat; they greet each other in turn and part one at a time. Widest turn from each other 127° → 3°; frames John faces the camera 884 → 0; greetings aimed at each other 26 of 26.

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): COULDN'T JUDGE overall. In the encounter the two now keep facing each other, not the camera, and she gestures (encounter f05, f08, f09); no frame shows the parting. Needs about 60 s of a household conversation, a queue and children, in two years.

**Released 2026-12-26** (claim of run 12/26/2026, 8:54:58 PM CT): no reason given

## H37 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed.** Watched for 60 s each in the live town, one picture every 2 s, with people's places and head directions read 5 times a second.

- **1812 soldiers talking: good.** They face each other, take turns to gesture, and one walks off while the others go on. No head stayed still for more than 7.2 s. The four did not gesture in step.
- **Real fault, 1904 household: personal space.** Mr. and Mrs. Stanley Field stood or walked within half a metre of each other for about 19 of the 60 s, and came as close as 0.16 m, so their bodies overlap. They never turned to talk.
- **Real fault, 1933 ticket queue: it never moves.** Seven people shift their weight and turn their heads, but in 60 s nobody is served, steps up, leaves or joins.
- **Can't tell: children at play.** The 1812 children found were alone on errands or indoors, and none were caught playing.
- **Not watched:** the 1835 and 1871 talk at doors, and the 1871 parties walking together.

![1812 soldiers](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h37-1812-soldiers-60s.jpg?raw=true)
![The Fields, overlapping](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h37-1904-fields-close.jpg?raw=true)
![1933 ticket queue](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h37-1933-queue-60s.jpg?raw=true)

`test_group_talk` (833 checks) and `test_group_pace_knots` (11,454 checks) pass on this dev.

Open: the Fields' spacing, the queue, children at play, and the towns not watched.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## H37 progress · 2026-12-27 (round 11)

#3391 (in #3398): each household walk gets its own lane (1904 pairs under 0.6 m 2,205 → 0; the Fields' closest 0.01 → 0.90 m); the 1933 gate queues serve and close up (Node).

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. The Fields now stand apart, face each other and take turns gesturing (encounter f07–f09). Still visible: an 1871 State Street couple walking with bodies overlapping, a pack of look-alike walkers in step, and two walkers looking at the camera (groups/state-street-sunday-1871-*). No queue, household or children appear in the kit.

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:34 AM CT): no reason given


## H37 progress · 2026-12-27 (round 12)

#3406 (in #3414, merged into dev 85fb79edcb): Node: the same body twice in one party 340 of 1603 to 0; look-alikes walking in step 236 to 0; glances at the visitor 35 % to 6 %; 1835 pairs under 0.6 m 2,359 to 112. Open: two newspaper-corner workers end their walks 0.73 m apart (town-1871.js clamps walk ends to the block corner).

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. The overlap and the staring can't be told from the pictures; the look-alike pack still shows. The queue forms a line well and the encounter holds.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:17 PM CT): no reason given


## H37 progress · 2026-12-28 (round 13)

#3434's town-1871.js part (in #3436, merged into dev 240545c744): 1871 walk ends that ran past a block spread before its corner instead of piling at it (Node: corner pile gone). Its crowd.js part (same-way strangers keep behind one another) was taken back before merge: on the batch pictures it held the 1904 household walk out of view.

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): NOT FIXED. A knot of look-alike walkers and overlap still show on 1871 State Street (groups/state-street-*); staring can't be judged because the state-street-passing-1871 camera sits inside a building.

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:39 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Walkers reading as running after a push; duplicate figures (#3359, #3361; H37 progress round 9: review 52035194330, 'No running or duplicates seen')
- Two-person encounter: John faces the camera, the pair drift apart (#3369, #3376; H37 progress round 10: review 52060776579, 'the two now keep facing each other, not the camera, and she gestures')
- 1904 household (the Stanley Fields) standing and walking inside each other's space (#3391, #3398; H37 progress round 11: review 52130575776, 'The Fields now stand apart, face each other and take turns gesturing')
- 1933 ticket queue not forming a line (#3391, #3398, #3406, #3414; H37 progress round 12: review 52173947603, 'The queue forms a line well and the encounter holds')
- 1812 soldiers' talk: turns, gestures, no stares or synced gesture (#3125, #3171; H37 Mac check 12/27: 60 s watched in the live town, '1812 soldiers talking: good')

Moved to new tickets:
- T-4740: People H37 follow-up: look-alike walkers in a pack and an overlapping couple on 1871 State Street
- T-4741: People H37 follow-up: staring can't be judged because the State Street camera sits inside a building
- T-4742: People H37 follow-up: 60 s reviews of children at play, queue being served, 1835/1871 door talk and parties
