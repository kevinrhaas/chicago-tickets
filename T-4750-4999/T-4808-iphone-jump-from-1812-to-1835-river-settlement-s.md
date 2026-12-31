---
id: T-4808
title: iPhone jump from 1812 to 1835 River Settlement stops the page and restarts arrival after Depart
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-31
pr: 3524
claimed_by: run 12/31/2026, 12:12:21 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T20:16:16Z
claimed_run: null
claimed_at: 2026-12-31T18:12:22.544Z
decision: null
decision_answer: null
---

## Environment

One observation on an iPhone via mirroring in Dev Chicago 4D, build `dev@ce410a191` (Dec 29, 2026, 4:16 PM CT). The cause, network conditions and cache state are unknown.

## Steps to reproduce

1. In 1812, end the Fort Dearborn jaunt.
2. Open **Other years**, select **1835** and confirm **Depart**.
3. Watch the **1835 River Settlement** arrival without further phone input.

## Observed behavior

The download reached about 7.6/17.3 MB and the countdown showed 1952. About **27 seconds after Depart**, without any further phone input, the arrival reset to **2026 / Preparing your arrival** and started downloading again. The following banner appeared.

> Page stopped 3.5 s into the visit. Just before: boot to=light@1 (3.5 s before); graphics to=light@1 (6 ms before); flat to=first (0 ms before).

The automatic retry succeeded. It showed **ARRIVED** at about 22:35:59 and the 1835 scene rendered around 22:36:04, roughly **102 seconds after the reset** and **129 seconds after the original Depart**. The banner stayed visible until dismissed. Afterward, **Interact** opened the Fort Dearborn guard house overview and its **Timeline**.

## Expected behavior

The jump should complete and open 1835 River Settlement without a page stop, countdown reset or download restart.

## Acceptance

Repeat the jump on iPhone after ending the Fort Dearborn jaunt. Verify that a single Depart reaches the 1835 scene without a page stop or automatic retry.

## Separate occurrence — 1812 Fort Dearborn from the year picker

Observed through iPhone Mirroring in the same Dev Chicago 4D session on build `dev@ce410a191`. Times below are UTC.

- **About 22:44:28** — After returning to the year picker from the incomplete 1871 run recorded in T-4807, the tester selected **1812 Fort Dearborn** and tapped **Play Here**.
- **About 22:44:52** — Roughly **24 seconds after Play Here**, the arrival countdown showed a year near **1880** and download progress of about **6.8/19.3 MB**. Without further phone input, the screen went black, then white. Arrival restarted at **2026** and the download began again.

The banner read exactly as follows.

> Page stopped 659 ms into the visit. Just before: boot to=light@1 (659 ms before); graphics to=light@1 (7 ms before); flat to=first (0 ms before).

The banner reports **659 ms** as the visit duration. The **24 seconds** is the approximate elapsed time the tester observed through Mirroring from tapping Play Here to the restart.

The automatic retry succeeded without further phone input. By about **22:45:36 UTC**, the 1812 scene and Home panel were visible, roughly **43 seconds after the 22:44:52 reset** and **68 seconds after the original Play Here** as observed through Mirroring. The page-stop banner remained visible. The cause of the restart, network conditions and cache state are unknown.

## Related banner without an observed reset — first 1893 → 1871 Depart

See [T-4813](T-4813-iphone-depart-from-1893-for-1871-shows-1871-arri.md) for the full banner and wrong-year outcome. After Depart at about **22:59:27 UTC**, the 1871 arrival showed a banner by **22:59:30** reporting **638.2 s** in the previous visit and `nav app=jump level=1` as its last event. Loading continued. The tester tapped **Copy details** and made no destination-changing input. By **23:00:37** the home panel showed 1893, confirmed in Free roam. The tester saw no separate loading reset on this attempt. The banner alone does not establish a crash or automatic retry.

## Separate observed reset — second 1893 → 1871 Depart

On `dev@ce410a191` via iPhone Mirroring, the tester again confirmed **“Depart 1893 for 1871?”** around **23:00:58 UTC**. The app showed **“Jumping to 1871”**, then an arrival screen labeled **1871**. At about **23:01:09 UTC**, with no further phone input, the screen went black, then white. **“Opening the city”** reappeared, followed by an arrival countdown starting at **2026**.

The tester saw a new banner.

> Page stopped 2.9 s into the visit. Just before: boot to=light@1 (2.9 s before); graphics to=light@1 (21 ms before); flat to=first (0 ms before).

The **2.9 s** is the visit duration shown in the banner. About **11 seconds** elapsed between confirming Depart and seeing the reset.

**Repeat outcome.** Arrival continued after the visible reset. By **23:03:45 UTC**, the home panel showed **“The Great Fire: Chicago, summer 1871”** and the rail showed **1871**. This was roughly **166–167 seconds after Depart** and **156 seconds after the reset**. There was no destination-changing phone input in the interim. The page-stop banner remained until the tester dismissed it after arrival. This second attempt reached the requested year. The first attempt returned to 1893 (see [T-4813](T-4813-iphone-depart-from-1893-for-1871-shows-1871-arri.md)). The reason for the different outcomes is unknown.

## Navigation banner without an observed reset — 1871 → 1904 Prairie Avenue

On `dev@ce410a191` via iPhone Mirroring, the tester selected **Prairie Avenue** from **1871 After the fire** and confirmed **“Depart 1871 for 1904?”** around **23:05:14 UTC**. By **23:05:16 UTC**, the loading screen displayed **“Page stopped 236.9 s into the visit”**. The last event shown was `nav app=jump level=1 (0 ms before)`.

The **236.9 s** describes the preceding visit. The banner was visible about **2 seconds after Depart**. **1904** was the requested destination. The tester observed no loading reset. At **23:06:01 UTC** the countdown showed **1902** and the label read **“APPROACHING CHICAGO, 1871.”**

By about **23:07:00 UTC**, roughly **106 seconds after Depart**, the home panel had loaded with **1871** on the rail. Dismissing the persistent banner was the first phone input after Depart. The home panel confirmed the return to **1871**. See [T-4813](T-4813-iphone-depart-from-1893-for-1871-shows-1871-arri.md) for the destination mismatch. The banner may reflect planned navigation or a reload. Its cause and any connection to the outcome are unknown.

