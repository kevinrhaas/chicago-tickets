---
id: T-4814
title: 1933 Rocket Car Over the Lagoon on iPhone — Goal 2 card obscures World a Million Years Ago inspector text
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: null
pr: null
claimed_by: run 12/29/2026, 5:20:43 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-29T23:20:45.332Z
decision: null
decision_answer: null
group: T-4809,T-4810,T-4814
---

## Environment

User observation on iPhone in Chicago 4D, build `dev@ce410a191`, in **1933**.

## Steps observed

1. Start **Rocket Car Over the Lagoon** and complete **Goal 1**.
2. While **Goal 2** is active, open **Interact → Nearby → World a Million Years Ago**.
3. Read the entry in the inspector, then end the trek and compare the same entry.

## Observed behavior

The inspector opened, but the trek goal card appeared across the middle of the inspector and obscured the entry text. Ending the trek removed the card and revealed the text.

The tester did not try to collapse or move the goal card. Whether either action was available or would have exposed the text is unknown. The cause of the overlap is unknown.

## Expected behavior and verification

Repeat the sequence on iPhone. Verify that the full **World a Million Years Ago** entry can be read while Goal 2 remains active, without ending the trek. Close the inspector and confirm the trek can continue from Goal 2.
