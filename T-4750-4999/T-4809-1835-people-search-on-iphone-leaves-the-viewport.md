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