## Separate observed reset — 1904 Prairie Avenue via Play Here

On `dev@ce410a191` via iPhone Mirroring, the tester returned to the year picker, selected **1904 Prairie Avenue** and tapped **Play Here** around **23:07:22 UTC**. The app showed a 1904 transition and an arrival countdown near **2019**. At about **23:07:28 UTC**, with no further phone input, the screen went black, **“Opening the city”** appeared and a fresh arrival countdown began at **2026**.

> Page stopped 506 ms into the visit. Just before: boot to=light@1 (506 ms before); graphics to=light@1 (4 ms before); flat to=first (0 ms before).

The banner reported **506 ms** into the visit. About **6 seconds** elapsed from Play Here to the visible reset. Loading continued after the reset.

**Outcome.** By **23:09:21 UTC**, progress had advanced to **44.4/62.5 MB**. By about **23:10:04 UTC**, the scene had rendered and the home panel showed **“You're on Prairie Avenue, summer 1904”**. The **506 ms** page-stop banner remained visible. The requested year was reached about **162 seconds after Play Here** and **156 seconds after the observed reset**.

See [T-4807](T-4807-1812-fort-dearborn-on-iphone-takes-about-129-sec.md) for the progress readings and ETA changes. This run does not establish a hard hang. Network conditions, cache state, mirroring conditions and the cause of the reset remain unknown.

## 1933 via Play Here — banner without a distinct reset in the sampled frames

On `dev@ce410a191` via iPhone Mirroring, the tester deliberately force-closed and reopened Dev Chicago 4D. The year picker appeared around **23:19:31 UTC**. The tester selected **1933** and tapped **Play Here** around **23:19:34 UTC**. By about **23:19:38 UTC**, the arrival screen showed this banner.

> Page stopped 2.1 s into the visit. Just before: boot to=light@1 (2.1 s before); graphics to=light@1 (62 ms before); flat to=first (0 ms before).

The banner reports **2.1 seconds** into the visit. It was visible roughly **4 seconds after Play Here**. The sequence of events in the banner resembles the 1904 picker report above. In this 1933 observation, the sampled frames showed no distinct loading reset. The deliberate picker navigation could explain the banner. The cause is unknown.

**Outcome.** By about **23:20:26 UTC**, the 1933 home scene had rendered. The banner remained until the tester dismissed it. The tester tapped **Free roam** around **23:20:29 UTC**. By about **23:20:51 UTC**, roughly **22 seconds later**, the Sky Ride scene was visible in Free roam. Timings were observed through iPhone Mirroring.

## Separate in-scene reset after the 1933 trek — Rocket 9

After completing **Rocket Car Over the Lagoon**, the tester chose **Keep exploring** and remained aboard **Rocket 9**. Observed on iPhone via iPhone Mirroring, build `dev@ce410a191`. All times below are approximate and in UTC.

- **23:32:06** — The tester selected **Get off at next stop** and saw a notice that the request was queued. The tester did not see whether disembarkation occurred.
- **23:32:24** — The tester tapped **3:00** on the HUD. A clock strip appeared.
- **23:32:25.5** — The tester tapped **Navigator**.
- **23:32:27.4** — The mirrored view went black, then showed **Opening the city** and a fresh **2026** arrival screen.

A click intended for the green clock-play button was dispatched at approximately the first observed black frame. Mirroring leaves the delivery, actual target and order of the click relative to the screen change uncertain. The banner's last recorded event is `nav` for `inspect` at level 1. It does not identify the target of that click.

The earlier 1933 picker observation showed a banner without a distinct reset in the sampled frames. Here the tester saw the transition back to arrival during an active visit. No planned reload or destination change was established. The cause is unknown.

**Arrival outcome.** Around **23:33:22 UTC**, the fresh arrival screen showed **17.3/18.2 MB** and “almost there” with the countdown near **1934**. By about **23:33:28 UTC**, roughly **61 seconds after the observed transition**, the **Century of Progress, summer 1933** home panel had rendered. The banner remained visible until the tester dismissed it. The tester did not observe whether the original queued request to get off Rocket 9 took effect.

### Banner JSON supplied by the tester

```json
{"page":"my9bw2ql-h125","year":"1933","build":"DEV PREVIEW · dev@ce410a191 · Dec 29, 2026, 4:16 PM CT","start":1798586377437,"ended":null,"last":{"t":766486,"calls":382,"draws":468,"tris":1186742,"geo":2014,"tex":232,"progs":221,"geoMB":183,"texMB":33,"w":430,"h":874,"ratio":1,"heap":null,"at":"1905,-2920"},"entries":[{"t":9,"k":"boot","to":"light@1"},{"t":4738,"k":"graphics","to":"light@1"},{"t":4760,"k":"flat","to":"first"},{"t":46648,"k":"ready"},{"t":76117,"k":"nav","level":1,"app":"home"},{"t":77618,"k":"nav","level":1,"app":"confidence"},{"t":91238,"k":"nav","level":0,"app":"confidence"},{"t":147828,"k":"nav","level":1,"app":"inspect"},{"t":181350,"k":"nav","level":1,"app":"jaunts"},{"t":182034,"k":"nav","level":0,"app":"jaunts"},{"t":220602,"k":"nav","level":1,"app":"jaunts"},{"t":222168,"k":"nav","level":1,"app":"goto"},{"t":230393,"k":"nav","level":0,"app":"goto"},{"t":566475,"k":"tap","to":"point"},{"t":573120,"k":"tap","to":"point"},{"t":573324,"k":"nav","level":1,"app":"inspect"},{"t":574970,"k":"nav","level":0,"app":"inspect"},{"t":625318,"k":"tap","to":"point"},{"t":625614,"k":"nav","level":1,"app":"inspect"},{"t":632910,"k":"nav","level":0,"app":"inspect"},{"t":768865,"k":"nav","level":1,"app":"inspect"}]}
```

## Separate in-scene restart — John J. Glessner House, 1933

**Build clarification.** The copied diagnostic for page `my9ccony-nlg2` identifies the stopped page as **`dev@12568634c`** (Dec 29, 2026, 5:12 PM CT). The original observation listed `dev@ce410a191`. This clarification applies only to this occurrence.

On iPhone via iPhone Mirroring, the tester selected **Go To → John J. Glessner House** in **1933**, closed the inspector and made two look drags. The tester could distinguish little change in the camera view, then opened and closed the inspector.

