---
id: T-4784
title: Name the historic views in the trailer and remove the 1893 and 1933 preview labels
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-29
pr: 3483
claimed_by: run 12/29/2026, 12:28:27 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T20:28:56Z
claimed_run: null
claimed_at: 2026-12-29T18:28:28.555Z
decision: null
decision_answer: null
---

Name the historic views in the trailer and remove the 1893 and 1933 preview labels.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

Name buildings, attractions and views on the site and in the main reel, including “1893 — Buffalo Bill’s Wild West”. Drop the fair preview wording from cards and captions. Keep every cut, the soundtrack and the 2,337 frame times. Check the final image and hosted media, mobile and desktop labels and the fair links. Merge into dev only.

## Verification

Merged into dev in PR #3483, commit a3176fc37a955de8864d956f31f9ad723e5e74e1. All 16 active checks passed, including the gate after a download retry on one runner. The launch tests exercised 1893 and 1933 on desktop and phone. Jump marks the current year Here and the other five Open. The handout and translation tests passed.

The installed reel.1e446181.mp4 has 31 captions. The previous 2,337 frame times and all 4,564 AAC packets match. The streamed file matched the master by SHA-256. Local Chrome presented all frames, with 0 drops. The site checks covered 752 tag placements, 36 layouts and 13 accessibility audits. The Mac preflight passed publication and repeated 24 existing failures. No production deployment.
