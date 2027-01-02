---
id: T-4726
title: People H12 follow-up: check all nine gaze targets at 1 m and 3 m, tear line, shaded pupils, moving catchlights
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2027-01-02
pr: 3592
claimed_by: thread Finish street realism for people and horses 1/2/2027, 5:11:12 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T14:20:29Z
claimed_run: null
claimed_at: 2027-01-02T11:11:13.680Z
decision: null
decision_answer: null
group: T-4726,T-4735,T-4736,T-4737,T-4740,T-4742,T-4956,T-4957
---

People H12 follow-up: check all nine gaze targets at 1 m and 3 m, tear line, shaded pupils, moving catchlights.

Split out of T-4298 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

The review kit shoots only 3-4 of 9 gaze targets (rounds 9-10); the Mac check of 12/27 notes five of nine still have no picture, and its blink frame is mid-blink.
Never checked on pictures: tear line, pupils in normal shade, catchlights that track a moving light, spectacles, lashes and hat occlusion (geometry cleared in #3170, Node only).
Also confirm the faint red tint at one outer corner (round 10, eyes/3m-open) is gone; later reviews do not mention it.

**Acceptance:** nine gaze targets at 1 m and 3 m drawn with no iris clipping or light leaks, a fully shut lid frame, pupils visible in shade and catchlights following a moved light.

## Completion note, 2027-01-02

Done in https://github.com/kevinrhaas/chicago/pull/3592.

Checked all nine gaze directions at 1 m and 3 m, a shut blink, shade and a moving light, on a woman, a man in a hat and a man in spectacles, with the new `tools/eye_gaze_sheet.mjs`. No clipped iris, no light leak, the lids shut fully, and the light in the eye follows the lamp. Nothing needed changing, so there is no before and after. Looking down shows little or no light in the eye, which is T-4725.

At 1 m:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4726/aa.png?raw=true" width="840">

At 3 m:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4726/ab.png?raw=true" width="840">

Blink, shade and a moving light:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a48c57f470a07bf1e8b0bc822e0018c9e81045c6/evidence/T-4726/ac.png?raw=true" width="840">

Left: cloud pictures only, not a Mac or a phone.
