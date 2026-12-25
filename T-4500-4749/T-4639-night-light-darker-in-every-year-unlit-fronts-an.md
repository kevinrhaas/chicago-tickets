---
id: T-4639
title: Night light darker in every year: unlit fronts and ground fall dark, lamps stand out
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-25
closed: 2026-12-25
pr: 3302
claimed_by: run 12/25/2026, 7:19:13 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T13:19:14.285Z
decision: null
decision_answer: null
---

**Asked by the owner, 2026-12-25** (project thread "Darken the night light in every year"). The 1893 night audit (T-4622, pictures 93-92 and 93-93) found pale building fronts and an evenly blue ground after dark. That comes from the night light every year shares (`renderers/web/js/time-of-day.js`, `world.js`), so darkening it darkens nights in all years. Asked whether he wanted that, he answered: *"Sure if you think it will look better"*.

**What is wrong.** On a moonless night the shared night key is 0.7 of NIGHT_KEY, which after the eye's exposure lights walls and ground like a dim blue day, with hard shadows from a light that is not in the sky. Under a full Moon it is 1.7. Lamps and lit windows barely stand out of it.

**Acceptance:** At 22:00 in 1812, 1835, 1871, 1893 and 1904, on a moonless night and under a full Moon, unlit fronts and ground read as night (dark, with lamps and lit windows standing out), the streets and the shapes of buildings can still be made out by eye on a moonless night, and lamps, lit windows and the sky's stars are as bright as before. 1933 keeps the night it already has (T-4595). Before and after pictures for each year, desktop and phone. The Great Fire's night (T-4631, PR 3289) and the 1893 lamp pools (T-4622, PR 3293) are not undone.

**Done, 2026-12-25 (PR 3302, draft into dev).** The night is drawn darker in 1812, 1835, 1871, 1893 and 1904: the night key is 0.25 on a moonless night (was 0.7) and 0.55 under a full Moon (was 1.7), and the full Moon brightens the sky by 0.8 (was 1.8). Cutting the key alone left the moonless 1812 and 1835 ground black, so at full night the sky's baked fill is multiplied by 1.6, the same under any Moon. Exposure, the lamp hour, lamps, windows and stars are untouched. 1933 keeps its own night, unchanged. Only `time-of-day.js` changes in the renderer; the Great Fire night (PR 3289) and the 1893 lamp pools (PR 3293) are not undone.

Before and after at 10 pm, no Moon above and full Moon below:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/court.png?raw=true" width=800>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/mid.png?raw=true" width=800>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/y12.png?raw=true" width=800>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/y35.png?raw=true" width=800>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/y71.png?raw=true" width=800>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/y04.png?raw=true" width=800>

Phone (390×780):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/ph.png?raw=true" width=900>

1933, not changed, and the Great Fire night before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/y33.png?raw=true" width=800>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c84ba9c52bfc2b0d1c990a7726d9f40c6bf5edd5/evidence/T-4639/fire.png?raw=true" width=800>

Left as it was: on a "moonless" date the new Moon can still be up and the key then comes from its place, so the ground differs a little between those nights and Moon-down nights. Pictures are software-rendered in the cloud, not seen on a real GPU or phone.
