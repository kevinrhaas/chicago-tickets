---
id: T-4861
title: Run free-form street replies and spoken answers entirely in the visitor’s browser
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-31
closed: 2026-12-31
pr: 3536
claimed_by: Mac local conversation 12/31/2026, 7:34:27 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T03:03:48Z
claimed_run: null
claimed_at: 2027-01-01T01:34:29.731Z
decision: null
decision_answer: null
---

Run free-form street replies and spoken answers entirely in the visitor’s browser.

## Acceptance

- Keep all written stories, exact recordings, controls, errands and orders available. Add voluntary, open-ended dialogue in every scene with an eligible speaker.
- Run language generation and speech in the browser using only local inference and installed English speech. Do not ask the player for a key or require an inference service.
- Obtain an explicit choice before downloading weights. Show the size and let the player cancel or remove the cached model. An unavailable model, connection or voice must leave the written game usable.
- Use a short, per-visit history and dated character context. Label generated lines as AI dialogue. Stream complete, screened sentences to speech. Stop on exit, replacement or mute.
- Keep the model separate from authoritative game actions and saves. Confirm on the Mac in a real 3D conversation and run the complete repository checks before merging to dev.
