---
id: T-4821
title: iPhone — 2026 Jump Stalled for 1933, 1812, 1871, 1904 and 1835 across multiple dev builds
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3515
claimed_by: run 12/30/2026, 7:46:13 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T04:28:08Z
claimed_run: null
claimed_at: 2026-12-31T01:46:18.313Z
decision: null
decision_answer: null
---

## User observation

On iPhone via iPhone Mirroring, the tester saw **“2026 JUMP STALLED”** and **“The jump stalled somewhere around 2026”** in six attempts across four requested destinations in one session. Times are approximate UTC.

The tester deliberately force-closed Dev Chicago 4D around **00:24:47** after the 1933 display interruption in [T-4820](T-4820-1933-believe-it-or-not-on-iphone-dark-navy-3d-vi.md), relaunched around **00:25:02** and saw the year picker by **00:25:06**. The preceding visit was on `dev@c7f27bfcc`. The tester subsequently reported the same visible build in the separate 1904 test below.

| Requested destination | Action | Stall visible by |
| --- | --- | --- |
| 1933 | Selected 1933 and pressed Play Here at 00:25:10 | 00:25:14 |
| 1933 | Pressed Try Again at 00:25:20 | 00:25:21 |
| 1933 | Back to the Observatory, reselected 1933 and pressed Play Here at 00:25:34 | 00:25:37 |
| 1812 Fort Dearborn | Back to the Observatory, selected 1812 and pressed Play Here at 00:26:05. The header showed 1812. | 00:26:08 |
| 1871 The Great Fire | Returned to the Observatory, selected 1871 and pressed Play Here at 00:26:55. The header showed 1871. | 00:27:00 |
| 1904 Prairie Avenue | Selected 1904 around 00:28:42 after running System Check. The 1904 arrival briefly showed download activity. | 00:28:46.7 |

Before the sixth attempt, the tester used **System Check → Check Again** on the picker around **00:28:30**. It completed with **Ready / Light Detail** and a draw test of **40/100 Fair**. The connection was **not measured**. This result does not establish network health.

On the 1904 stall screen, **Details for your teacher** appeared expanded. A scroll and a margin swipe selected text without exposing the contents. The layout and delivery of those gestures are unclear.

The first 1933 arrival after relaunch also showed **“Display reset 276.5 s into the visit”**. The 276.5 seconds is the banner's visit duration, separate from the short intervals above. Its relationship to the earlier interruption, the intentional close and these stalls is unknown.

## Second deliberate relaunch and attempts for 1904 and 1835

The tester force-closed **only Dev Chicago 4D** through the iOS App Switcher around **00:29:37**, relaunched around **00:29:55** and saw the picker by **00:29:57**. The visible build was again `dev@c7f27bfcc`. Pressing **Play Here** for **1904 Prairie Avenue** around **00:30:01** led to **“2026 JUMP STALLED”** by **00:30:04.3**, with no destination rendered. This was an intentional new session, separate from the six attempts above. No automatic restart was observed.

