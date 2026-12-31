---
id: T-4827
title: Back restores the completed Jump overlay over the previous visit in cached Chromium
state: done
epic: RENDERING
requested_by: steward
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3507
claimed_by: steward 12/30/2026, 3:03:41 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T00:07:59Z
claimed_run: null
claimed_at: 2026-12-30T21:03:42.661Z
decision: null
decision_answer: null
group: T-4808,T-4827
---

Back restores the completed Jump overlay over the previous visit in cached Chromium.

**Acceptance:** Returning via Back after a completed year jump must show a usable previous scene without a stale Jump or Abort overlay. Check a cached and an ordinary traversal, retain cancellation during the ring, preserve the requested destination on Depart and leave unrelated pages alone.

## Reproduction in local Chromium, Dec 30

Staged #3506 build 95b2f90c02, 430 × 874 touch Chromium, back-forward cache enabled and navigator.xr unavailable. Open 1812, Home → Other years → 1835, Depart and wait for the scene. Go Back. Twice, the original 1812 time origin returned with a live renderer and a full-screen Jumping to 1835 / Abort overlay still intercepting the screen after 2.5 seconds. In the repeat, clicking Abort left the overlay visible. With WebXR available the browser reported webxrdevice as a cache exclusion and a fresh 1812 page appeared without the overlay. Found during T-4808 investigation. No equivalent iPhone Back observation or cause for the iPhone page stops established.

## Local candidate checks · December 30, 2026 · awaiting full gate

In local Chromium the previous 1812 scene was usable after Back in all five checks. Tested two touch configurations with caching, desktop with caching, a return to the picker then Back, and a touch run with the back-forward cache disabled. No stale overlay or page errors. Desktop restored the original visit. Memory-saving transfers rebuilt the departed visit with a fresh renderer (T-4808). Jump, Recall and crash guard unit checks passed.
