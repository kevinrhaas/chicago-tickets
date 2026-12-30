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
closed: 2026-12-30
pr: 3505
claimed_by: steward 12/30/2026, 9:35:37 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T18:19:45Z
claimed_run: null
claimed_at: 2026-12-30T15:35:38.387Z
decision: null
decision_answer: null
group: T-4807,T-4817,T-4824,T-4825
---

## Reported experience

On iPhone via iPhone Mirroring at **Sky Ride west** in **1933 Free roam**, build `dev@ce410a191`, the tester tapped two visible fairgoers. After walking very close, the tester tapped the red-clad person's torso a second time. No greeting or person panel appeared in the next few seconds. **Interact → Nearby** listed Sky Ride and no people.

The tester could not establish whether the taps hit either figure or whether those particular figures were interactive. A brief HUD message was neither confirmed nor ruled out. This is a question about the guidance and access to interactions, with no confirmed tap failure.

## Why the guidance needs checking

The [touch arrival tip](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/strings/arrival.js#L137-L139) says “Meet anyone you see” and directs the visitor to walk up and tap. The [1933 fair uses crowd figures](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/fair-people-1933.js#L295-L313). A [tap on an unnamed extra](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/main.js#L8327-L8349) can produce a HUD message without opening a person panel. [Interact supports greetings for crowd extras](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/stand-ins.js#L3-L13) in supported cases. The absence of an automatic greeting or named card alone cannot establish a defect.

## Verification

At Sky Ride west on iPhone, compare a known interactive person with nearby fair crowd figures. Check which figure the tap selects, any HUD feedback, and whether Nearby offers a route to Greet. Compare the direct phone view with mirroring. Verify that the touch tip accurately describes who can be approached and how to reach the offered action. If some figures are scenery, make that distinction clear in the guidance.

## Reopened 2026-12-30 after PR #3497

iPhone Mirroring · dev@a75ae5fd8 · Ready / Light Detail. Single session. Input delivery, network and cache conditions unverified.

1933 Go To → Sky Ride. A tap aimed at a nearby red-clad torso opened a sourced Fair visitor panel at 15:10:27 UTC. Interact → Nearby said nothing was in reach at 264° and again at 287° with the figure centered. At 315° only buildings were listed. The revised arrival tip points to Nearby. Check whether fair visitors can be found there or guide people to the direct action. No assumption of identity, eligibility, input accuracy or a missed tap.

## Local candidate for PR #3505 · 30 December 2026

The meeting tip now describes a direct tap as well as Interact and Nearby. The tests keep the eligibility caveat. Verify the Sky Ride figure with direct phone input. The original tap target and figure eligibility remain uncertain.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.
