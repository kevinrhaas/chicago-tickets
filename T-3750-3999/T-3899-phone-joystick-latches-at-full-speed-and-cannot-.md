---
id: T-3899
title: Phone joystick latches at full speed and cannot be stopped (Kevin, iPhone Chrome)
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2541
claimed_by: run 11/29/2026, 9:25:16 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T09:03:39Z
claimed_run: null
claimed_at: 2026-11-30T03:25:17.912Z
decision: null
decision_answer: null
---

Phone joystick latches at full speed and cannot be stopped (Kevin, iPhone Chrome).

Kevin, 2026-11-30 on the dev preview (1871, Adams St between Wabash and Michigan): walking with
the on-screen stick, the move locked at full speed. He could still turn but not stop or slow
down; his screenshot shows the stick knob held near the top with no thumb on it.

Cause in `renderers/web/js/controls/touch.js`: the stick is released by one `pointerup` or
`pointercancel` arriving at the canvas. When the phone's browser swallows that end event
(a system or browser gesture, the page losing focus, a lift the canvas never hears), the
move pointer stays held, and the left half then ignores every new thumb ("one thumb per
role"), so nothing can clear it short of a reload.

**Acceptance:**
- A lifted thumb always stops the walk, even when the canvas never gets its pointerup:
  any one of lostpointercapture, a pointerup/pointercancel anywhere on the page, a touch end
  that leaves no finger on the screen, or the page losing focus or going hidden releases it.
- A new thumb on the left half while the stick is (wrongly) held takes the stick over, so a
  latch can always be cleared by touching the stick again; same for the look half.
- Turning the backend off zeroes the walk it wrote.
- Covered by a node test driving the real touch backend, and a phone-width (390x780) check
  with before/after pictures in the PR.

## Done (PR #2541, merged to dev 2026-11-30)

A held stick now ends on any lift signal, and a new thumb takes a held half, so a lost
pointer end can no longer latch the walk. Before/after at 390x780 (real Chromium, real touches):

**Pointer end lost, thumb lifted.** Before: still running at 1.00. After: stopped.

![T-3899 scene A before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6f2a0ca8c22487e3859179711ab398218c54a251/evidence/phone-joystick-latch-T-3899/phone-scene-A-before-after.jpg?raw=true)

**Whole lift lost, stick touched again.** Before: the new thumb is ignored and it keeps running. After: stopped.

![T-3899 scene B before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6f2a0ca8c22487e3859179711ab398218c54a251/evidence/phone-joystick-latch-T-3899/phone-scene-B-before-after.jpg?raw=true)