Around **23:50:49 UTC**, the tester clicked the **Navigator** pill. The next observed frame was black. **“Opening the city”** appeared, followed by a fresh **2026** arrival sequence. The tester did not intentionally reload or jump to another year. Whether the click reached the app and how its delivery lined up with the transition are unknown.

### Page-stop banner

- **“Page stopped 1096.3 s into the visit”**. This duration refers to the visit.
- Recent events included `nav app=inspect` at levels **0** and **1**. The last listed event was `nav app=inspect level=1` at **0 ms before**.
- Last read — **398 draws**, **1.53M triangles**, **299 textures (39 MB)**, **1437 geometries (195 MB)**, **175 programs**, **430×874 at 1x**.

The observed return to the arrival screen resembles the Rocket 9 sequence above. The cause is unknown. Neither the event list nor the observed timing establishes a connection to the click or to mirroring. The Glessner House comparison for [T-4815](T-4815-1933-logbook-on-iphone-shows-no-places-after-go-.md) remains incomplete. This observation does not establish a physical visit or a Logbook result.

### Full diagnostic supplied by the tester

The page start plus the final event offset gives **23:50:48.618 UTC** on Dec 29, consistent with the reported time, visit duration and rendering statistics. This is the last logged event time. The diagnostic has `ended: null`, so the exact stop time and the order of input delivery remain unverified.

```json
{"page":"my9ccony-nlg2","year":"1933","build":"DEV PREVIEW · dev@12568634c · Dec 29, 2026, 5:12 PM CT","start":1798587152350,"ended":null,"last":{"t":1094070,"calls":331,"draws":398,"tris":1532117,"geo":1437,"tex":299,"progs":175,"geoMB":195,"texMB":39,"w":430,"h":874,"ratio":1,"heap":null,"at":"1343,-3309"},"entries":[{"t":820425,"k":"nav","level":0,"app":"goto"},{"t":828039,"k":"nav","level":1,"app":"goto"},{"t":832050,"k":"nav","level":2,"app":"goto"},{"t":832954,"k":"nav","level":1,"app":"inspect"},{"t":852931,"k":"nav","level":0,"app":"inspect"},{"t":861228,"k":"nav","level":1,"app":"inspect"},{"t":867092,"k":"nav","level":1,"app":"logbook"},{"t":882181,"k":"nav","level":1,"app":"goto"},{"t":887404,"k":"nav","level":1,"app":"inspect"},{"t":888611,"k":"nav","level":1,"app":"confidence"},{"t":889824,"k":"nav","level":1,"app":"logbook"},{"t":894727,"k":"nav","level":0,"app":"logbook"},{"t":922480,"k":"nav","level":1,"app":"logbook"},{"t":924738,"k":"nav","level":1,"app":"guide"},{"t":928281,"k":"nav","level":2,"app":"guide"},{"t":931066,"k":"nav","level":2,"app":"goto"},{"t":932911,"k":"nav","level":1,"app":"inspect"},{"t":934613,"k":"nav","level":1,"app":"logbook"},{"t":935564,"k":"nav","level":0,"app":"logbook"},{"t":952496,"k":"nav","level":1,"app":"logbook"},{"t":953528,"k":"nav","level":0,"app":"logbook"},{"t":969082,"k":"nav","level":1,"app":"logbook"},{"t":974164,"k":"nav","level":0,"app":"logbook"},{"t":1003116,"k":"nav","level":1,"app":"logbook"},{"t":1003999,"k":"nav","level":0,"app":"logbook"},{"t":1006610,"k":"nav","level":1,"app":"logbook"},{"t":1007455,"k":"nav","level":0,"app":"logbook"},{"t":1031619,"k":"nav","level":1,"app":"logbook"},{"t":1041045,"k":"nav","level":1,"app":"goto"},{"t":1043693,"k":"nav","level":0,"app":"inspect"},{"t":1048549,"k":"pick","meshes":0,"batches":8},{"t":1048565,"k":"picked","hit":"structures:merged"},{"t":1056380,"k":"nav","level":1,"app":"inspect"},{"t":1061719,"k":"nav","level":1,"app":"goto"},{"t":1064213,"k":"nav","level":0,"app":"inspect"},{"t":1068353,"k":"nav","level":1,"app":"inspect"},{"t":1070838,"k":"nav","level":0,"app":"inspect"},{"t":1081184,"k":"nav","level":1,"app":"inspect"},{"t":1082481,"k":"nav","level":0,"app":"inspect"},{"t":1096268,"k":"nav","level":1,"app":"inspect"}]}
```

## Separate in-scene restart — 1933 Believe It or Not, Goal 1

On `dev@ce410a191` via iPhone Mirroring, **Goal 1** of **Believe It or Not** was active in **1933**. Times are approximate and in UTC.

- **00:03:30** — After a look drag, the mirrored screen appeared blue-tinted. The view stayed visually unchanged for several seconds while the trek timer advanced.
- **00:03:34.5** — The tester clicked the **Navigator** pill. Normal colour returned and Navigator opened beneath the trek card.
- **By 00:03:35.3** — With no further phone input, the screen went black. A fresh arrival screen followed.

**Partial banner details.** The banner read **“Page stopped 760.3 s into the visit”** and last listed `nav app=inspect level=1` at **0 ms before**. The full copied diagnostic was not provided.

The tester did not intentionally reload or jump to another year. **The outcome of Goal 1 was not observed.** The last listed event matches the Glessner House report above. The mirrored sequence and banner do not establish when or how the app received the inputs, what caused the restart or whether the two incidents share a cause.

### Automatic retry and trek options

By about **00:04:25.8 UTC**, roughly **50 seconds** after the **00:03:35.3 UTC** black screen, the automatic retry displayed the **“Century of Progress · summer 1933”** home panel. The page-stop banner was still visible. By **00:04:31.6 UTC**, Free roam had opened at **Sky Ride west**. No active trek card was visible.

The tester opened **Navigator → Jaunts → Believe It or Not**. The start dialog offered **“Walk there with directions,” “Jump there,”** and **“Not now.”** No resume control was visible in that dialog. The tester chose **“Not now.”** This observation leaves open whether a resume option exists elsewhere and how the app stores completed progress.

