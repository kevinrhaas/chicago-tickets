---
id: T-4879
title: Keep a spoken conversation going across replies and follow up on errands in Talk
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3547
claimed_by: Mac conversations 1/1/2027, 7:14:42 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T17:35:20Z
claimed_run: null
claimed_at: 2027-01-01T13:14:43.595Z
decision: null
decision_answer: null
---

Keep a spoken conversation going across replies and follow up on errands in Talk.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Acceptance

- Offer a short hands-free exchange as an explicit choice in Talk. Default Speak stays single-turn. Use local English speech recognition, wait for each voice to finish and release each audio stream after the question.
- Keep Stop listening in reach. Stop on spoken cancellation, blur, hidden pages, stale replies, missing voice, changed interactions, silence or the fifth question.
- A listener acknowledges a pause while keeping eye contact and respecting posture, activity and reduced motion. Keep the exchange readable on phone and desktop.
- Use the current scene and recent conversation to interpret short follow-ups. Preserve witness identity when repeating what was learned. Handle names and duplicate objects without accidental handoffs. Generated dialogue cannot change the journal, job or route.
- Exercise the real cast, recorded narration, local recognition and generation with synthetic speech. Check the published browser and Linux gates before merging to dev.
