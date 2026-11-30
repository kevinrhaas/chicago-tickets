---
id: T-3893
title: Turn the top-left year chip into a time navigator: date and time, run and speed the clock, one shared clock with jaunts and the fire
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2535
claimed_by: run 11/29/2026, 4:05:33 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T15:16:26Z
claimed_run: null
claimed_at: 2026-11-29T22:05:34.523Z
decision: null
decision_answer: null
---

Turn the top-left year chip into a time navigator: date and time, run and speed the clock, one shared clock with jaunts and the fire.

Kevin, 2026-11-29: "improve that upper left item to show the date and time in a clean and compact way and make that clear as a time navigator menu ... allow it to be a time of day and play real time and like you have for the fire to be able to accelerate time ... i would also not want to mess up and confuse the time jaunt stuff"; and "it would be the same time, right? if you changed it on one or the other? ... constrained within the constraints of the jaunt or time sequence you are in ... warn if its a big reload".

Design mockups: project files time-navigator-design/.

**Acceptance:**
- The chip shows year, date and time (12-hour), with a state tag while running, in a jaunt, or in a fire roam; a tap (or T) opens the Time panel; Other years moves into it.
- Free roam: Run/Hold, ±¼h, the fire clock's speeds, a day slider and named hours; the sky relights and people follow the hour as it runs; the hour is the same state as Settings › Time of day.
- Season in the panel, marked as re-dressing the town; another year goes through Jump with a warning first.
- In a jaunt: the stops are the timeline, no run/speed, season locked; own time returns when it ends.
- Fire / after-fire roams: the panel drives the same clock as the fire bar, within its range; season and year locked.
- All four appearances, phone 390x780, zero pageerrors.

**Built (PR #2535):** one time window at the bottom right. The chip shows the hour and opens it. Jaunt controls (with Read) and the 1871 fire and after-fire bars sit inside it. "15 min" skips; season keys show their dates; switching roams asks first. Before above, after below:

![Before: the chip shows only the year and date](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/0-before-desktop.jpg?raw=true)
![After: desktop free roam](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/1-desktop-1904-2-open.jpg?raw=true)
![After: phone running at 60x](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/2-phone-1904-3-running.jpg?raw=true)
![After: folded to one line](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/3-phone-1904-4b-folded.jpg?raw=true)
![After: desktop jaunt](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/4-desktop-1904-6-jaunt.jpg?raw=true)
![After: a jaunt stop in Read](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/5-phone-1904-6b-jaunt-read.jpg?raw=true)
![After: the Great Fire roam](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/6-phone-1871-7-fire.jpg?raw=true)
![After: the roam-switch check](https://github.com/kevinrhaas/chicago-evidence/blob/94fa9f235a6db979383696ad998b1280d2c8f655/evidence/T-3893/7-phone-1871-8-roam-check.jpg?raw=true)
