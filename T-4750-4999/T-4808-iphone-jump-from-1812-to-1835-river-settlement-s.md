---
id: T-4808
title: iPhone jump from 1812 to 1835 River Settlement stops the page and restarts arrival after Depart
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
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
