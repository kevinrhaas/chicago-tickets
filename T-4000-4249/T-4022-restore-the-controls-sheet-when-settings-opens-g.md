---
id: T-4022
title: Restore the controls sheet when Settings opens Guide on a cold visit
state: review
epic: RENDERING
requested_by: loop
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-05
closed: null
pr: 2683
claimed_by: 1871 business Guide acceptance 12/5/2026, 3:14:40 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T21:14:41.726Z
decision: null
decision_answer: null
---

Restore the controls sheet when Settings opens Guide on a cold visit.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The exact desktop content acceptance on PR #2683 fails at Settings Show the controls (T-2661).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Reproduction and acceptance

On exact draft b169d2272302b85625fa5307669b0322980cde35, desktop stages 11–12 passed 36 assertions and failed the Settings → Look → Show the controls assertion. Guide was open, the active backend was pointerlock and the historical drawer panel was visible, but no controls sheet had appeared. The mobile job passed. [Desktop job](https://github.com/kevinrhaas/chicago/actions/runs/47563401348/job/145816662253) · [Mobile job](https://github.com/kevinrhaas/chicago/actions/runs/47563401348/job/145816662164).

The initial controls sheet currently waits for the full Guide module graph and construction of the teacher and reference sections. On an earlier exact hosted 375a5f6 desktop, independent observation measured 262,690 ms from the Settings button click to the first controls node. Preserve the current source of control rows, live backend changes, manually selected scheme, keyboard focus, accessibility and later reference sections. Confirm desktop and touch through the normal Settings entry, controller behavior and return to Inspect before settlement. Keep the original hosted acceptance unchanged.

Independent matched reproduction on 2026-12-05 used the 1835 Settings → Look → Show the controls entry. With exact b169 hosted artifact 15951717493, Guide opened after 194.0 ms; the controls still had zero rows after 60 s. Clean matched dev parent c6f6ef8cf7 likewise opened after 176.6 ms and showed zero rows after 60 s. Both had pointerlock active and no page errors.

The T-4022 scratch fix mounts device controls synchronously, starts the glossary and FAQ immediately, and appends the secondary Guide sections in place. On a three-module overlay on that same hosted artifact, desktop showed 17 keyboard rows in 204.8 ms and a phone tap showed ten touch rows in 168.1 ms. Both displayed seven glossary terms and both answers while the secondary module request was intentionally held, switched to 16 rows under a simulated controller, and kept the focused controller radio when the secondary sections arrived. A world Space key opened the Sauganash Hotel Inspect panel on both. Five focused fixture suites passed (Guide controls, glossary, About, teacher handout and Tour). Browser evidence used Chromium software rendering, emulated touch and a simulated gamepad. These results cover the scratch change; corrected-commit hosted acceptance remains outstanding.

Hosted acceptance on the corrected draft head 9cf5ed8be6c8d969ad72b4dafcbbf889bfa079fb passed on both viewports in run 47584941627. The desktop 1280×800 and mobile 390×780 job logs each explicitly pass Settings → Show the controls (T-2661) and the seven-term glossary and two-answer FAQ check (T-2662/T-3043). Both jobs finished stages 11–12 with 37 passed and zero failed. [Desktop log](https://github.com/kevinrhaas/chicago/actions/runs/47584941627/job/145881689306) · [Mobile log](https://github.com/kevinrhaas/chicago/actions/runs/47584941627/job/145881689097). PR #2683 remains a draft against dev. This verifies hosted Guide acceptance on this head; settlement follows the PR workflow.

## Completion note (2026-12-06, PR #2683)

Merged to dev at 865dbcc9b on Kevin's call (2026-12-06). 756 searchable 1871 firms: 732 named firms placed on 74 block faces, 24 address-only listings that open a cited card instead of a map jump, and 28 sourced roles linking 27 people to 14 firms. The Navigator's Map has a Business listings filter (firm, trade or old address) with pins, Directory record and Go to storefront. Lapped onto dev by re-deriving the 1871 lots, occupancy, housing, residents, scene sidecar and source use; CI gate 8/8, content build and moving frames green on 47aa65f26. 1871 phone memory and Light triangles stay over, as they are on dev and main without this PR; that work stays with T-4009/T-4010. Before (dev) on the left, after on the right.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/c88fbb8320b58ca9c4e41905e1aea49970aa9e62/evidence/t3989-1871-business-2026-12-06/biz-desktop-before-after.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/c88fbb8320b58ca9c4e41905e1aea49970aa9e62/evidence/t3989-1871-business-2026-12-06/biz-phone-before-after.jpg?raw=true" width="640">
