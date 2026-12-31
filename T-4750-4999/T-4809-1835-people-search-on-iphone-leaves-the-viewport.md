---
id: T-4809
title: 1835 People search on iPhone leaves the viewport enlarged and rightmost rail controls clipped after keyboard dismissal
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
group: null
---

## Environment

One observed session via iPhone Mirroring in Dev Chicago 4D, build `dev@ce410a191` (Dec 29, 2026, 4:16 PM CT), during the 1835 River Settlement visit. The cause is unknown.

## Steps to reproduce

1. During the 1835 visit, open **People**.
2. Tap the search field and type `Beaubien`.
3. Dismiss the keyboard with the checkmark. Check the right edge of the content and the navigation rail.
4. Open **Alexander Beaubien**, then switch to **Shops** and open a shop detail.

## Observed behavior

The viewport enlarged when the search field gained focus. After the keyboard closed, the viewport stayed enlarged, cutting off the right side of the content and the rightmost rail controls. The enlarged view persisted when opening Alexander Beaubien and switching to Shops.

Search returned 29 matches. Both the person and shop details opened successfully.

## Recovery observed

After the issue persisted in Shops, the tester force-closed and reopened Dev Chicago 4D. The year picker returned fitted to the screen. No pinch-to-reset was tested.

## Expected behavior

After leaving the search field, the content and navigation should fit the screen. The full right edge and all rail controls should remain visible and accessible when opening a person and switching to Shops.

## Acceptance

Repeat the steps on iPhone. Verify that after dismissing the keyboard with the checkmark, the content fits and the rightmost rail controls are visible and usable in People, Alexander Beaubien’s details and Shops without a manual zoom adjustment or reset. Confirm that search and both detail views still work.

## Second occurrence — 1812, asking Prestly Andrews a question

Observed in Dev Chicago 4D on build `dev@ce410a191` through iPhone Mirroring.

1. In 1812, select **Prestly Andrews** and choose **Ask a question**.
2. Scroll to **Ask your own question**, focus the text field and enter “What was your work?”
3. Tap **Ask**.

The viewport enlarged when the field gained focus. Tapping **Ask** dismissed focus, but the viewport stayed enlarged and the right side of the content remained clipped.

The answer appeared under **What the record says** with information about Andrews’s work and its sources. An iOS Autofill suggestion also lingered over the content in the mirrored view. The cause of the clipping and any relationship to the Autofill suggestion are unknown.

## Third occurrence — in-app bug-report form after a 1904 Prairie Avenue trek

On iPhone using build `dev@ce410a191`, the tester accidentally opened the in-app bug-report form after a **1904 Prairie Avenue** trek. The viewport enlarged when the text field gained focus. After the tester dismissed the keyboard, the screen remained zoomed in and the right side was clipped.

The tester did not submit a report through the form. After the tester force-closed and reopened the app, the year picker fit the screen again. The cause of the persistent zoom and clipping is unknown.

## Reopened 2026-12-30 after PR #3500

iPhone Mirroring · dev@a75ae5fd8 · Ready / Light Detail. Single session. Input delivery, network and cache conditions unverified.

People → Prestly Andrews in 1812 → Ask a question → Ask your own question → What was your work? → Ask. Answer and sources visible, viewport stayed fitted on both this and the 1835 Beaubien test. An iOS AutoFill suggestion remained over sample questions and then over the scene after closing Navigator, until manually dismissed. Reduce unintended autofill requests and ensure the field releases focus. Verify on iPhone. OS and mirroring attribution unknown.

## Local candidate for PR #3506 · 30 December 2026

Ask now ends a nonempty edit before revealing the answer and the form opts out of autocomplete. Verified focus release, retained question and fitted controls in a local 390 px browser. Check the native suggestion after sending Prestly Andrews a question and closing Navigator on the iPhone. Its origin and behavior via Mirroring remain unverified.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.

## Reopened 2026-12-30 after PR #3506

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. Picker recommended cloud play. Selected Play Here on Light Detail. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

1812 → Free roam → Navigator → People → search Prestly → checkmark → People (1) → Prestly Andrews → expanded record → Ask your own question → type “What was your work?” → Ask at 20:05:51 UTC. What the record says returned the work and two sources. Field focus styling and keyboard accessory cleared, viewport stayed fitted and Settings remained accessible. A native AutoFill suggestion remained over sample questions, then over the scene after closing Navigator at 20:05:58. Manually dismissed it at 20:06:04. Suggestion contents omitted. Retest the remaining overlay separately from viewport fit. No attribution to app, OS or Mirroring established.

1835 after the automatic retry in T-4808 → People → Beaubien → keyboard checkmark → Alexander Beaubien → Shops. 29 matches, fitted viewport and rightmost Settings visible throughout the observed results and panels.

## Reopened 2026-12-31 after PR #3518

iPhone 15 Pro Max via Mirroring · dev@f7fd99470 · Dec 31, 2026 2:17 AM CT · Ready / Light Detail. One session. Timings are sample bounds. Input delivery, network and cache conditions uncontrolled.

The viewport remained fitted and Settings was visible on the right. Reopened for the outstanding suggestion overlay only. Free roam → Navigator → People → search Prestly → checkmark → People (1) → Prestly Andrews → Ask your own question. Entered “What was your work?” and tapped Ask at 08:39:50.615 UTC. The field lost its visible focus outline. What the record says showed the work with sources. An iOS-style suggestion still covered part of a sample question at 08:39:54.782, over four seconds later. Home then opened. No pinch used. Native suggestion content omitted. Verify on device that the question choices remain accessible after Ask. Origin and effect of Mirroring unestablished.
