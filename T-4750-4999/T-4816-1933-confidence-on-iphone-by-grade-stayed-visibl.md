---
id: T-4816
title: 1933 Confidence on iPhone — By grade stayed visible after X-ray and Normal taps at Hall of Science
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-31
pr: 3518
claimed_by: steward 12/30/2026, 8:38:33 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T08:10:34Z
claimed_run: null
claimed_at: 2026-12-31T02:38:34.505Z
decision: null
decision_answer: null
group: T-4814,T-4809,T-4816,T-4826
---

## Environment

User observation on iPhone via iPhone Mirroring, Chicago 4D build `dev@ce410a191`, in **1933** at **Hall of Science**. Times are approximate and in UTC.

## Observed sequence

- Selecting **Confidence → By grade** visibly tinted the scene blue.
- **23:18:30** — The tester tapped **X-ray**. By grade remained selected. The blue scene and a small spinner looked unchanged.
- **23:18:42** — The tester tapped **Normal** to restore the original mode. By **23:18:48** there was still no visible response. The scene, selection and spinner had looked unchanged for at least **18 seconds** from the X-ray tap, including the later Normal tap.
- **23:18:59** — The iOS App Switcher opened through iPhone Mirroring.
- Through about **23:19:02**, By grade and the blue scene remained visible without an observed response to the mode changes. This was about **20 seconds after Normal**.

## Recovery and limits

The tester deliberately force-closed Dev Chicago 4D and reopened it. The year picker rendered around **23:19:31**. The tester selected **1933** and tapped **Play Here** around **23:19:34**. See [T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md) for the banner during that launch.

- By **23:20:26**, the 1933 home scene rendered. The banner persisted until dismissed.
- **23:20:29** — The tester tapped **Free roam**. By about **23:20:51**, roughly **22 seconds later**, Free roam was open with the **Sky Ride** scene visible.
- On reopening **Confidence**, the tester saw **X-ray** selected. Around **23:20:56**, the tester tapped **Normal**. By **23:20:57**, Normal was selected and the solid scene was visible again.

All timings were observed through iPhone Mirroring. The later X-ray selection does not establish when it took effect. The App Switcher observation concerns iOS navigation. These observations do not isolate the app, device or mirroring as the source of the delay or establish a hard hang.

## Expected behavior and verification

On iPhone at the Hall of Science in 1933, switch from **By grade** to **X-ray**, then **Normal**. Check the selected control, scene tint and spinner after each tap. Verify that the selected mode and scene update together and that Normal restores the original view. Compare the phone display directly with the mirrored view and record the time to each visible change.

## Separate observation near Science Bridge — blue tint during Goal 3

On `dev@ce410a191` via iPhone Mirroring during **1933 Rocket Car Over the Lagoon**, the tester made two wide drags to look around near **Science Bridge**. The mirrored scene then appeared blue-tinted while the trek timer continued advancing. A later tap on the scene preceded the return of normal colors. The tester also saw the **Research** rail open after a tap.

At the Hall of Science, the tester saw **By grade** selected. Near the bridge, the active Confidence mode was not verified. The tap targets, timing and input delivery are uncertain through mirroring. The sequence does not establish that a tap caused either change or that the two locations share a cause.

## 1933 Three Towers — blue tint after leaving the auto-liner

During **Goal 3**, after the **Off the bus** notice and the views described in [T-4810](T-4810-1812-a-note-for-the-wharf-on-iphone-3d-view-goes.md), the tester made a look drag around **00:11:07 UTC**. The mirrored view changed and appeared blue-tinted while the trek timer continued advancing. A scene tap around **00:11:14 UTC** coincided with normal colour returning. The tester observed no restart during this interval.

As in the Science Bridge observation, the active Confidence mode was unverified. Exact timing, hit targets, input delivery and rendering remain uncertain through iPhone Mirroring. The sequence does not establish what caused the tint or its disappearance. See [T-4819](T-4819-1933-settings-on-iphone-proofread-rewrite-menu-s.md) for a later, separate tap that opened an inspector.

## Separate 1933 observation near the States Building — X-ray from Normal

During an existing visit via iPhone Mirroring, **By grade** tinted the scene near the **States Building** and **Normal** restored the original colours. Around **00:17:57.8 UTC**, the tester tapped **X-ray** with **Normal** selected. **Normal** remained visibly selected and a small spinner appeared.

With no further phone input, the mirrored view went black by **00:18:00 UTC**. **“Opening the city”** appeared, followed by a fresh **1933** arrival. The tester did not intentionally reload or change years. Whether the app received the tap, whether X-ray took effect and what caused the restart remain unknown.

See [T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md) for the **851.9 s** banner and partial diagnostic details.

**Retry outcome.** The 1933 home scene appeared around **00:19:02 UTC**, about **62 seconds** after the black screen at 00:18:00. By **00:19:09 UTC**, Free roam had opened at **Sky Ride west**.

**Build evidence.** After the retry, the tester copied this text from **About** on the reloaded page.

> DEV PREVIEW · dev@c7f27bfcc · Dec 29, 2026, 5:56 P

The timestamp may be truncated. This identifies the post-retry build only. The original report listed `dev@ce410a191` for the earlier visit. The stopped page’s build remains independently unverified because the full diagnostic for this 851.9-second visit was unavailable.

## Reopened 2026-12-30 after PR #3502

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. System Check Ready / Light Detail on relaunch. Selected 1933 Play Here. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

1933 free roam near Infant Incubators, compact Navigator → Confidence. By grade selected at 20:47:14 UTC with visible dithering. Normal restored at :19. X-ray selected at :24 and still indicated at :30. Tried Normal at 20:47:34.55 then Go To at 20:47:35.57. X-ray remained green with a small spinner through 20:48:02.82. Without further phone input Go To was open and the CONF indicator gone by 20:48:19.44. Reopened Confidence at 20:48:23.92 and confirmed Normal by :25. No page stop, display interruption banner or relaunch observed. Single sample of delayed visible recovery. Check responsiveness during mode changes. Cannot distinguish app, device, input or Mirroring effects.

## 1933 near Havoline Thermometer · 2026-12-31 UTC

iPhone Mirroring, dev@8a2006c7f, local Light Detail after a device restart. Free roam after ending Believe It or Not at 0/6. Compact Confidence → By grade at 02:36:59.588 (selected and dither visible by 02:37:00.767) → Normal 02:37:03.790 (selected and natural color by :04.727) → X-ray :07.397 (selected by :08.666 and still selected :12.919). Tried Normal at :15.622 and Go To at :16.691. X-ray stayed selected with a spinner through :51.409. Without further input, Go To was open and CONF absent by :57.653, ~42 seconds after the Normal attempt. Reopened Confidence 02:38:02.870 and confirmed Normal by :04.155. No observed page stop or interruption. Selection does not establish the full X-ray effect. Input timing and delivery, device, app and Mirroring contributions remain unknown.

## Device check 2026-12-31 after PR #3518

iPhone 15 Pro Max via Mirroring · dev@f7fd99470 · Dec 31, 2026 2:17 AM CT · Ready / Light Detail. One session. Timings are sample bounds. Input delivery, network and cache conditions uncontrolled.

After the recovered 1933 arrival in T-4808, at Sky Ride, selected By grade, Normal, X-ray at 08:45:05.720 UTC, then Normal at 08:45:16.457. Visible tint and translucency corresponded to their selected modes. Normal was selected by 08:45:17.474. Go To tapped 08:45:17.478 and visible by 08:45:21.409. No prolonged spinner or restart seen in this sequence.