See [T-4810](T-4810-1812-a-note-for-the-wharf-on-iphone-3d-view-goes.md) for the earlier visibility observation on the approach to Living Wonders during Goal 1 of this run.

## Separate in-scene restart — 1933 Confidence near the States Building

During the existing visit via iPhone Mirroring, **By grade** tinted the scene and **Normal** restored it. Around **00:17:57.8 UTC**, the tester tapped **X-ray** from **Normal**. Normal remained selected and a small spinner appeared. See [T-4816](T-4816-1933-confidence-on-iphone-by-grade-stayed-visibl.md) for the Confidence observation.

By **00:18:00 UTC**, without further phone input, the mirrored view had gone black. The tester then saw **“Opening the city”** and a fresh **1933** arrival. The tester did not intentionally reload or jump to another year.

**Partial banner details.** The banner read **“Page stopped 851.9 s into the visit”**. The last listed navigation entry was `app=confidence level=1` at **0 ms before**. The full copied diagnostic was not provided. Neither the banner nor the mirrored sequence establishes input delivery, whether X-ray took effect or what caused the restart.

**Retry outcome.** The 1933 home scene appeared around **00:19:02 UTC**, about **62 seconds** after the black screen at 00:18:00. By **00:19:09 UTC**, Free roam had opened at **Sky Ride west**.

**Build evidence.** After the retry, the tester copied this text from **About** on the reloaded page.

> DEV PREVIEW · dev@c7f27bfcc · Dec 29, 2026, 5:56 P

The timestamp may be truncated. This identifies the post-retry build only. The original report listed `dev@ce410a191` for the earlier visit. The stopped page’s build remains independently unverified because the full diagnostic for this 851.9-second visit was unavailable.

## Reopened 2026-12-30 after PR #3503

iPhone Mirroring · dev@a75ae5fd8 · Ready / Light Detail. Single session. Input delivery, network and cache conditions unverified.

Four of six selected destinations showed a fresh page-stop banner without intervening phone input. All recovered automatically into the correct year. No hard hang, shader error, display loss or specific cause established. Times from the action through Mirroring are upper bounds to first observed Home or scene. The diagnostic offsets measure time from the interrupted visit start to its last saved event only.

| UTC action | First banner by | Last saved event | Scene by |
| --- | --- | --- | --- |
| 14:51:23.77 Depart 1812 for 1835 after ending the fort jaunt | +23 s | terrain 5423 ms | +91 s |
| 14:55:43.4 Depart 1835 for 1893 | +64 s | ground 6161 ms | +82 s |
| 14:58:15 Depart 1893 for 1871 | +16 s | scene 0/299 at 2026 ms | +248 s |
| 15:05:50.93 picker 1933 Play Here | +37 s | ground 9564 ms | +99 s |

1933 showed 1992 and 1.1/14.5 MB then 2026 Preparing your arrival and 0.1/14.5 MB. No stop observed on picker 1812 or 1871 → 1904. See T-4807. Investigate and reduce startup pressure and repeat these paths on iPhone. Verify scene entry without an unplanned restart. Preserve diagnostics and recovery.

### Copied interrupted records

```json
[{"page":"mya96gyw-zo9k","year":"1835","build":"DEV PREVIEW · dev@a75ae5fd8 · Dec 30, 2026, 3:09 AM CT","start":1798642289768,"ended":null,"last":null,"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1835&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":1358,"k":"phase","to":"scene"},{"t":1373,"k":"graphics","to":"light@1"},{"t":1381,"k":"flat","to":"first"},{"t":1803,"k":"scene","to":"0/765"},{"t":5422,"k":"scene","to":"759/765"},{"t":5423,"k":"phase","to":"terrain"}]},{"page":"mya9bzod-afkl","year":"1893","build":"DEV PREVIEW · dev@a75ae5fd8 · Dec 30, 2026, 3:09 AM CT","start":1798642547293,"ended":null,"last":null,"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1893&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":1501,"k":"phase","to":"scene"},{"t":1518,"k":"graphics","to":"light@1"},{"t":1531,"k":"flat","to":"first"},{"t":2155,"k":"scene","to":"0/0"},{"t":2156,"k":"phase","to":"terrain"},{"t":5227,"k":"phase","to":"buildings"},{"t":6161,"k":"phase","to":"ground"}]},{"page":"mya9f96j-r7qr","year":"1871","build":"DEV PREVIEW · dev@a75ae5fd8 · Dec 30, 2026, 3:09 AM CT","start":1798642699579,"ended":null,"last":null,"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1871&e=4176&n=-11098&bearing=270&pitch=0&season=summer&hour=15%3A"},{"t":1780,"k":"phase","to":"scene"},{"t":1809,"k":"graphics","to":"light@1"},{"t":1831,"k":"flat","to":"first"},{"t":2026,"k":"scene","to":"0/299"}]},{"page":"mya9oyxw-t5i6","year":"1933","build":"DEV PREVIEW · dev@a75ae5fd8 · Dec 30, 2026, 3:09 AM CT","start":1798643152868,"ended":null,"last":null,"entries":[{"t":0,"k":"boot","to":"light@1"},{"t":596,"k":"phase","to":"scene"},{"t":613,"k":"graphics","to":"light@1"},{"t":625,"k":"flat","to":"first"},{"t":854,"k":"scene","to":"0/3"},{"t":1798,"k":"phase","to":"terrain"},{"t":2715,"k":"phase","to":"buildings"},{"t":9564,"k":"phase","to":"ground"}]}]
```

## Local candidate for PR #3506 · 30 December 2026

Staged phone layer reads, capped the number of scene loads and reduced upload batch size. The recorder samples during startup. In local touch Chromium all four previously interrupted destinations rendered. Peak outstanding 1871 assets fell from 298 to 32 and held bytes from 29.6 to 3.8 MB. Browser backing memory varied, with a higher 1835 sample in one comparison. No specific reason for iPhone page stops has been established. Retest 1812 → 1835 → 1893 → 1871 and picker → 1933, retain any new diagnostics and inspect recovery and destination if interrupted.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.

## Reopened 2026-12-30 after PR #3506

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. Picker recommended cloud play. Selected Play Here on Light Detail. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

