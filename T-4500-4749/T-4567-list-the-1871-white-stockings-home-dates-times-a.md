---
id: T-4567
title: List the 1871 White Stockings home dates, times and opponents on the ballpark info card
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-23
closed: 2026-12-23
pr: 3196
claimed_by: run 12/23/2026, 11:18:56 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-23T18:21:52Z
claimed_run: null
claimed_at: 2026-12-23T17:18:58.061Z
decision: null
decision_answer: null
---

List the 1871 White Stockings home dates, times and opponents on the ballpark info card.

**Acceptance**

- The Lake Park ballpark Overview lists all 16 Chicago home dates in calendar order with visiting clubs and in-app viewing times. The October 30 Brooklyn game stays out of the home schedule.
- Distinguish the reconstructed hours from the documented September 29 start at 3:05 PM. Give a short route from the free-roam clock to a game.
- Check the compiled card against the date and time data used on the field. Verify the existing history and sources and check the card at phone and desktop widths.

**Verification**

- [PR 3196](https://github.com/kevinrhaas/chicago/pull/3196) adds the schedule to Overview and checks it against the game's home fixtures and hours. The clock date picker is in [PR 3195](https://github.com/kevinrhaas/chicago/pull/3195).
- The compiled card rendered in Chromium with the Inspect module at 320, 390 and 1280 pixels. All 16 dates, weekdays, opponents and viewing windows matched the field schedule. No schedule row overflowed. These are isolated card views without the 3D scene.
- [Phone](../evidence/T-4567/phone-overview.png) · [Desktop](../evidence/T-4567/desktop-overview.png)
- The summary compiler and its self-test, card history, 784 game checks and 10,758 crowd checks passed.
