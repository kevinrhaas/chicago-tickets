---
id: T-4003
title: Import a checked MatterPak from Places into a private preview and library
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
claimed_by: Codex Places import 12/4/2026, 10:59:03 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T17:01:05Z
claimed_run: https://chatgpt.com/c/6b12eff7-2d54-83ea-936b-d2b0021800ec
claimed_at: 2026-12-04T16:59:04.968Z
decision: answered
decision_answer: a
group: T-4003,T-4004
---

Import a checked MatterPak from Places into a private preview and library.

**Acceptance:** From the Places launcher, inspect a selected MatterPak locally and explain missing dependencies before upload or job creation. Use the starter authentication boundary and a bounded private CPU worker to re-import a textured synthetic fixture, view its scan and fragment inventory, review it visually, and save it to the importing account’s library. Demonstrate isolation from a second account and from existing public Places and historical years. Preserve source texture and rights information. Live paid infrastructure, semantic object confirmation, destructive cleanup and additional export formats are follow-on work.

Kevin’s invitation update (2026-12-04): add an independent Places Import waitlist, explicit approval and server-enforced entitlement. Waiting grants no uploads. Only approved accounts on a ready service see Import Model. Verify sign-in, pending/reload, admin approval, denied direct API requests and library ownership with fixtures. Keep public Places available.

Recovery checkpoint on dev base bf2a37e065ec070e07b621b5e62dabafbe93ba34: [pre-waitlist source patch](https://github.com/kevinrhaas/chicago-evidence/blob/7beefff81312fdce84af69be35f35ba63a9732d8/evidence/t4003-places-import-2026-12-04/recovered.patch), SHA-256 5deed784881f14e2ca74e283cf799a0ae1d4663f052453a69413518f605113cb. This checkpoint predates invitation enforcement.

## Decision needed

**Question:** The dev rules workflow releases to chicago-61643, shared with production. Which rollout is authorized after integrated verification?

- (a) Keep the merge paused for dev-isolated Firestore rules.
- (b) Allow this reviewed shared rules release with the dev merge; keep hosted imports disabled and keep the production website untouched.

**Recommendation:** (a) Keep the merge paused for dev-isolated Firestore rules. — The current request authorizes dev and prohibits production deployment. Both choices still require the full integrated gates.

**Asked:** 2026-12-04. Answer on Manager's 4D Board, or set `decision: answered` and `decision_answer: <letter>` in this file.

**Answered 2026-12-05.** Kevin selected (a), dev-isolated Firestore rules, and authorized setup using his Mac. Keep the dev merge paused until isolation and the integrated release checks are verified.

## Integration checkpoint

Fixture accounts exercised the actual Places launcher and emulator rules for signing in, joining, reload, admin approval, approved/offline status and private service readiness. The local starter and bounded CPU worker imported the synthetic cedar room independently for two owners. Invalid or incomplete archives allocated no job. The five source textures matched the original bytes. The private library persisted a review flag across restart. An independent grant is required even for Cloud, app preview and admin accounts. The original archive attachment remains unavailable. A hosted trial still needs private compute, storage and networking. Semantic object confirmation, applying reviewed edits and derivative export remain follow-ups.

The starter and private CPU service passed the full launcher import on desktop and touch-enabled phone Chromium. Each viewport exercised two independent fixture conversions. Missing and shared Firebase targets fail before the library opens. A validly signed token for a different project cannot reach the grant database.

The recovered application branch is `steward/t4003-private-places-import` based on `8715e7998d17b38e40190991965cbe155c719a6b`. The [combined 44-file patch](https://github.com/kevinrhaas/chicago-evidence/blob/89f0682998a1537db984cd3110c1716ace6a2c56/evidence/t4003-places-import-2026-12-04/integrated-release.patch) and [local verification record](https://github.com/kevinrhaas/chicago-evidence/blob/8752c88843cd20b60ad8fe2cf17fb0ecb585f587/evidence/t4003-places-import-2026-12-04/local-verification.md) are saved. Full gates are in progress. The dev rules workflow still targets the production-shared Firebase project. No application PR or hosted dev release exists at this checkpoint.

## Recovered integrated branch and build rehearsal

The claimed application branch steward/t4003-private-places-import is present on GitHub at 46a71cc9345d46dde665cf037048b5a9f7947660. It includes the Visitors commit 480359f76962c68650c13d57ea6e18d5738b90d5. The four local check parts passed individually. The pinned Blender 4.5.3 build completed generation, derivatives, sidecars and derived doors. Its publish step was resumed using independent writable copies of build inputs, and check_published passed on that generated mirror. The unpartitioned preflight was red after the K05 roof and K15 chimney processes were killed. The unpartitioned historical rendering run did not finish its mobile stage 5. These outcomes do not establish a green release. Remote pull-request CI, a genuinely isolated dev Firebase target and hosted private service verification remain outstanding. No shared rules were deployed.

The preserved integration patch applied to the merged Navigator at `5dfbebe2af684d6a2b5b4de756c6691dc6a064c1`, producing tree `329f01a8df9ee988adbc98b74eee4862882ea033`. Both room doors, two real local CPU imports, direct permission checks, independent owner libraries, 64 emulator rules checks and nine environment/surface filter combinations passed on the combined tree. [Verification receipt](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4003-places-import-2026-12-04/merged-dev-regression.md).

Owner decision A is recorded. A staged [isolated rules candidate](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4003-places-import-2026-12-04/isolated-rules-1899b4783eb8.patch) applies to dev `249f9a70e17c12344099923a53eb36daa903b49e`, producing `ee88a9e4cf1a2a9ce3c31151c394a810036edea2`. The shared production rules source, credentialed publisher and workflow are byte-identical to that dev base. The separate tool rejects the shared project ID or number and a billed target, verifies the dev database and release, and defaults to read-only. Local fixture checks covered publish, readback, repeat and conflicting releases. No live project was selected or changed. The Mac was absent from this session’s computer list when checked.

Owner decision A is recorded. A staged [isolated rules candidate](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4003-places-import-2026-12-04/isolated-rules-3b4040838598.patch) applies to dev `249f9a70e17c12344099923a53eb36daa903b49e`, producing `ceb7c355cdad2823c496f6b1250aa952c366a3ac`. The shared production rules source, credentialed publisher and workflow are byte-identical to that dev base. The separate tool rejects the shared project ID or number and a billed target, verifies the dev database and release, and defaults to read-only. Local fixture checks covered publish, readback, repeat and conflicting releases. No live project was selected or changed. The Mac was absent from this session’s computer list when checked.

## Completion note (2026-12-06, PR #2691)

Merged to dev at 6ef702998 on Kevin's call (2026-12-06) to ship with hosted uploads off. The Places launcher shows **Join the import waitlist**; the private importer stays switched off (`privateImportsEnabled = false`) and no file picker opens. On the shared Firebase project visits keep their old schema, and no shared rules changed. One review fix: the launcher's phone top bar no longer wraps onto two rows. CI gate 8/8 green on e09822d45. Hosted private CPU and storage, and the live cross-project staff view, are not built; they wait on Kevin. Before (dev) on the left, after on the right.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/248ff1b1e796bfaa419805030ebaae2a65f856d7/evidence/t4003-places-import-2026-12-04/pictures/places-desktop-before-after.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/248ff1b1e796bfaa419805030ebaae2a65f856d7/evidence/t4003-places-import-2026-12-04/pictures/places-phone-before-after.jpg?raw=true" width="640">