From 1812 Free roam → Navigator → Home → Other years → 1835 → Depart at 20:06:36.5 UTC. Another app appeared during loading. Returned to Chicago via the iPhone back link at 20:07:54. The saved trail has hidden at 3364 ms, shown at 67942 ms. At 20:08:22, 1953 and 13.9 MB / Streets. White screen by 20:08:29, fresh 2026 arrival and Page stopped banner by 20:08:32. No deliberate retry. The banner's 101.3 s is the last saved sample offset, not elapsed since Depart. Copied details during automatic recovery. Rendered 1835 by 20:10:06, about 97 s after the white screen, with the banner still present until dismissed. This sample includes backgrounding and is not a continuous foreground measurement. No specific cause established.

### Copied diagnostic

```json
{"page":"myakfy02-hzaa","year":"1835","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798661207523,"ended":null,"last":{"t":101294,"calls":2,"draws":2,"tris":2940,"geo":100,"tex":149,"progs":26,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":0,"k":"boot","to":"light@1","q":"?moment=1&year=1835&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":2594,"k":"phase","to":"scene"},{"t":2621,"k":"graphics","to":"light@1"},{"t":2637,"k":"flat","to":"first"},{"t":3364,"k":"hidden"},{"t":67932,"k":"scene","to":"197/765"},{"t":67942,"k":"shown"},{"t":70942,"k":"scene","to":"653/765"},{"t":72830,"k":"phase","to":"terrain"},{"t":77297,"k":"phase","to":"buildings"},{"t":88641,"k":"phase","to":"ground"}]}
```

## Foreground comparisons on dev@a0a7a2985, 2026-12-30 UTC

Same phone and settings. Navigator → Home → Other years. No additional phone input observed between each Depart and reset, no intentional reload, no hidden event in either copied trail. Used Copy details during each automatic retry. Offsets below are relative to the app's own saved trail. No specific cause established.

- 20:11:46.9 Depart 1835 for 1812. At 20:12:04, 2.9 MB Buildings. Back to Preparing your arrival by 20:12:07, elapsed 0:08 by 20:12:15. Banner last record 11.7 s (Buildings). Home by 20:12:47 and exterior with 1812 on rail by 20:12:52.
- 20:13:33.1 Depart 1812 for 1835. At 20:14:06, 6.0 MB Streets, elapsed 0:29. Back to 2026 / 0.1 MB / 0:02 by 20:14:13. Banner last record 32.8 s, latest phase Ground. Retry reached 6.5 MB Streets by 20:14:58. Observation connection dropped during retry. On reconnect at 20:20:35 the 1835 scene and same banner were visible. Completion time unknown.

```json
[{"page":"myakmgaz-0gm0","year":"1812","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798661511179,"ended":null,"last":{"t":11608,"calls":1,"draws":1,"tris":12,"geo":14,"tex":2,"progs":5,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":2,"k":"boot","to":"light@1","q":"?moment=1&year=1812&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":3372,"k":"phase","to":"scene"},{"t":3408,"k":"graphics","to":"light@1"},{"t":3420,"k":"flat","to":"first"},{"t":3653,"k":"scene","to":"0/68"},{"t":4679,"k":"phase","to":"terrain"},{"t":11731,"k":"phase","to":"buildings"}]},{"page":"myakoq8i-g2fj","year":"1835","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798661617362,"ended":null,"last":{"t":32774,"calls":1,"draws":1,"tris":12,"geo":62,"tex":149,"progs":22,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1835&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":2193,"k":"phase","to":"scene"},{"t":2233,"k":"graphics","to":"light@1"},{"t":2262,"k":"flat","to":"first"},{"t":2647,"k":"scene","to":"0/765"},{"t":5711,"k":"scene","to":"301/765"},{"t":8440,"k":"phase","to":"terrain"},{"t":13920,"k":"phase","to":"buildings"},{"t":25146,"k":"phase","to":"ground"}]}]
```

## 1893 following a deliberate retry · dev@a0a7a2985

After the separate module error in T-4826, manually selected Try Again at 20:21:57.5 UTC. No further phone input before the black screen at 20:22:12 and automatic retry with banner by 20:22:18. Ground was the last recorded phase. Last read 7.1 s into that visit. First View showed 5.6 MB from 20:23:07 through 20:24:11 in samples. Home at Grand Basin by 20:24:18 with banner. Summer 1893 confirmed. No attribution of cause or relationship to the import error.

```json
{"page":"myakzgwg-543x","year":"1893","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798662118480,"ended":null,"last":{"t":7109,"calls":1,"draws":1,"tris":30752,"geo":26,"tex":29,"progs":9,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1893&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":786,"k":"phase","to":"scene"},{"t":798,"k":"graphics","to":"light@1"},{"t":803,"k":"flat","to":"first"},{"t":1051,"k":"scene","to":"0/0"},{"t":1052,"k":"phase","to":"terrain"},{"t":3967,"k":"phase","to":"buildings"},{"t":4873,"k":"phase","to":"ground"}]}
```

## 1893 to 1871 · dev@a0a7a2985 · iPhone Mirroring · Dec 30 UTC

After reaching Grand Basin, free roam → Navigator → Home → Other years → 1871 → Depart at 20:25:09.6. Screen showed 18.6 MB Scene by +15 s. Fresh 2026 Preparing your arrival by +40 s, page stop banner by +44 s. No further phone input before restart. Last read 32.9 s into the interrupted visit, latest recorded phase Buildings. Copied details during automatic retry.

Retry showed 11 MB Buildings at +52–79 s, 22 MB Streets at +123–228 s and 32.3 MB First View at +250–374 s in samples. Elapsed restarted with the retry. No speculative ETA seen during active loading. ARRIVED by 20:31:27, Home by 20:31:35 (about 385 s from Depart, about 345 s from observed reset) with the banner. Card, confirmation and first Home matched 15 July 1871, before any chapter selection. No hard hang or cause established. Mirroring and varying conditions prevent attributing the difference from the earlier 248 s sample to the build.

