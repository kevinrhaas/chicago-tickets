---
id: T-4814
title: 1933 Rocket Car Over the Lagoon on iPhone — Goal 2 card obscures World a Million Years Ago inspector text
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
claimed_by: steward 12/30/2026, 8:36:11 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T08:10:34Z
claimed_run: null
claimed_at: 2026-12-31T02:36:12.582Z
decision: null
decision_answer: null
group: T-4814,T-4809,T-4816,T-4826
---

## Environment

User observation on iPhone in Chicago 4D, build `dev@ce410a191`, in **1933**.

## Steps observed

1. Start **Rocket Car Over the Lagoon** and complete **Goal 1**.
2. While **Goal 2** is active, open **Interact → Nearby → World a Million Years Ago**.
3. Read the entry in the inspector, then end the trek and compare the same entry.

## Observed behavior

The inspector opened, but the trek goal card appeared across the middle of the inspector and obscured the entry text. Ending the trek removed the card and revealed the text.

During this inspector observation, the tester did not try to collapse or move the goal card. Whether either action was available or would have exposed the text is unknown. The cause of the overlap is unknown.

## Expected behavior and verification

Repeat the sequence on iPhone. Verify that the full **World a Million Years Ago** entry can be read while Goal 2 remains active, without ending the trek. Close the inspector and confirm the trek can continue from Goal 2.

## Follow-up — Goal 2 card over Navigator → Go To and an unexpected scene change

On the same iPhone build via iPhone Mirroring, the tester completed Goal 1 after backing away from the facade, strafing right and walking through an opening toward the giant thermometer. See [T-4810](T-4810-1812-a-note-for-the-wharf-on-iphone-3d-view-goes.md) for the separate 3D visibility observation.

1. With **Goal 2** active, the tester opened **Navigator → Go To**. The trek card covered most of the Go To panel.
2. Tapping the Goal 2 chevron exposed the checklist. The tester accidentally opened **End**, chose **Keep going**, then tapped near the Goal 2 header intending to collapse the checklist.
3. Within roughly a second, the rail closed and the scene changed from the thermometer to a domed building. Goal 2 stayed active and the displayed distance and directions changed.

The tester did not deliberately select a destination. The exact tap target is unknown. The mirrored sequence does not establish whether a delayed Go To action, an underlying control or something else accounted for the change.

### What to verify

