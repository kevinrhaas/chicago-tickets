---
id: T-3853
title: Cloud play start-up screen: progress meter and green-screen step statuses from the starter and the machine, over a tunnel animation, instead of a black Connecting screen
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: null
pr: null
claimed_by: run 11/28/2026, 5:22:29 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-11-28T23:22:30.038Z
decision: null
decision_answer: null
---

Cloud play start-up screen: progress meter and green-screen step statuses from the starter and the machine, over a tunnel animation, instead of a black Connecting screen.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

**Acceptance:** (a) Pressing Play from the cloud opens at once a start-up screen over the launch page: a phosphor (green-screen) terminal with a progress meter and one line per real step, over a moving tunnel whose walls change pattern (rings, checkers, spiral, wire grid, plasma). (b) Steps come from the starter (sign-in, request, Google's PROVISIONING/STAGING/RUNNING) and from the machine itself (session.sh stages via its guest attribute: boot, gate, GPU, streamer, HTTPS, browser, encoder). (c) The meter only rises and reaches 100 % only when the machine is ready; a refusal marks its step FAIL and the page says why. (d) The machine is reported ready only once the stream's encoder answers, so the black Selkies "Connecting" screen is brief. (e) 1280x800 and 390x780, no page errors, no sideways scroll; pictures at both widths.

Owner, 2026-11-28: "when requesting a cloud machine, you should show some progress meter and statuses in green screen and some of the cool trippy circle tunnel vairation animation" (with a screenshot of the black "Connecting" screen).