```json
{"page":"myal3ni0-01ea","year":"1871","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798662313656,"ended":null,"last":{"t":32855,"calls":1,"draws":1,"tris":12,"geo":14,"tex":2,"progs":5,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1871&e=4800&n=-11901.89&bearing=210.5&pitch=0&season=summer&hour="},{"t":2439,"k":"phase","to":"scene"},{"t":2479,"k":"graphics","to":"light@1"},{"t":2505,"k":"flat","to":"first"},{"t":2863,"k":"scene","to":"0/299"},{"t":5925,"k":"scene","to":"56/299"},{"t":9093,"k":"scene","to":"223/299"},{"t":10482,"k":"phase","to":"terrain"},{"t":15683,"k":"phase","to":"buildings"}]}
```

## 1871 → 1904 · dev@a0a7a2985 · Dec 30 UTC

After choosing Before the fire in July 1871, Navigator → Home → Other years → Prairie Avenue → Depart 1871 for 1904 at 20:32:59.9. The loader showed the correct 1904 destination, 48.5 MB Buildings at 20:33:22–34. By 20:33:42, without additional phone input, the iPhone showed “A problem repeatedly occurred” on the dev 1904 URL with via=jump and from=1871. No scene or automatic recovery observed. The error persisted after a tap aimed at the top-left close control. No wrong-year landing established (T-4813).

Deliberately force-closed only Dev Chicago 4D around 20:34:30. Relaunched at 20:34:42. Picker showed Ready / Light Detail. Selected 1904 Play Here at 20:35:11. The banner here reported 22.9 s, with a copied start timestamp of 20:33:08.113 and the jump pose, consistent with the prior failed attempt. This banner alone does not imply a new restart. Conditions and underlying cause unknown.

```json
{"page":"myaldtld-vw4o","year":"1904","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798662788113,"ended":null,"last":{"t":22915,"calls":1,"draws":1,"tris":12,"geo":14,"tex":2,"progs":5,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":2,"k":"boot","to":"light@1","q":"?moment=1&year=1904&e=1135&n=1070&bearing=355&pitch=0&season=summer&hour=15%3A00"},{"t":1630,"k":"phase","to":"scene"},{"t":1655,"k":"graphics","to":"light@1"},{"t":1683,"k":"flat","to":"first"},{"t":1853,"k":"scene","to":"0/287"},{"t":4861,"k":"scene","to":"86/287"},{"t":7262,"k":"phase","to":"terrain"},{"t":9965,"k":"phase","to":"buildings"}]}
```

From the picker, the second run showed 28.4 MB Buildings between 20:35:27 and 20:36:25 in samples, 34.5 MB Streets by 20:36:43 and 36.1 MB First View by 20:37:10. ARRIVED by 20:37:58, Prairie Avenue Home with the 1 July 1904 date by 20:38:04 (~173 s from Play Here). No new page stop observed on this direct attempt.

## 1933 from the picker · dev@a0a7a2985 · Dec 30 UTC

Returned from 1904 via All Destinations. Ready / Light Detail. Play Here at 20:38:45. At 20:39:15, Streets 3.7 MB elapsed 0:28, year 1944. By 20:39:20, 0.3 MB Scene elapsed 0:02, year 2024, with no further phone input. Page stopped banner with last record at 27.8 s and Ground as latest phase. Copied the record on retry. First View held at 3.2 MB in samples from 20:39:56 to 20:41:38. Home visible by 20:41:47, 182 s from Play Here, confirmed summer 1933. Dismissed the banner thereafter. No specific cause established.

```json
{"page":"myall2z8-6127","year":"1933","build":"DEV PREVIEW · dev@a0a7a2985 · Dec 30, 2026, 1:36 PM CT","start":1798663126868,"ended":null,"last":{"t":27771,"calls":8,"draws":8,"tris":158805,"geo":37,"tex":77,"progs":17,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":0,"k":"boot","to":"light@1"},{"t":573,"k":"phase","to":"scene"},{"t":579,"k":"graphics","to":"light@1"},{"t":583,"k":"flat","to":"first"},{"t":958,"k":"scene","to":"0/3"},{"t":1804,"k":"phase","to":"terrain"},{"t":3009,"k":"phase","to":"buildings"},{"t":8665,"k":"phase","to":"ground"}]}
```

## Local candidate checks · December 30, 2026 · awaiting full gate

Local Chromium at 430 × 874 confirmed one way two graphics contexts can overlap. On the #3506 staged 1812 → 1835 jump with the back-forward cache enabled and navigator.xr unavailable, the original page reported persisted=true with a live 430 px WebGL drawing buffer on pagehide and Back. The candidate retires that renderer only on a confirmed transfer when memory saving is on, including returning to the Observatory. The corresponding departure reported a lost context with zero buffer width, and Back rebuilt 1812 from its address with a live renderer. The cached desktop comparison resumed its original context. An uncached touch run also returned to a usable scene. This is a mitigation for a demonstrated browser behavior. The cause of the iPhone stops remains unknown. Physical retest required on a deployed candidate, including ordinary jumps, picker entry, Back, cancellation and repeated arrivals.

## Reopened 2026-12-31 after PR #3507

iPhone Mirroring · dev@8a2006c7f · Dec 30, 2026 7:47 PM CT. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

After a device restart, the picker recommended cloud play. Selected local Light Detail. First 1812 rendered without an observed stop (T-4807). Started Fort Dearborn, Building by Building, ended at the first stop, returned to town and expanded Navigator → Home → Other years → Chicago 1835. Confirmed “Depart 1812 for 1835?” at 02:14:21.319 UTC. At 02:14:49.570 the loader showed 7.6 MB / Buildings. It reached 7.9 MB / Streets and 1885 at 02:15:14.462, went black by 02:15:19.789 (~58 s from Depart), then showed a fresh 6.0 MB / Terrain and elapsed 0:11 at 02:15:32.911. No intervening phone input. The banner reported “Page stopped. Last record 53.0 s into the visit.” Its 53 seconds is the recorded visit interval. Ground was the last logged phase, with no proof of cause. Copied details during automatic retry at 02:16:04.522. The requested 1835 scene rendered by 02:17:14.664 (~173 s after Depart), with 1835 on the rail and Navigator, banner still present. No deliberate reload. This build contains #3507. The new T-4821 follow-up was still local.

Copied diagnostic

