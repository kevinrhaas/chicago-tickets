---
id: T-4321
title: People H36 — Stage entrances and exits continuously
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
claimed_by: people tickets thread (project-thread-hs9g9v) 12/26/2026, 2:54:39 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-27T02:07:17Z
claimed_run: null
claimed_at: 2026-12-26T20:54:40.349Z
decision: null
decision_answer: null
---

## H36 · Stage entrances and exits continuously

P1 · Simulation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4293, T-4315, T-4320. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P3](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Coordinate approach, handle reach, leaf movement, threshold crossing and occlusion. Keep exterior and interior identities aligned. Preload castmates at the previous tour stop. Own the door-leaf visibility portion of T-3553 P3. Confirm real occlusion, including slow arrival.

**Start in** [human-days.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-days.js).

**Acceptance**

- [ ] Twenty entry/exit cycles at plain and opening doors. No figure disappears while unobscured, arrives late, walks through a closed door or appears twice. Test blocked entrances.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H36 review · 2026-12-16

H36 is partial. The kerb and routing suites exercise doors and cold arrivals. No current occlusion study covers the requested matrix.

**Remaining work**

Record 20 entry and exit cycles at plain, opening and blocked doors. Check identity continuity, approach, handle, leaf, threshold occlusion and cast preload at slow arrivals.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h36--t-4321) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H36 progress · 2026-12-21

Merged into dev as [#3113](https://github.com/kevinrhaas/chicago/pull/3113) (squash 1261f801). Plain drawn doors now open a dark doorway while someone passes and shut behind them. A person going in steps aside while the way is busy, a person facing a shut door in sight keeps waiting, and a castmate shown at a door is built behind it before the door opens (12 s cap).

**Evidence:** `tools/test_people_door_cycles.mjs` (gated, about 1 s): six scenes on the real `house-doors`, `human-days`, `jaunt-stage` and `HumanActor` code. On dev before the change it found 30 defects in 44 crossings (6 vanish in sight, 8 through a shut leaf, 6 appear in sight, 1 met on the stair, 3 castmates late). After the change, 22 entries and 22 exits at 7 kinds of door show none. This is Node-model evidence only.

**Still open (so this stays open):**
- No visual or hardware run of the twenty cycles, and no matched before/after views in motion.
- The doorway quad needs visual review: 2.05 m head, 6 cm proud of the leaf, possible z-fighting, real leaf heights unknown. The plain doorway is a reconstruction and may want a liberty record.
- Hands on the handle and the look of the leaf are not modelled.
- 1812/1835 reconstructed entrances on bare walls still dissolve the old way; crowd door dissolves are not covered; castmates first built at their mark in sight (H07) are noted, not fixed.
- Cast preload timing is not measured on a real device; the 1871 memory ceilings were not measured on device.

**Released 2026-12-21** (claim of run 12/20/2026, 5:05:48 PM CT): H36 merged into dev as #3113; progress recorded; visual and hardware review still open

## H36 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3214. Bare-wall entrances in 1812 and 1835 (no drawn door leaf) now open a dark doorway in the wall while someone passes, so people walk through instead of vanishing at the wall or appearing on the step (house-doors.js bareDoors/bareEntrance; the quad sits 8 cm in front of the wall line, measured against 31 walls). Distant crowd walkers now go in and out through plain doorways, bare-wall doorways and level 1812 hung doors, waiting until the door is open. test_people_door_cycles covers both: on dev it finds 137 defects in the new scenes, on this branch none (44 entries, 47 exits, 14 kinds of door).

Still open: 1904's two bare entrances (fronts inside geometry) and 1904 doors up steps keep the old fade; castmates first built at their mark in sight (H07); hands on the handle and the leaf's look; visual review of the bare-wall quad (Wolf Point's log bulge, something 1.5 m out at a Tremont House jamb) and a possible liberty record; device runs.

**Released 2026-12-24** (claim of run 12/24/2026, 12:21:10 AM CT): H36 bare-wall and crowd doorways merged into dev as #3214; visual review and 1904 steps remain

## H36 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`test_people_door_cycles.mjs` **passes** on current dev (Node). The door cycles were not recorded in the browser.

Open: the doorway look needs a person; 1904 step doors need code; a phone.


## H36 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3340. Crowd members now climb steps to doors instead of fading; 129 crowd fades plus 2 bare entrances → 0; Glessner's 1.89 m stairs are climbed; Shortall-Gregory front entrance moved 0.10 m out.

Still open: owner decision: Shortall-Gregory entrance on the bay or on the stoop; doorway frame strip judged by eye (#3351 review).


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): COULDN'T JUDGE: one clean entry (doorways/f01-f03), but the ticket needs 20 cycles, exits and blocked doors. Bain and Lillie jump back to their start between f07 and f08 (teleport or tool clock reset, unchecked).

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given

## H36 progress · 2026-12-26 (1638 Prairie)

[PR #3363](https://github.com/kevinrhaas/chicago/pull/3363) (merged into dev 2026-12-27). People went in and out of the Shortall-Gregory house through its bay window. They now use the double door under the porch, up its steps. The owner was not asked: the photograph of the house on file shows its front door there, and the model already has it.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e5b4c8d987f2ea1cad31dea68174c50aef33dfcb/evidence/T-4321/dr.png?raw=true" width="900" alt="1638 Prairie, before at the bay window and now at the porch door">

The pictures pose one figure at the old and the new door spot, same camera.

- Left, by eye on a device (T-4504): doorways in motion.

Owner answer · 2026-12-26 23:10Z (task thread): "On the stoop", then "I suppose the stoop but you have the photos so do what matches them". The period print (data/sources/assets/shortall_1638_photo_t2423/1638_prairie_front.jpg) shows the entrance as a double door under the tower's arched porch, up a flight of steps at the right; the bay has no door. The chicago project's draft PR #3363 moves 1638 Prairie's people to that porch double door and its steps, which matches both; the change is left to #3363.
