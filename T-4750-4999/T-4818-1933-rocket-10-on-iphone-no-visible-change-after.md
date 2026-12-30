---
id: T-4818
title: 1933 Rocket 10 on iPhone — no visible change after two compact clock play attempts, expanded Time panel worked
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3503
claimed_by: run 12/29/2026, 11:38:28 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T09:06:45Z
claimed_run: null
claimed_at: 2026-12-30T05:38:29.874Z
decision: null
decision_answer: null
group: T-4808,T-4818,T-4819,T-4820
---

## User observation

On iPhone via iPhone Mirroring in **1933**, the tester was aboard the **lower deck of Rocket 10** with the clock held at **3:00 PM**. The tester opened the compact clock strip beneath the ride bar. Times below are approximate and in UTC.

- **23:34:12** — The tester clicked toward the green play control on the compact strip. The play triangle and **3:00** remained visible through **23:34:18**.
- **23:34:18** — The tester tried the compact control a second time. By **23:34:20**, there was still no visible change, about eight seconds after the first attempt and two seconds after the second.
- The tester expanded the **Time** panel using the strip chevron. Around **23:34:23**, clicking the larger play control changed the status to **RUNNING** and displayed a pause icon.

## Limits and comparison

The mirrored view does not establish whether either compact-control click reached the phone, which element received it or whether an overlay was involved. The cause is unknown. [T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md) records a separate Rocket 9 sequence with a clock-play attempt near a transition to the arrival screen. No shared cause is established.

## Verification

On iPhone aboard Rocket 10 with time held at 3:00 PM, compare the compact and expanded play controls with the ride bar visible. Check the actual tap target, the time state and the icon after each attempt, using the phone display directly and through Mirroring. Verify that activating either play control starts time and shows the running state.

## Subsequent clock settings and ride context

This is timing context for the same session. The tester did not observe the outcome of the queued stop.

- Around **23:34:25 UTC**, the tester selected **Get off at next stop** on Rocket 10. **Cancel stop** appeared. The town clock ran at **1×** until about **23:35:23**, then at **10×**. During the wait the only phone input was to check Time and change the rate.
- By **23:36:18** the clock read **3:10 PM**. Around **23:36:45** it read about **3:14 PM**. The view visibly progressed, including a red structure appearing in the left foreground without look or movement input.
- **Cancel stop** remained visible through about **23:37:26**, roughly **181 seconds** after the request. The tester then deliberately chose **Get off now**. The panel closed and the player appeared on the ground with an off-ride notice. The tester restored the town clock to **3:00 PM**, held, at **1×**.

The [Sky Ride timing notes](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/docs/RESEARCH/worlds-fairs/1933/SKY-SERVICE.md#L20-L22) give about **253 seconds** for a full crossing and turn. The [ride update](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/main.js#L13150-L13173) uses elapsed frame time, separate from the [town clock rate](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/main.js#L9786-L9793). The remaining ride time when the request was made and any background or mirroring effects are unknown. This sample does not establish a missed stop.

## Separate 1933 retest — queued exit on Rocket 4 with the town clock held

On the **lower deck of Rocket 4**, the tester selected **Get off at next stop** at about **23:39:58 UTC**. The ride panel named **Northerly Island**. The tester kept iPhone Mirroring in the foreground, left the town clock held at **3:00 PM** with **1×** selected and made no further phone inputs while waiting.

**Cancel stop** remained visible until the transition between **23:44:08.545 and 23:44:08.979 UTC**, about **251 seconds** after the request. The ride panel disappeared and an off-ride notice appeared. After closing the inspector, the tester saw the player on the ground.

After the automatic exit from Rocket 4, **Nearby** showed both lower- and upper-deck **Wait and board** entries labeled **“Sky Ride · Northerly Island”**. Both labels matched the destination shown before exit. These in-app cues support a successful queued exit at Northerly Island. The tester did not independently verify the terminal. The earlier Rocket 10 run ended with a manual exit, so its queued-stop outcome remains unknown.

## Separate immediate exit — Rocket 3 upper deck

The tester then boarded the upper deck of **Rocket 3** and selected **Get off** on the ride bar. The player returned to the ground and an off-ride notice appeared. This was a manual, immediate exit. The tester did not queue a stop on Rocket 3.
