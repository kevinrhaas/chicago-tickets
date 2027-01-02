---
id: T-4942
title: Fade reflected clouds smoothly when changing detail on the 1871 river
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3571
claimed_by: run 1/1/2027, 5:46:07 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T02:48:53Z
claimed_run: null
claimed_at: 2027-01-01T23:46:08.998Z
decision: null
decision_answer: null
group: T-4940,T-4941,T-4942,T-4943,T-4944
---

Fade reflected clouds smoothly when changing detail on the 1871 river.

## Acceptance

Compare the Full and Light endpoints and interrupt a transition midway. Preserve the moon response and skip cloud sampling in settled Light.

## Verification

Chromium tested a frozen cloud, both endpoints and a reversal. The river test still uses one draw and two triangles. Settled Light skips the cloud sampling.

[Matched Chromium views and measurements](https://github.com/kevinrhaas/chicago-evidence/tree/main/evidence/1871-bridges-ships-yards-2027-01-01)