```json
{"page":"myaxkpby-1zo1","year":"1835","build":"DEV PREVIEW · dev@8a2006c7f · Dec 30, 2026, 7:47 PM CT","start":1798683264574,"ended":null,"last":{"t":53039,"calls":2,"draws":2,"tris":2940,"geo":100,"tex":149,"progs":26,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1835&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":2213,"k":"phase","to":"scene"},{"t":2235,"k":"graphics","to":"light@1"},{"t":2249,"k":"flat","to":"first"},{"t":2731,"k":"scene","to":"0/765"},{"t":5797,"k":"scene","to":"400/765"},{"t":8413,"k":"phase","to":"terrain"},{"t":16276,"k":"phase","to":"buildings"},{"t":32956,"k":"phase","to":"ground"}]}
```

## 1835 to 1933 after the phone restart · 2026-12-31 UTC

Same iPhone Mirroring dev@8a2006c7f, local Light Detail. From the recovered 1835 scene selected Other years → A Century of Progress. Confirmed Depart at 02:19:53.343. At 02:20:36.626 the readout showed 7.1 MB / Streets and elapsed 0:40. By 02:20:47.743 it was preparing again and by 02:20:58.880 showed 2.9 MB / Streets, elapsed 0:17 and the page-stop banner. No intervening input. The last copied sample was 39.175 seconds into that visit. Last logged phase Ground, different counters from the 1835 sample. No inference of a common cause.

Copied the banner at 02:21:02.381. The automatic retry showed 6.8 MB / First View and year 1934 from 02:21:53 to 02:24:39, with elapsed 3:26 unchanged in the final samples. By 02:24:44.174 the scene and Home controls appeared (about 291 s after Depart). The title confirmed A Century of Progress, summer 1933. Banner persisted until dismissed. No hang established. Network, caching, delivery and Mirroring latency unknown.

```json
{"page":"myaxrues-l96y","year":"1933","build":"DEV PREVIEW · dev@8a2006c7f · Dec 30, 2026, 7:47 PM CT","start":1798683597748,"ended":null,"last":{"t":39175,"calls":8,"draws":8,"tris":158805,"geo":37,"tex":77,"progs":17,"geoMB":null,"texMB":null,"w":300,"h":150,"ratio":1,"heap":null,"at":null},"entries":[{"t":1,"k":"boot","to":"light@1","q":"?moment=1&year=1933&e=1112&n=180&bearing=45&pitch=0&season=summer&hour=15%3A00&v"},{"t":2214,"k":"phase","to":"scene"},{"t":2241,"k":"graphics","to":"light@1"},{"t":2260,"k":"flat","to":"first"},{"t":2393,"k":"scene","to":"0/3"},{"t":3419,"k":"phase","to":"terrain"},{"t":6299,"k":"phase","to":"buildings"},{"t":22216,"k":"phase","to":"ground"}]}
```

## Reopened 2026-12-31 after PR #3516

iPhone 15 Pro Max via Mirroring · dev@f7fd99470 · Dec 31, 2026 2:17 AM CT · Ready / Light Detail. One session. Timings are sample bounds. Input delivery, network and cache conditions uncontrolled.

Both jumps restarted on their own and eventually recovered into the requested scene. No intervening input from Depart to recovery. The banner times below are last records, distinct from elapsed time since Depart. Last phases differ and neither establishes cause.

- From 1812 after People and Ask, Home → Other years → Chicago 1835. Depart at 08:40:09.714 UTC. 7.9 MB / Streets and elapsed 0:35 at 08:40:46.909. At 08:40:57.016 the loader was back to 5.7 MB / Terrain, elapsed 0:08. Banner reported “Page stopped. Last record 34.5 s into the visit.” It listed scene to=750/765 (26.7 s before), terrain (26.6 s), buildings (19.1 s), ground (6.7 s). Last read 2 draws, 3k triangles, 149 textures, 100 geometries, 24 programs, 300×150 at 1x. Rendered by 08:42:05.936 (about 116 s), 1835 Navigator confirmed, banner persisted until dismissed.
- From the recovered 1835 scene, Home → Other years → A Century of Progress. Depart at 08:42:38.183 UTC. 14.7 MB / First View and elapsed 0:46 at 08:43:26.578. Transition at 08:43:37.690. By 08:43:48.798 the loader showed 1.7 MB / Streets and elapsed 0:10. Banner reported “Page stopped. Last record 55.6 s into the visit.” It listed ground (48.4 s before), flora (15.6 s), interaction (15.6 s), ready (0 ms). Last read 1 draw, 2 triangles, 81 textures, 37 geometries, 129 programs, 430×874 at 1x. Home by 08:44:28.613 (about 111 s), title confirmed summer 1933. Banner dismissed after arrival. Free roam rendered the Sky Ride exterior.

Compare #3516 and the earlier automatic recoveries. Check both direct jumps for uninterrupted arrival. No permanent hang or intentional reload observed.

## Reopened after #3521 · iPhone Mirroring 2026-12-31 · dev@c78d1059f

One session, Light Detail, UTC sampling bounds. App resumed 1933 on launch. Intentionally returned to picker during that arrival. 1812 Play Here at 15:29:55, home by 15:30:32 and Fort Dearborn rendered in Free roam. No stop observed on that entry.

- Free roam → Navigator → Other years → 1835 → Depart 1812 for 1835 around 15:31:10. Observation tool lost the intervening samples. On reconnect at 15:37:03 the exterior rendered with 1835 on the rail and a persistent banner. No further input from the tester during the gap. Retry timing and intervening screens unknown. Banner reported “Page stopped. Last record 20.6 s into the visit.” scene to=332/765 (15.3 s before), scene to=601/765 (12.3 s), terrain (11.0 s), buildings (2.8 s). Last read 1 draw, 12 triangles, 2 textures, 14 geometries, 9 programs, 300×150 at 1x. Dismissed after recovery.
- Navigator → Other years → A Century of Progress → Depart 1835 for 1933 at 15:37:41.631. At 15:38:29.932 First view, 4.9 MB, elapsed 0:45. Black by 15:38:32.791. By 15:38:39.894, arrival again at 0.9 MB, elapsed 0:07. No further phone input until after recovery. Banner “Page stopped. Last record 44.7 s into the visit.” buildings (42.3 s before), ground (41.1 s), flora (17.4 s), interaction (17.3 s). Last read 1 draw, 12k triangles, 138 textures, 68 geometries, 129 programs, 430×874 at 1x. Home by 15:39:22.137 (within 101 s of Depart), confirmed A Century of Progress · summer 1933 and correct rail. Banner persisted until dismissed.

