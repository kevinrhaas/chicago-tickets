---
id: T-3965
title: Record every signed-in visitor in the People console
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-02
closed: 2026-12-02
pr: 2629
claimed_by: Codex 12/2/2026, 11:25:47 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-02T19:08:43Z
claimed_run: null
claimed_at: 2026-12-02T17:25:59.916Z
decision: null
decision_answer: null
---

Record every signed-in visitor in the People console.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- Live People keeps Firestore visitor records on initial load and refresh even when Cloud play sessions finish last. The Live / Dev / Both switch uses the complete data returned by Firestore.
- Ordinary visitors appear after signing in from the launch page or entering a year, including email-only sign-in. Cloud play grants are independent of visitor records.
- A launch-only sign-in shows a person and their last seen time. Year-entry counts and year history reflect actual entries.
- Test a slow starter response, a signed-in account with no cloud rights and site filtering.
