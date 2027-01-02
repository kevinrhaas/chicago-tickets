---
id: T-4940
title: Keep the wakes of distant 1871 ships in step with their hulls when changing detail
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
claimed_by: run 1/1/2027, 5:45:07 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T02:48:53Z
claimed_run: null
claimed_at: 2027-01-01T23:45:08.913Z
decision: null
decision_answer: null
group: T-4940,T-4941,T-4942,T-4943,T-4944
---

Keep the wakes of distant 1871 ships in step with their hulls when changing detail.

## Acceptance

Follow the existing 1.2 second fleet transition with a stationary camera at 1,900 and 2,000 metres. Verify a switch in either direction and a reversal before the first transition finishes, with no jump or added geometry.

## Verification

The wake test now covers 1,900 m, 2,000 m and mid-fade reversals. The first frame at 1,900 m holds 98.8% of full opacity instead of falling to 7.4%.

[Matched Chromium views and measurements](https://github.com/kevinrhaas/chicago-evidence/tree/main/evidence/1871-bridges-ships-yards-2027-01-01)
