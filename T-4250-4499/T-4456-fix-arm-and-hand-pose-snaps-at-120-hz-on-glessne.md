---
id: T-4456
title: Fix arm and hand pose snaps at 120 Hz on Glessner and the 1812 private
state: claimed
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: null
pr: null
claimed_by: run 12/20/2026, 7:08:28 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T13:08:29.091Z
decision: null
decision_answer: null
group: T-4291,T-4293,T-4305,T-4312,T-4455,T-4456
---

Fix arm and hand pose snaps at 120 Hz on Glessner and the 1812 private.

Found by T-4329 (People H44, PR #3088). `tools/qa_people_motion_cpu.mjs` walks four figures on the CPU at 30 and 120 Hz and finds 5 pose errors on dev, all at 120 Hz:

- John Glessner: right forearm and hand steps of 7.0–12.4° in a single frame, 5–12× the steps beside them, mid-walk and at the stop.
- The 1812 infantry private: a 9.9° right-hand step on the third frame of his start.

They are held in `tools/people_motion_baseline.json`, so the gate stops them growing but doesn't fix them. The arms are driven from `humans.js` and `human-actions.js`.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- [ ] `node tools/qa_people_motion_cpu.mjs --check` finds 0 pose errors on these walks at 30 and 120 Hz, and `tools/people_motion_baseline.json` is lowered to match.
- [ ] The cause of each snap is named. Other figures' walks and `test_human_stalls.mjs`'s per-frame digest change only where the fix explains it.
