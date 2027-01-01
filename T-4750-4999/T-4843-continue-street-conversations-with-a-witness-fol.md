---
id: T-4843
title: Continue street conversations with a witness, follow-up questions and expressive voices
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-31
closed: 2026-12-31
pr: 3531
claimed_by: run 12/31/2026, 6:13:01 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T01:22:29Z
claimed_run: Mac street conversations
claimed_at: 2027-01-01T00:13:02.081Z
decision: null
decision_answer: null
---

Continue street conversations with a witness, follow-up questions and expressive voices.

## Acceptance

- Follow a clue from its owner to an eligible person nearby and back. Accepting, showing and reporting each require the visitor’s choice and grant credit once.
- Reopen an unfinished errand in the Pack, or continue a conversation with the same speaker and story. Repeat a line without repeating its effects.
- Keep choices, gaze, hand position and the current speaker legible at both desktop and phone widths, with a stable voice for each character across visits.
- Keep all seven scenes playable without a voice service. Use the available recordings for common answers and preserve captions and device speech for longer questions.

## Verification

At the Sauganash in 1835 ask Fullerton for his story and help. Take the folded paper, ask for a reminder, then choose Sheldon nearby. Show him the paper, ask him to repeat the reading and return to Fullerton. Report the answer. Try asking for directions or proposing work.

Run the encounter dialogue, journal, Pack, human performance and voice tests and the browser walk with --visits, --static and --scenes. The seven-scene cast audit covers 14,142 placements. Physical phones and historical review remain separate checks. See docs/PEOPLE-ENCOUNTERS.md for the play route, reconstruction limits and extension points.

Verified on 33e07e9b. The recorded 1835 witness, return and job flow passed at 1280 and 390 CSS pixels. All 17,027 tested role and follow-up combinations selected matching recordings from the dev catalog, including 74 previously unmapped responses. All 19 Mac partition failures also reproduced on the unchanged a81ce541e base. See [PR 3531](https://github.com/kevinrhaas/chicago/pull/3531) for the full Linux checks.
