---
id: T-4561
title: Pick a specific day from the free-roam clock without Expert mode
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-23
closed: 2026-12-23
pr: 3195
claimed_by: run 12/23/2026, 9:27:08 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-23T17:31:45Z
claimed_run: null
claimed_at: 2026-12-23T15:27:09.782Z
decision: null
decision_answer: null
---

Pick a specific day from the free-roam clock without Expert mode.

**Acceptance**

- With Expert mode off, open the clock from the year badge in free roam and pick a date within the scene year. Keep the same location and time setting. Update the badge, clock, season, landscape and viewing date together.
- Check September 29, 1871 in the afternoon at Lake Park and change to a day without a home game. Verify that the players follow the date.
- Support phone and desktop, keyboard input and English and Spanish labels. Reject invalid years. Preserve the existing 1893 fair calendar, guided stops, Great Fire and aftermath clocks.

## Clock check · December 23, 2026

[PR #3195](https://github.com/kevinrhaas/chicago/pull/3195) places **Viewing date** just below the clock. Tap the year and time in free roam, choose September 29 in 1871 and tap **Afternoon**. The same day appears in Settings and on the year badge. Pick the day after the game to clear the field.

[Phone clock](../evidence/T-4561/phone-1871-September.png) · [Desktop clock](../evidence/T-4561/desktop-1871-September.png)

| Selected day at 4 PM | Observed result at Lake Park |
|---|---|
| September 29, 1871 | Fall, Boston Red Stockings, game ID `ball:1871-09-29` |
| September 30, 1871 | Fall, no game |
| January 1, 1872 | Selection rejected. The clock and Settings retained September 30, 1871. |

The focused browser checks passed at 390 × 780 with touch emulation and 1280 × 800 with Expert mode off. The checks ran against the published 1871 app on Light detail with WebGL drawing suppressed and the simulation stepped separately. The captures show the clock controls only. A separate run also confirmed July 4 selected summer and the Rockford Forest Citys. Physical-device performance and rendered scenery are outside this check.
