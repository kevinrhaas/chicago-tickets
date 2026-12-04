---
id: T-3719
title: pr-automerge merges past a just-dispatched content build: a workflow_dispatch run that has no check runs yet reads as 'nothing missing'
state: done
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-21
closed: 2026-12-04
pr: kevinrhaas/polecat-platform#226
claimed_by: run 11/27/2026, 7:23:07 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-04T14:33:57Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/46004843359
claimed_at: 2026-11-27T13:23:08.277Z
decision: null
decision_answer: null
---

pr-automerge merges past a just-dispatched content build: a workflow_dispatch run that has no check runs yet reads as 'nothing missing'.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## What happened (2026-11-21, PR #2284)

- #2284's head bed0d26 had all 8 gate parts green. The content build that is carried forward from the earlier head 1444a62 (run 44948261176) had bake-gate parts 4/16 and 11/16 red. Both failures were the source-use backlink error, which bed0d26 had already fixed (`compile_source_use.py --check` PASS locally).
- The steward dispatched `chicago-4d-bake.yml` on the branch (run 44958394116) to give the head its own run. The dispatch cancelled the stale run through the workflow's concurrency group.
- The next `pr-automerge` call merged at once: "nothing an earlier head ran is missing from bed0d26". The new run was still `queued`, and its jobs had produced no check runs on the head yet, so the carry-forward rule (T-2461) found no content-build verdict to wait on. The cancelled run's red was no longer counted either.
- What we lost: the content build never ran on the merged head. Only bed0d26's 6 one-line source-use files differed from 1444a62, whose `bake` job was green, and dev's own content build fired on the merge commit 37f6e019c. In practice the bake is still gated on dev. But the merge gate itself did not read it.

## Fix wanted

When it reads the gate, `pr-automerge` should treat a workflow run on the head SHA that is queued, pending or in progress as `pending` (exit 4), even when that run has no check runs yet. It should look at the Actions runs API (`/actions/runs?head_sha=`) as well as check-runs. A cancelled run superseded by a newer run on the same head should defer to the newer run.

## Queue audit, December 2, 2026

[PR #226](https://github.com/kevinrhaas/polecat-platform/pull/226) is in review, and its current head `8e53265` passed [GitHub CI](https://github.com/kevinrhaas/polecat-platform/actions/runs/46007413240). The earlier janitor run timed out while waiting for network idle on the launcher. The same head passed the existing launcher and shell smoke in desktop and mobile Chromium on December 2, including the mobile drawer, and all 108 GH REST self-tests passed. WebKit was unavailable for the rerun.

**Done 2026-12-04:** [polecat-platform PR 226](https://github.com/kevinrhaas/polecat-platform/pull/226) merged (2026-12-04T14:33:57Z, squash 8301e32) on Kevin's go-ahead in the queue review thread. Its own self-test (`.github/steward/test-gh-rest.sh`, merged with main) passed 108 checks first. Closed by hand because `settle` reads PR numbers in kevinrhaas/chicago only. No picture: a pipeline change with nothing to see.
