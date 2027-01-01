---
id: T-4895
title: 1871 interiors — finish the material pass across all fourteen landmarks and verify the walkable rooms
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3549
claimed_by: run 1/1/2027, 8:19:49 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T21:11:30Z
claimed_run: null
claimed_at: 2027-01-01T14:19:51.542Z
decision: null
decision_answer: null
---

1871 interiors — finish the material pass across all fourteen landmarks and verify the walkable rooms.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Give each of the fourteen authored 1871 landmarks a visible material improvement at walking distance using the existing surface library. Address the repeated timber texture origins, directional grain, and material response of fittings where appropriate.
- Verify all registered plans and walk the room set, including the two bank approaches, stairs, doorways, interacting with furnishings, and interior visibility. Correct defects uncovered during the checks. Preserve the Light draw and triangle ceilings and current authored layouts.
- Compare matched rendered views at both desktop and emulated phone sizes, including industrial, religious, civic, commercial, theatre, hotel and domestic settings. Record coverage and known gaps honestly. Keep Lake Street's existing owner decision intact.
- Cover the changes with regression tests, document reconstruction choices, and pass the full GitHub dev gate.

## Review · 1 January 2027

[PR #3549](https://github.com/kevinrhaas/chicago/pull/3549) merged into [dev](https://github.com/kevinrhaas/chicago/commit/619026c0608edb6103b15ad2b460ca4985743d7c) after the [full gate](https://github.com/kevinrhaas/chicago/actions/runs/53178953179) passed.

[Matched views and test logs](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01) cover 30 views on desktop and in an emulated phone viewport. The fourteen landmarks reuse the material library. The new cuts and tones are recorded in `L-1871-landmark-finishes-4895`. The changes also clear five teller openings, close the courtroom cornice, fix the broken dome shadows, keep generated hangings off the gallery paintings and stop inspection through solid partitions and upper floors.

[Route checks and atlas](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01/routes) cover all 270 rooms, 29 street doors, 29 stair flights and 858 risers. The 319 successful round trips include 28 repeats from alternate entrances and 21 with alternate church fittings. Both bank entrances reach all four rooms. Crosby’s still has 1,122 inspectable records and 125 lamps. All 44 repositioned dressing items passed a picking check. The authored floor plans did not change.

These local checks exclude the published street approach, live crowds and physical device performance. The glass still has a simplified shape and transmission. The handover records the remaining visual and device checks. The owner decision on Lake Street remains unchanged.

[Checks after the merge](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01/merged) passed all 92 local tests in five suites on the combined build. The Sherman place glass and the gallery matched the reviewed pictures byte for byte. The separate [chair fitting](https://github.com/kevinrhaas/chicago/pull/3548) changed the seats in the Crosby auditorium and side-box views. In the downloadable gallery select **Desktop**, choose Crosby’s auditorium or side box and enable **Show merged seats** to see the combined result.

**Desktop performance.** [T-4912](T-4912-1871-interiors-bring-detailed-furniture-in-the-l.md) tracks a pre-existing overrun with detailed furniture. Both builds exceeded 500,000 frame triangles in 18 of the 30 desktop views. [Batch counts](https://github.com/kevinrhaas/chicago-evidence/tree/de2460a7a5f3f525b01895d056fbd8e550b28304/evidence/1871-landmark-finishes-2027-01-01/desktop) isolate 8,466,051 interior triangles in the largest Crosby view. A conservative camera test would still leave the aisle over budget. The phone profile stayed within the Light ceilings.
