---
id: T-4151
title: Catch 32-bit browser crashes in the dev gate and the release check
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2853
claimed_by: run 12/11/2026, 12:08:38 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T00:38:16Z
claimed_run: null
claimed_at: 2026-12-11T18:08:38.921Z
decision: null
decision_answer: null
---

Catch 32-bit browser crashes in the dev gate and the release check.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Completion (2026-12-12)

**What.** PR #2853 (into dev). Every PR now loads 1904 and 1871 as Bill's PC sees them (32-bit Chrome on 64-bit Windows, UHD 630) in a `32-bit browser room` job that the required gate waits on: it goes red if any WebAssembly heap asks for more than 256 MB of room, if the page does not read 32-bit, or if the load's peak passes that year's ceiling. Every promotion runs the same check over all six years (1812, 1835, 1871, 1893, 1904, 1933) from dev before the merge. `tools/pc_32bit_check.mjs` is the real 32-bit Chrome pass on the test PC, and `docs/RELEASE-CHECK.md` writes the whole release check down.

**It catches the crash.** Dev before the T-4132 fixes (c1706b470) goes red on both years: four uncapped transcoder threads (4,206 MB set aside, more than a whole 32-bit tab) and no 32-bit routing. Dev today is green; the self-test goes red in 4 s.

Before the T-4132 fixes and dev today:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1caada65e377a870262e9ad6970dcdcc3ffeb36a/evidence/T-4151/room.png?raw=true" width="720">

**Test PC, real 32-bit Chrome 159, dev preview (2026-12-11 19:14 UTC):** 3/3 PASS. 1904 ready 165 s and 133 s, peak virtual 3,278 and 3,390 MB; 1871 ready 170 s, 3,344 MB. Tabs died at 3.42-3.61 GB before T-4132, so the ceilings are held to the reading plus the smaller of 5 % and 100 MiB.

**CI on the PR head:** all gate parts and the room job green (1904 2,846 MB committed, 1871 3,097 MB, 311 MB set aside each).

## Windows follow-up, 2026-12-30

T-4828 tracks a timeout before the first 1904 navigation that left the newly launched 32-bit Chrome occupying the test port. The scene checks remain separate.
