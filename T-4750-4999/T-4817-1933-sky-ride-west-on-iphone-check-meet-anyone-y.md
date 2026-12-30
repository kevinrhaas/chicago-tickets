---
id: T-4817
title: 1933 Sky Ride west on iPhone — check Meet anyone you see guidance against fairgoer interactions
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-29
pr: 3497
claimed_by: run 12/29/2026, 8:28:21 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T04:56:50Z
claimed_run: null
claimed_at: 2026-12-30T02:28:22.560Z
decision: null
decision_answer: null
group: T-4807,T-4817
---

## Reported experience

On iPhone via iPhone Mirroring at **Sky Ride west** in **1933 Free roam**, build `dev@ce410a191`, the tester tapped two visible fairgoers. After walking very close, the tester tapped the red-clad person's torso a second time. No greeting or person panel appeared in the next few seconds. **Interact → Nearby** listed Sky Ride and no people.

The tester could not establish whether the taps hit either figure or whether those particular figures were interactive. A brief HUD message was neither confirmed nor ruled out. This is a question about the guidance and access to interactions, with no confirmed tap failure.

## Why the guidance needs checking

The [touch arrival tip](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/strings/arrival.js#L137-L139) says “Meet anyone you see” and directs the visitor to walk up and tap. The [1933 fair uses crowd figures](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/fair-people-1933.js#L295-L313). A [tap on an unnamed extra](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/main.js#L8327-L8349) can produce a HUD message without opening a person panel. [Interact supports greetings for crowd extras](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/stand-ins.js#L3-L13) in supported cases. The absence of an automatic greeting or named card alone cannot establish a defect.

## Verification

At Sky Ride west on iPhone, compare a known interactive person with nearby fair crowd figures. Check which figure the tap selects, any HUD feedback, and whether Nearby offers a route to Greet. Compare the direct phone view with mirroring. Verify that the touch tip accurately describes who can be approached and how to reach the offered action. If some figures are scenery, make that distinction clear in the guidance.
