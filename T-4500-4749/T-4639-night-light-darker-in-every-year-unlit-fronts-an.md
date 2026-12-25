---
id: T-4639
title: Night light darker in every year: unlit fronts and ground fall dark, lamps stand out
state: claimed
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-25
closed: null
pr: null
claimed_by: run 12/25/2026, 7:19:13 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-25T13:19:14.285Z
decision: null
decision_answer: null
---

**Asked by the owner, 2026-12-25** (project thread "Darken the night light in every year"). The 1893 night audit (T-4622, pictures 93-92 and 93-93) found pale building fronts and an evenly blue ground after dark. That comes from the night light every year shares (`renderers/web/js/time-of-day.js`, `world.js`), so darkening it darkens nights in all years. Asked whether he wanted that, he answered: *"Sure if you think it will look better"*.

**What is wrong.** On a moonless night the shared night key is 0.7 of NIGHT_KEY, which after the eye's exposure lights walls and ground like a dim blue day, with hard shadows from a light that is not in the sky. Under a full Moon it is 1.7. Lamps and lit windows barely stand out of it.

**Acceptance:** At 22:00 in 1812, 1835, 1871, 1893 and 1904, on a moonless night and under a full Moon, unlit fronts and ground read as night (dark, with lamps and lit windows standing out), the streets and the shapes of buildings can still be made out by eye on a moonless night, and lamps, lit windows and the sky's stars are as bright as before. 1933 keeps the night it already has (T-4595). Before and after pictures for each year, desktop and phone. The Great Fire's night (T-4631, PR 3289) and the 1893 lamp pools (T-4622, PR 3293) are not undone.