The banner ages are recorded visit times. Cause, input delivery, network and cache state unestablished. Both destinations recovered. #3521 reduced upload bursts in desktop tests but did not prevent these reports. Recheck both jumps for uninterrupted arrival.

## Reopened after #3523 · iPhone Mirroring 2026-12-31 · fead1207d and 233b578c2

One iPhone 15 Pro Max Mirroring session, Ready / Light Detail. All times UTC, measured at the Mac in sampled frames. Each banner gives the age of the last record within the interrupted visit, separately from wall time since Depart or Play Here. No intentional refresh and no tester input between the initiating action and each recovery. Input delivery, network, cache state and cause unestablished.

- dev@fead1207d (11:42 AM CT). Picker → 1812 Fort Dearborn → Play Here at 17:53:47.270. Home by 17:54:16.954, then rendered exterior in Free roam. No observed restart.
- Free roam → Navigator → Other years → 1835 → Depart 1812 for 1835 at 17:54:40.818. At 17:55:15.470 Streets, 8.4 MB, elapsed 0:32. Dark at 17:55:23.569. Back to Terrain, 6.0 MB, elapsed 0:07 at 17:55:31.671. Banner “Page stopped. Last record 38.8 s into the visit.” Terrain (32.0 s before), buildings (26.7 s), ground (18.0 s), flora (1.4 s). Last read 3 draws, 38k triangles, 163 textures, 141 geometries, 28 programs, 300×150 at 1x, build fead1207d. Home by 17:56:17.397, within 97 s of Depart. Dismissed the persistent banner. Verified 1835 rail and exterior.
- Navigator → Other years → A Century of Progress → Depart 1835 for 1933 at 17:56:55.906. Streets at 17:57:13.638, 5.7 MB, elapsed 0:15. At 17:57:22.755 the timer had reset to 0:05 with 0.9 MB, Buildings. Banner “Page stopped. Last record 16.1 s into the visit.” Scene 0/3 (15.2 s before), terrain (13.9 s), buildings (11.7 s), ground (9.2 s). Last read 1 draw, 38k triangles, 77 textures, 37 geometries, 17 programs, 300×150 at 1x, build fead1207d. Home by 17:58:03.428, within 68 s of Depart. Dismissed the persistent banner and confirmed the summer 1933 title and rendered Sky Ride exterior.
- Separate comparison. 1933 → Navigator → Other years → Recall → Return at 17:58:40.491. Observatory → 1835 River Settlement → Play Here at 17:58:50.761. Terrain at 17:58:59.652, 6.0 MB, elapsed 0:07. By 17:59:07.751 back to Scene, 1.8 MB, elapsed 0:03. Retry footer and banner dev@233b578c2 (11:45 AM CT). Banner “Page stopped. Last record 9.6 s into the visit.” Scene 0/765 (8.7 s before), scene 412/765 (5.7 s), terrain (3.6 s), buildings (615 ms). Last read 1 draw, 12 triangles, 2 textures, 14 geometries, 9 programs, 300×150 at 1x. Home showed Chicago, summer 1835 by 18:00:00.955, within 71 s of Play Here. Banner persisted.

All three interruptions recovered automatically. Returning to the picker did not reliably avoid a page stop. #3523 was present on both builds. The only source change between them folded the changelog. Locally verified release of the tracked CPU buffers and workers at pagehide in Chromium and WebKit. An aborted jump and five consecutive transfers succeeded in desktop WebKit. The six-year dry run passed at 233b578c2. These do not establish the device cause. Next compare an OS termination or WebKit diagnostic at the recorded UTC times before attributing the stops to any particular layer.

### Device evidence for the three December 31 stops after #3523

The owner approved a filtered log export from the paired phone. The iOS kernel reported a fatal **ActiveHard 2048 MB** limit and killed the foreground com.apple.WebKit.WebContent process for **per-process-limit** at all three times. Converted from CT to UTC.

| Route | Limit event UTC | Size in kill record (KB) |
| --- | --- | ---: |
| 1812 → 1835 | 17:55:22.840 | 2,113,524 |
| 1835 → 1933 | 17:57:17.044 | 2,109,491 |
| Observatory → 1835 | 17:59:03.662 | 2,098,371 |

These events align with the sampled resets above. The killed processes differed across the three attempts. This establishes the immediate termination mechanism for these samples only. It does not identify the allocations, prove a leak, establish a particular layer as the cause or explain all earlier reports. Measure WebContent across visits, including the overlap between departure and the next first view. Preserve recovery and the diagnostic banner.

## iPhone validation after #3524 · 2026-12-31 UTC

One iPhone 15 Pro Max session via iPhone Mirroring on the Mac. Closed only the old Dev Chicago 4D session and relaunched the installed app. Ready / Light Detail. Each sampled arrival footer identified dev@c8ad7192f (Dec 31, 2:16 PM CT). No observed reset, page-stop banner, or manual retry on any of these loads. No additional phone input during each arrival.

| Route | Action UTC | First sampled Home UTC | Upper bound |
| --- | --- | --- | ---: |
| Picker → 1812 | Play Here 20:24:31.702 | 20:25:18.756 | 48 s |
| 1812 → 1835 | Depart 20:25:42.203 | 20:26:54.047 | 72 s |
| 1835 → 1933 | Depart 20:27:31.186 | 20:28:35.005 | 64 s |
| 1933 → Recall → picker → 1835 | Play Here 20:29:26.749 | 20:30:30.197 | 64 s |

Both direct jumps used Other years and the displayed Depart confirmation. The first 1835 visit showed the 1835 rail and July 1 arrival, with an exterior and working Navigator. The 1933 panel showed A Century of Progress, summer 1933, and Free roam showed the exterior. Recall Return was tapped at 20:29:13.558 and the picker was visible by 20:29:19.686. The last Home confirmed Chicago, summer 1835, with the exterior and 1835 Navigator visible by 20:30:43.139.

All three previously interrupted repeat routes passed this session. Times are sampled wall-clock bounds through Mirroring. Network and cache state were uncontrolled. No device memory measurement was taken during this retest. This run does not isolate a particular allocation or establish that all page stops are resolved, including longer in-scene sessions. The subsequent dev@4a3b3ee3f change only folded the changelog. Verified the live navigation files match #3524 on both revisions.
