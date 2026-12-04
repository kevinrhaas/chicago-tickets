---
id: T-4004
title: Attribute signed-in public Places visits in the Visitors console
state: claimed
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: Codex Places import 12/4/2026, 11:38:48 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: https://chatgpt.com/c/6b12eff7-2d54-83ea-936b-d2b0021800ec
claimed_at: 2026-12-04T17:38:50.645Z
decision: null
decision_answer: null
---

Attribute signed-in public Places visits in the Visitors console.

**Acceptance:** Record authenticated public Place entries using one shared identity, a validated public destination and surface. Keep login, legacy years and unattributed history accurate. Independently filter scope and environment in the existing Visitors console, counts, person history and exports. Exercise fixture accounts, deduplication, legacy years, roles and Firestore rules. Keep private import metadata out of shared analytics. Verify the integrated T-4003 candidate and required gates before dev merge.

## Integration checkpoint

Local fixture tests entered the published Wine Store using new and returning identities. Login alone wrote no entry. Double-clicking Enter counted once. The emulator served two sites through all nine scope combinations and the console JSON, CSV and person detail matched. Legacy year rows retain their year and unattributed history stays unknown. Shared visitor analytics accept only public catalog IDs. No hosted Firestore writes were made during these tests.

Shared candidate on local branch `steward/t4003-private-places-import`, base `8ac910605f6f71b6e29fb67c352e6543311d7069`. Recovery snapshots and the latest saved patch are in the [evidence directory](https://github.com/kevinrhaas/chicago-evidence/tree/main/evidence/t4003-places-import-2026-12-04). Full gates are in progress. The dev rules workflow targets the shared Firebase project.
