---
id: T-4595
title: 1933 light and air round 8: dusk at 7:45, moonlit night, haze
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3258
claimed_by: run 12/24/2026, 2:20:19 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T07:27:15Z
claimed_run: null
claimed_at: 2026-12-24T20:20:20.607Z
decision: null
decision_answer: null
---

1933 light and air round 8: dusk at 7:45, moonlit night, haze.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Owner ask (Kevin, 2026-12-24 18:30Z)

"Keep at it and work 10 streams in parallel", on the thread that has been filling out 1933 since 2026-12-18. Standing asks from that thread: the focus is the fairgrounds and the area around them; cars and round things must not look blocky; every solid surface has a texture; people, cars and boats are core on every device.

## Scope and acceptance

Stream 7 of ten in round 8. At 19:45 the fair reads as dusk; night reads as night with the fair's own light; distance has air. No other year's light changes. The stream starts with its own short look at its district on a phone and a desktop, takes the worst things first, and lists what it leaves with the reason. Round 7's leftovers for this stream are part of it. Nothing is added that a photograph on file contradicts. Before and after pictures, at least half at 390x780. No new image files. Light keeps its frame rate.

## Completion note (2026-12-24, PR #3258)

- The cause of "7:45 pm looks like noon": the scene clock was local mean solar time, and the old grade kept a low sun at noon strength. Chicago kept daylight time in 1933 (IANA tz database), about 50 minutes ahead of the sun, so 7:45 pm is now golden hour and sunset is about 8:29.
- After dark the moon and sky fall to a faint fill and the fair's own light carries the scene. The haze is a clear summer day's, the same from the air as from the walk.
- Shared files touched, each behind a 1933 gate: `time-of-day.js` (a per-year look and clock hook), `night-sky.js` (one line), `world.js` (five lines: the hooks, the sun's hour, the fog). With no look set every other year computes the same numbers; `test_fair_lighting_1933` asserts the shared grade comes back to the bit, and `test_sky_ephemeris` and `check_haze_reach` pass.

![Midway at 7:45 pm, phone](https://github.com/kevinrhaas/chicago-evidence/blob/a0ca2bb6d3aa637727051a9cd7eef54de4a954ae/evidence/T-4595/s1.jpg?raw=true)

![Hall of Science court at 7:45 pm](https://github.com/kevinrhaas/chicago-evidence/blob/a0ca2bb6d3aa637727051a9cd7eef54de4a954ae/evidence/T-4595/s2.jpg?raw=true)

![Midway at 8:45 pm, phone](https://github.com/kevinrhaas/chicago-evidence/blob/a0ca2bb6d3aa637727051a9cd7eef54de4a954ae/evidence/T-4595/s3.jpg?raw=true)

![Hall of Science court at 9:30 pm](https://github.com/kevinrhaas/chicago-evidence/blob/a0ca2bb6d3aa637727051a9cd7eef54de4a954ae/evidence/T-4595/s4.jpg?raw=true)

![From the air at noon](https://github.com/kevinrhaas/chicago-evidence/blob/a0ca2bb6d3aa637727051a9cd7eef54de4a954ae/evidence/T-4595/s5.jpg?raw=true)

**Left, with the reason:** The builder was cut off mid-tuning; the evening strengths were finished at the fold (sun 60 % at 3 degrees, sky fill whole to 5 degrees). Chrysler's north face in morning shade was not looked at.

Each picture is before on the left and after on the right.