In `dev@ce410a191`, the [checklist and Keep going handlers](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/trek-view.js#L117-L134) toggle the list and dismiss the confirmation respectively. Neither selects a destination. The [banner and button styles](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/css/trek.css#L6-L36) allow taps outside interactive controls to reach content below. These rules do not identify the actual tap target.

Repeat with Go To open on iPhone. Check the target and timing of taps on the chevron and adjacent header area. Verify that the panel is readable, opening and closing the checklist leaves the visitor in place, and a covered destination cannot be activated inadvertently.

## Goal 3 — checklist obscured the boarding option in Nearby

Near the mainland tower in **1933 Rocket Car Over the Lagoon**, the expanded goal checklist obscured **“Wait and board – Lower deck”** in **Nearby**. Collapsing the checklist exposed the option. Selecting it boarded the rocket car and completed the trek. See [T-4810](T-4810-1812-a-note-for-the-wharf-on-iphone-3d-view-goes.md) for the approach and completion details.

On iPhone, check that the boarding option is visible and usable in Nearby while the Goal 3 checklist is expanded.

## 1933 Three Towers — goal card over Interact and the ride strip

The tester observed the following sequence through iPhone Mirroring.

1. The tester completed **Goal 1** on foot.
2. During **Goal 2**, the expanded goal card covered **Interact**. Collapsing the card exposed **Wait and board the bus**. Goal 2 completed after the tester selected **Interact → Wait and board the bus**.
3. During **Goal 3**, the collapsed card still covered most of the ride strip. The tester could reach both **Take the wheel** and **Hand back the wheel** along the thin exposed edge. The tester briefly took the wheel and handed it back after the exterior view returned.

See [T-4810](T-4810-1812-a-note-for-the-wharf-on-iphone-3d-view-goes.md) for the brief change in visibility near Pabst Blue Ribbon Casino at about **00:08:12–00:08:14 UTC**. This observation ends with the handoff.

## Reopened 2026-12-30 after PR #3500

iPhone Mirroring · dev@a75ae5fd8 · Ready / Light Detail. Single session. Input delivery, network and cache conditions unverified.

Rocket Car Over the Lagoon Goal 1 → Nearby → 23rd Street entrance. The large card correctly cleared the inspector, but the yellow direction arrow overlapped the Go To / Roam labels. After Go To → Bendix Lama Temple, it obscured the beginning of John J. Glessner House in expanded Logbook. It disappeared on ending the trek. Hide the arrow while the panels are open, restore guidance on return, and check both compact and expanded panels. Goal 2 was not reached.

## Local candidate for PR #3506 · 30 December 2026

The separate edge arrow follows the trek card’s visibility while a phone sheet or Nearby is up. Verified the arrow and Goal 2 hide and return with the sheet in Chromium. Retest Rocket Car with Go To, Logbook and the Goal 2 inspector on the phone.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.

## Reopened 2026-12-30 after PR #3506

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. System Check Ready / Light Detail on relaunch. Selected 1933 Play Here. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

1933, Home → Treks → Rocket Car Over the Lagoon at 20:42:15 UTC, Goal 1 (giant thermometer). The 23rd Street entrance inspector, Go To and expanded Logbook were clear, including the rail and the John J. Glessner House row. Go To → Infant Incubators (315 ft E) at 20:44:19. Facing SSE 150°, 126 ft to goal, Head west. At 20:44:24 and :32 the right-edge yellow arrow covered the right end of the Interact label and dropdown. Tapping the exposed portion at :39 worked. The card and arrow were absent while Nearby and Inspect were open. After closing Navigator and Nearby at 20:45:26 the arrow again overlapped the bottom right of Interact. Keep guidance clear of docked Interact as well as open sheets. Ended trek 0/3 at 3:56. Goal 2 untested this run. No lost tap established.

## Local candidate checks · December 30, 2026 · awaiting full gate

Reproduced overlap at the right edge with both Interact and the stacked controls in a local browser. The candidate places the marker clear of the measured control stack. At 430 × 874 in the 1933 scene at 137°, the right marker cleared Interact by 7 px. The left marker stayed on the opposite edge. Compact card checks passed at 320, 390 and 430 px and the desktop width. Repeat on the iPhone for Rocket Car, especially Goal 2, before release.

## Reopened 2026-12-30 after PR #3511

iPhone Mirroring · dev@8a2006c7f · local Light Detail after restarting the phone. Single session. Input delivery, network and cache conditions unverified.

Rocket Car Over the Lagoon Goal 1, 126 ft at SSE 150° by 02:28:31. Flag clear of Interact, direction “Head west” on the card. Nearby hid the card and closing it restored the card. Inspector and Logbook were clear. Facing W 274°, keyboard and joystick attempts left the readout at 126 ft. Input delivery uncertain. Go To opened Havoline Thermometer, with the view pointing up at the sign and Goal 1 still 135 ft away. Ended deliberately at 0/3. Goal 2 and route completion untested here.

## Believe It or Not · Goal 1 · 02:33:54–02:34:51 UTC

From the Havoline Thermometer, Jaunts → Believe It or Not. The card said “Head south-west, then left in 467 ft” at 2150 ft to go. At SW 224° the arrow pointed forward. At SE 136° it pointed right and the flag cleared Interact. These bearings showed one turn cue (T-4825). Looking up at NNE 016° the yellow flag covered part of the upper-right compass at 02:34:05, then again after turning back and looking up at 02:34:38–42. No tap obstruction established. Ended at 0/6 and returned to 1933. T-4814 needs another adjustment.

Expected the marker to stay clear of the compass and adjacent controls, including at a steep pitch. Recheck the original Goal 2 inspector too.

## Device check 2026-12-31 after PR #3518

iPhone 15 Pro Max via Mirroring · dev@f7fd99470 · Dec 31, 2026 2:17 AM CT · Ready / Light Detail. One session. Timings are sample bounds. Input delivery, network and cache conditions uncontrolled.

1933 → Go To → Havoline Thermometer → Jaunts → Believe It or Not goal 1. At NNE 016° looking up, the goal flag cleared the compass and location label twice. At 047° and 111° the flag cleared Interact. At SE 136° Interact was clear but the flag was not visible in the sampled region. Ended the test trek at 0/6. No new Rocket Car Goal 2 sample.
