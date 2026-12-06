---
id: T-4004
title: Attribute signed-in public Places visits in the Visitors console
state: done
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-06
pr: 2691
claimed_by: Codex Places import 12/4/2026, 11:38:48 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T17:01:05Z
claimed_run: https://chatgpt.com/c/6b12eff7-2d54-83ea-936b-d2b0021800ec
claimed_at: 2026-12-04T17:38:50.645Z
decision: null
decision_answer: null
group: T-4003,T-4004
---

Attribute signed-in public Places visits in the Visitors console.

**Acceptance:** Record authenticated public Place entries using one shared identity, a validated public destination and surface. Keep login, legacy years and unattributed history accurate. Independently filter scope and environment in the existing Visitors console, counts, person history and exports. Exercise fixture accounts, deduplication, legacy years, roles and Firestore rules. Keep private import metadata out of shared analytics. Verify the integrated T-4003 candidate and required gates before dev merge.

## Integration checkpoint

Local fixture tests entered the published Wine Store using new and returning identities. Login alone wrote no entry. Double-clicking Enter counted once. The emulator served two sites through all nine scope combinations and the console JSON, CSV and person detail matched. Legacy year rows retain their year and unattributed history stays unknown. Shared visitor analytics accept only public catalog IDs. No hosted Firestore writes were made during these tests.

The current full rehearsal passed all nine filter combinations, comparing the table counts and the full CSV payload against the JSON entries. It also exercised the actual 1835 door, anonymous access restrictions and authorized person detail.

The recovered application branch is `steward/t4003-private-places-import` based on `8715e7998d17b38e40190991965cbe155c719a6b`. The [combined 44-file patch](https://github.com/kevinrhaas/chicago-evidence/blob/89f0682998a1537db984cd3110c1716ace6a2c56/evidence/t4003-places-import-2026-12-04/integrated-release.patch) and [local verification record](https://github.com/kevinrhaas/chicago-evidence/blob/8752c88843cd20b60ad8fe2cf17fb0ecb585f587/evidence/t4003-places-import-2026-12-04/local-verification.md) are saved. Full gates are in progress. The dev rules workflow still targets the production-shared Firebase project. No application PR or hosted dev release exists at this checkpoint.

## Integrated release checkpoint

The Visitors change is durable at 480359f76962c68650c13d57ea6e18d5738b90d5 on steward/t4003-private-places-import, whose combined head is 46a71cc9345d46dde665cf037048b5a9f7947660. The local Auth and Firestore emulator checks covered public Place entry, year entry, account reuse, deduplication, console access and CSV parity for all nine surface and environment combinations. They performed no hosted writes. This release remains held with T-4003 for safe dev isolation and the full release gates. No shared production rules were deployed.

The preserved integration patch applied to the merged Navigator at `5dfbebe2af684d6a2b5b4de756c6691dc6a064c1`, producing tree `329f01a8df9ee988adbc98b74eee4862882ea033`. Both room doors, two real local CPU imports, direct permission checks, independent owner libraries, 64 emulator rules checks and nine environment/surface filter combinations passed on the combined tree. [Verification receipt](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4003-places-import-2026-12-04/merged-dev-regression.md).

## Completion note (2026-12-06, PR #2691)

Merged to dev at 6ef702998 on Kevin's call (2026-12-06) to ship with hosted uploads off. The Places launcher shows **Join the import waitlist**; the private importer stays switched off (`privateImportsEnabled = false`) and no file picker opens. On the shared Firebase project visits keep their old schema, and no shared rules changed. One review fix: the launcher's phone top bar no longer wraps onto two rows. CI gate 8/8 green on e09822d45. Hosted private CPU and storage, and the live cross-project staff view, are not built; they wait on Kevin. Before (dev) on the left, after on the right.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/248ff1b1e796bfaa419805030ebaae2a65f856d7/evidence/t4003-places-import-2026-12-04/pictures/places-desktop-before-after.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/248ff1b1e796bfaa419805030ebaae2a65f856d7/evidence/t4003-places-import-2026-12-04/pictures/places-phone-before-after.jpg?raw=true" width="640">