**Limited Safari comparison.** The tester backgrounded Dev Chicago 4D without force-closing it and opened [example.com](https://example.com) in iPhone Safari. The public page displayed by **00:30:55**. Returning via the App Switcher showed the same stalled screen. Only that single page load at that moment was observed. Reachability of the app’s asset endpoints and general network health remain unknown.

**Second attempt in this session.** Around **00:31:17.5**, the tester deliberately tapped **Try Again** on the 1904 stall screen. The app showed **“Opening the city”** and **“1904 Preparing your arrival”**, then **“2026 JUMP STALLED”** again by **00:31:18.7**, before a scene rendered. This was a user-initiated retry. No automatic restart was observed and the cause is unknown.

**Third deliberate attempt in this session, ninth overall.** After the two 1904 attempts, the tester returned to the picker, selected **1835 River Settlement** and pressed **Play Here** around **00:32:20.7 UTC**. The destination showed **1835**. By **00:32:22.9 UTC**, the screen showed **“2026 JUMP STALLED”** before a scene rendered. This attempt followed a deliberate selection. No automatic restart was observed. The cause remains unknown.

**1835 diagnostic follow-up.** The triangle indicated that **“Details for your teacher”** was expanded, but the text remained unreadable through iPhone Mirroring after scrolling and pressing Tab. The underlying error was not captured. Layout, focus and input delivery remain uncertain. See [T-4822](T-4822-iphone-expanded-details-for-your-teacher-remaine.md) for the separate report on reading the diagnostic.

**1835 scene JSON in iPhone Safari.** Around **00:35:27 UTC**, the tester opened the [1835 scene JSON](https://dev.chicago.polecat.live/4d/dev/data/scenes/1835.json) in iPhone Safari and saw **“Chicago, summer 1835”**. This observation covers only that file as displayed in Safari at that moment. It does not establish whether other assets loaded, whether app networking worked, whether Safari or the app used cached data, or whether the app could render the scene. The stall cause remains unknown.

**1835 display after the ninth attempt.** Through iPhone Mirroring the tester saw a pink/red STREETS indicator and the other indicators dim. No readable FAULT line appeared in the time-stream. The small readouts appeared to show approximately 0.0/9.2 MB downloaded, 0.5 MB/s, 0.0 MB from this device and about 2 minutes. These were approximate values on the stalled screen. Actual network throughput, cache use and remaining time are unknown. Expanded Details remained unreadable (T-4822).

The countdown can still show 2026 when startup fails. STREETS groups scene, terrain and ground. Neither the colour nor these readouts establish a specific failed step or cause.

## Newer build comparison after a deliberate relaunch

After deliberately force-closing and relaunching Dev Chicago 4D, the tester saw `dev@03057fbba` (Dec 29, 2026, 7:09 PM CT) on the iPhone picker via Mirroring. The tester tapped **Play Here** for **1904** around **01:42:34 UTC**. By **01:42:38 UTC**, the screen showed **“2026 JUMP STALLED”** before a scene rendered. Details opened, but its contents remained offscreen (T-4822).

This single comparison predates the unmerged startup and layout patches. The iPhone retest of those changes remains outstanding. No diagnostic was read for this attempt. Its cause is unknown, and the shader precision error recovered from 1835 on the earlier build cannot be assumed here.

## Alternate entry via Classic Console on the newer build

On `dev@03057fbba` via iPhone Mirroring, System Check showed **Ready / Light Detail**. The tester selected **1835** from **Classic Console**. The transfer proceeded, and by about **02:15:50 UTC** the screen displayed **“2026 JUMP STALLED”** before a scene rendered.

This was a pre-patch comparison using another entry point. No new raw diagnostic was captured. The cause remains unknown, including whether this attempt shared the earlier 1835 shader precision error. An iPhone retest on a build containing the patch is still needed.

## 1933 picker comparison on dev@159cee6df

After returning to the Observatory on iPhone via Mirroring, the tester selected **1933 Century of Progress** from the picker and tapped **Play Here**. The build was dated **Dec 29, 2026, 8:25 PM CT**. By about **02:58:36 UTC**, the arrival displayed **“2026 JUMP STALLED”** before a scene rendered.

Details reported a null object while evaluating `gl.getShaderPrecisionFormat(gl.VERTEX_SHADER, gl.HIGH_FLOAT).precision`. This is the same expression reported in the earlier 1835 diagnostic on `dev@c7f27bfcc`. The cause and any relationship to the ongoing fixes remain unknown. This newer-build observation has not been identified as a patch retest. Verification on an iPhone build known to contain the changes is still needed.

## Two 1812 comparisons on dev@159cee6df

1. **From the Observatory.** On iPhone via Mirroring, System Check showed **Ready / Light Detail**. The tester selected **1812 Fort Dearborn** and tapped **Play Here** at about **03:03:17 UTC**. By about **03:03:20 UTC**, the screen showed **“2026 JUMP STALLED”** before a scene rendered. Expanded Details reported the same null WebGL lookup as the 1933 observation above, evaluating `gl.getShaderPrecisionFormat(gl.VERTEX_SHADER, gl.HIGH_FLOAT).precision`.
2. **After a deliberate relaunch.** Around **03:20 UTC**, the tester force-closed and reopened the app, then retried **1812**. The boot line again showed `dev@159cee6df`. By about **03:20:29 UTC** the stalled page had reappeared. The tester did not inspect Details on this retry. Its diagnostic is unknown.

Neither comparison is an identified patch retest. The cause and any relationship to the ongoing fix remain unknown. Only the first of these two attempts has a reported diagnostic.

## Limits and comparisons

No rendered destination was observed in these attempts. These samples establish neither universal scope nor a cause. Input delivery and exact timing through Mirroring are uncertain. No automatic page stop or restart is established. Compare T-4807 for slow arrival progress, T-4808 for page-stop banners and restarts, and T-4813 for a rendered wrong year. The distinguishing observation here is the explicit stall screen at 2026.

## Verification

Check the same destinations on iPhone via Play Here, Try Again and Back to the Observatory. Compare a fresh launch with a relaunch after an interruption. Record the build, selected year, header, any banner, elapsed time and whether each attempt renders the selected destination or presents the stall screen.

## Controlled retry comparison — local Chrome only

A local published build based on `c7f27bfcc` with the compact Details changes in T-4822 was tested in Chrome at 430 × 874, Light detail. For each of 1933, 1812, 1871, 1904 and 1835, the test deliberately blocked WebGL context creation on the first load and allowed it again when the tester pressed **Try again**. All five displayed the simulated diagnostic. Each manual retry then reached the ready state for its requested year.

This exercises recovery after removing one known artificial fault. It does not reproduce the repeated iPhone stalls, identify the phone error, or verify recovery on iPhone. The cause remains open.

## Recovered Details for the current 1835 attempt only

On dev@c7f27bfcc (Dec 29, 2026 5:56 PM CT), the tester selected the page via iPhone Mirroring and pasted locally into an unsaved TextEdit document (T-4822). The diagnostic was

> Could not load the scene — null is not an object (evaluating 'gl.getShaderPrecisionFormat(gl.VERTEX_SHADER, gl.HIGH_FLOAT).precision')

The bundled Three.js 0.185.1 reads that property in getMaxPrecision while initializing WebGLCapabilities. In a local 430 × 874 Chrome simulation with the compact layout change, making just the first vertex HIGH_FLOAT query on the scene canvas return null reproduced a stall at three.module.js:2368 before the 1835 scene rendered. This identifies a failing lookup. Why the phone returned null, whether the other attempts had this error and any relationship to T-4820 are unknown. Retest on the iPhone is required.

## Local startup change and required phone retest

The working branch probes the scene canvas before renderer construction, without inventing precision values or forcing a page reload. In a 430 × 874 Chrome test of 1835, one injected null cleared on the next check (~250 ms) and the scene reached ready. A simulated WebGL loss restored after 300 ms also reached ready, as did an uninterrupted load. With the query forced to keep returning null, the wait ended after nine checks over about two seconds. The expanded message was visible and named shader precision. Removing the injected fault and tapping Try Again reached 1835. These simulations exercise the mitigation only.

**iPhone retest still required** on a build containing the change. Check 1835 from the Observatory after a deliberate relaunch, then compare 1933, 1812, 1871 and 1904. Record whether each selected scene actually renders. On a stall, check expanded Details without copy/paste, capture the exact message and build, try the manual retry and confirm the return action. If another display interruption occurs, record it separately before comparing the next launch.

## Reopened 2026-12-31 after PR #3500

iPhone Mirroring · dev@b49c218d0 · Dec 30, 2026 7:30 PM CT. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

On Dec 31 UTC, Mirroring resumed the older 1933 session with a dark view and a display-interruption banner offering Reload (T-4820). Onset, elapsed time, prior session build at interruption and cause unknown. I deliberately tapped Reload. The following four local attempts all displayed dev@b49c218d0 (Dec 30, 2026, 7:30 PM CT) and stalled before a scene.

| Requested | Action UTC | First observed stall UTC | Countdown |
| --- | --- | --- | --- |
| 1933 | Reload 01:40:56.8 | 01:41:06.4 | 2025 |
| 1933 | Try Again 01:41:35.5 | 01:41:40.6 | 2026 |
| 1812 | Play Here 01:42:56.8 | 01:43:01.7 | 2025 |
| 1933 | Play Here 01:44:15.0 | 01:44:19.9 | 2026 |

On each stall, Details for your teacher opened visibly (T-4822) and read “Could not load the scene — WebGL 2 did not report shader precision. Try again or return to the Observatory.” The countdown was separate from the requested year. After the second attempt, I deliberately closed only Dev Chicago 4D in App Switcher and reopened it at 01:42:42.2. The picker showed Ready / Light Detail before 1812. A saved banner on the 1812 stall had a copied record naming 1904, start 01:41:53.246 during App Switcher use, boot at 1 ms and graphics at 1153 ms. I did not select 1904 or observe an automatic restart in this sequence. Do not count that record as another attempt or a T-4808 recurrence.

Returned to the Observatory and explicitly ran Check Again before selecting 1933. Result by 01:44:03.8 was Ready / Light Detail, graphics not reported, four cores, memory not reported, draw test 40/100 Fair, connection not measured. The phone showed low battery. Network, cache, precise input delivery and underlying reason for the missing precision result are unknown. This blocks measuring time to Home, inter-year travel and in-scene retests. Check recovery after a persistent unavailable graphics context and avoid a Ready recommendation when graphics cannot initialize.

## Post-restart comparison, Dec 31 UTC

After the owner restarted the iPhone, Mirroring connected. Picker recommended cloud play. Local 1812 reached Home and an 1812 → 1835 jump automatically restarted and reached the requested scene. The phone showed dev@8a2006c7f (Dec 30, 2026, 7:47 PM CT). No shader-precision failure appeared in those two tests. The device session and build both changed. This does not isolate a cause and preceded the T-4821 follow-up patch. See T-4807 and T-4808 for timings and the copied stop record.
