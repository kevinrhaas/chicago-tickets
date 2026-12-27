---
id: T-4320
title: People H35 — Anticipate other people and transport
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H35 · Anticipate other people and transport

P1 · Simulation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4314, T-4315. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-4109](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4000-4249/T-4109-people-step-aside-for-horses-and-teams-instead-o.md).

**Work** — Build on dev avoidance for moving traffic. Predict closest approach. Turn and slow before contact with walkers, groups, the viewer and passing vehicles. Preserve routes and personal space. Own garrison crowd clearance from T-3553 P4 and test against the already merged T-4109 avoidance.

**Start in** [human-spacing.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-spacing.js).

**Acceptance**

- [ ] Run 100 seeded crossings including the 1835 garrison door, busy 1871 and Prairie traffic. No body overlap beyond 5 cm for over 0.2 s, unresolved stand-off past 5 s or sideways skating.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H35 review · 2026-12-16

H35 is partial. PR [#2929](https://github.com/kevinrhaas/chicago/pull/2929) added horse-team avoidance. The spacing regression replays 1,122 spans on the 1812 plan.

**Remaining work**

Run 100 seeded crossings covering the garrison door, busy 1871 and Prairie traffic. Measure overlap beyond 5 cm for 0.2 s, stand-offs over 5 s and sideways skating.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h35--t-4320) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H35 progress · 2026-12-21

Merged into dev as PR [#3118](https://github.com/kevinrhaas/chicago/pull/3118) (squash eabde1e1). Node evidence only, so the ticket stays open.

**Done**

- People now look ahead for others and for traffic in human-spacing.js (also humans.js, crowd.js, team-bodies.js).
- New test `tools/test_people_anticipation.mjs` runs 100 seeded crossings with 1,098 people, including the 1835 garrison door, busy 1871 and Prairie traffic. It is gated in check.sh with a ceiling so it can only improve.
- Today: 2 overlaps, 1 stand-off and 5 sideways skates, in 7 of the 100 crossings.

**Remaining**

- Those 7 crossings still break the acceptance limits (overlap past 5 cm for 0.2 s, stand-off past 5 s, skating). Lower the ceiling to zero as they are fixed.
- Matched before and after views in motion on a real browser and phone.

**Released 2026-12-20** (claim of run 12/20/2026, 5:05:44 PM CT): H35 partial: #3118 merged (anticipation, 100-crossing test gated); 7 crossings still over limits; visual review remains

## H35 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3211. Three of the seven failing crossings are fixed in human-spacing.js: the sideways step looks half a second ahead (not a whole second), the applied step can go as far as the chosen way round, and a walker held by a passing wagon turns in place before stepping aside. test_people_anticipation's ceiling drops from 2 overlaps / 1 stand-off / 5 skates in 7 crossings to 1 / 0 / 4 in 4. A --from flag runs 100 other crossings ungated: on 200 others dev has 38 with an event, this branch 31.

Still open: #63 (two walkers enter the barracks doorway from both sides; the test doesn't play the one-way door rule), #41 and #89 (a walker reverses a turn round a talking group), #96 (a corner at a run; the test doesn't brake for corners). Whether waiting 5 s or more for a slow wagon should count as a stand-off is the owner's call (asked Kevin). Views in motion on browser and phone.

**Released 2026-12-24** (claim of run 12/23/2026, 10:50:07 PM CT): H35 three crossings fixed, merged into dev as #3211; four crossings and views remain

## H35 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Fails acceptance.** `test_people_anticipation.mjs` on current dev: 1 overlap and 4 sideways skates in 4 of 100 crossings. It stays within its gate ceiling, but the acceptance is zero. The browser motion audit also counted 423 body contacts at one stop, water-for-the-garrison stop 1 in 1812. Whether those are real or men in close ranks needs a look.

Open: needs code, Kevin's answer on waiting for slow wagons, and a phone.

## H35 progress · 2026-12-26

PR kevinrhaas/chicago#3231 stays a draft. On today's dev, T-4614 (#3276) gives walkers VISITOR_ROOM_M round the visitor, and against that this branch measures 1 overlap, 6 stand-offs and 2 skates in the gated 100 crossings. Dev alone measures 1, 0 and 5. Taking out the turn-back course-following (back=false) gives exactly dev's numbers, so that rule adds the stand-offs (#50 and #71 Prairie Ave, #75 garrison door 1835) and the branch's other changes now do nothing. The one overlap left, #23 (a walker into the carriage on Prairie Ave), is on dev too. Needs a fresh approach against T-4614, not a merge.

**Released 2026-12-26** (claim of run 12/24/2026, 12:29:22 PM CT): H35 draft #3231 adds stand-offs on dev after T-4614; needs a fresh approach

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): Handed to the chicago channel's crossing re-tune on #3231; round 8's draft #3342 (gated 100: 0 overlaps, 0 stand-offs, 0 skates) is offered to it

## H35 progress · 2026-12-26 (turning the way they go)

[PR #3363](https://github.com/kevinrhaas/chicago/pull/3363) (merged into dev 2026-12-27). Someone pushed off the way they picked now turns to where the body goes. It changes how people turn as they walk, so there is no still picture.

- 400 seeded crossings: sideways slides 18 to 13; overlaps (1) and stand-offs (26) unchanged. In the gated 100: 0 overlaps, 0 stand-offs, slides 3 to 2, and the gate's ceiling drops from 3 to 2.
- This takes the turning half of draft #3342. Its other half (`laneShut`) was measured and left out: it pushed someone into a carriage in #71.
- Left: crossings #23 and #99, people waiting out a slow wagon, views in motion on a device.

**Released 2026-12-26** (claim of run 12/26/2026, 3:23:11 PM CT): Turning fix merged into dev as chicago#3363; crossings #23 and #99 remain
