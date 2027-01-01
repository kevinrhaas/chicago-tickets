---
id: T-4890
title: Jump to a White Stockings home game at 4 PM from its date on the 1871 ballpark card
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3545
claimed_by: run 1/1/2027, 7:29:18 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T18:09:50Z
claimed_run: null
claimed_at: 2027-01-01T13:29:19.956Z
decision: null
decision_answer: null
group: T-4890,T-4891,T-4892,T-4893
---

Jump to a White Stockings home game at 4 PM from its date on the 1871 ballpark card.

**Acceptance**

All 16 dates open the game at Lake Park at 4 PM with the right visitor and season. A single tap or keyboard activation in free roam works without Expert mode. It closes the card and stops a running clock. Keep the schedule readable in locked modes without changing their clock. Verify the compiled dates against the game data.

**[PR 3545](https://github.com/kevinrhaas/chicago/pull/3545) verification**

The existing in-grounds viewpoint opens at 4 PM on the selected day. The action checks both the structure and the game's date against the live game data. Fire, guided and ride views keep the read-only schedule.

All 16 dates matched the simulation. Chromium activated the 16 buttons at 320 and 390 pixels by touch and at 1280 pixels by keyboard. In the full app with 3D draws paused, a July 4 tap closed Inspect and placed the visitor at E1195, N−372 with Rockford playing, summer selected and the clock held at 16:00. The black background in the phone interaction capture is due to that pause.

[Card layouts and interaction](../evidence/T-4890/)

On the final branch I ran the full sequence of [16 phone selections](../evidence/T-4890/phone-links.txt) with the game runner advancing and WebGL drawing paused. Each tap closed Inspect, loaded the correct game and put the visitor within eight metres of the park viewpoint with the clock held at 16:00. In a second check from the Court House, the running morning clock stopped at 4 PM when Enter activated July 4. Source-only local checks had missing optional narration and reading overlays. The drawings are checked separately on published builds.
