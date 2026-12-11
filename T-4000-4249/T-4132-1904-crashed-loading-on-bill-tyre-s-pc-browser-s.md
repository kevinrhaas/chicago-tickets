---
id: T-4132
title: 1904 crashed loading on Bill Tyre's PC (browser short of room): let go of house models while building, fewer decoder threads, spot and say a 32-bit browser
state: review
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
closed: 2026-12-10
pr: 2834
claimed_by: run 12/10/2026, 2:52:40 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T03:46:33Z
claimed_run: null
claimed_at: 2026-12-10T20:52:41.628Z
decision: null
decision_answer: null
---

1904 crashed loading on Bill Tyre's PC (browser short of room): let go of house models while building, fewer decoder threads, spot and say a 32-bit browser.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Completion (2026-12-11)

**Cause.** Bill's Chrome is the 32-bit edition (it gives scripts 1,120 MB; the crash reports said so). On the owner's test PC with 32-bit Chrome installed side by side, 1904 and 1871 crashed the same way ("Aw, Snap! Out of Memory", 22–45 s in). The tab ran out of *address space*, not RAM. three's Basis transcoder declares a 2 GB heap maximum, and each texture-decoder thread reserved room for it (about 1,028 MB and 530 MB) while using about 20 MB.

**Fix.** PR #2826 (merged into dev): house models are let go while they are built, the memory diet applies to short-of-room browsers, and the loading panel and crash card name a 32-bit browser. PR #2834: the transcoder's heap maximum is capped at 256 MB, `wow64` marks 32-bit Chrome on 64-bit Windows, and such a browser decodes on one thread.

**Result on the test PC, 32-bit Chrome:** 1904 ready 3 of 3, 1871 ready 2 of 2, each walked about 2 minutes with no crash. Before the fix, 5 of 5 crashed.

Peak memory during the 1904 load, before and after #2826:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6a18bd2bfe986a6f6076854fb228411e6c892e96/evidence/2026-12-10-t4132-browser-memory/memory-before-after.png?raw=true" width="640">

The loading panel names the browser, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6a18bd2bfe986a6f6076854fb228411e6c892e96/evidence/2026-12-10-t4132-browser-memory/loading-panel-before-after.jpg?raw=true" width="640">

The crash card says what to do, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6a18bd2bfe986a6f6076854fb228411e6c892e96/evidence/2026-12-10-t4132-browser-memory/crash-card-before-after.jpg?raw=true" width="640">
