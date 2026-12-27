---
id: T-1472
title: Build and publish the latest validated Mac preview on demand
state: done
epic: PIPELINE
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: T-1356
opened: 2026-09-20
closed: 2026-12-27
pr: 3400
claimed_by: null
blocked_on: Qualified Apple Silicon Mac with licensed Unreal 5.8.2, Xcode, GPU test access and scoped GitHub release access; no eligible remote web runner exists
needs_bake: false
closed_at: 2026-12-27T18:39:37Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Owner request, 2026-09-20: after a round of updates, kick off a build using the latest best source and make it downloadable. Parent: T-1356. [Current manual process](../docs/unreal/BUILD-AND-RELEASE.md).

**Executor: QUALIFIED MAC / UNREAL ONLY.** Remote web workers may prepare code/docs but cannot close this ticket. Keep blocked-tech until a coordinator verifies engine 5.8.2, Xcode, arm64 host, disk/cache capacity, render test access and scoped GitHub release credentials, then immediately claims it on that runner. No owner attendance should be needed for routine runs after provisioning. New hosts, paid services or credentials require their actual prerequisites; do not assume a generic runner can render.

## Acceptance — one on-demand update through downloadable prerelease

1. Add an on-demand entry point around the existing fresh build script (local command first; manual GitHub dispatch only on a qualified runner). Select the newest successful dev push gate, pin its full SHA, prove it belongs to dev, and show when newer dev commits were skipped. Permit an explicit validated SHA. Refuse missing/pending/failed validation and stale required assets. Record source, engine, SDK, scene date, coverage, hashes and build id; never combine assets from different revisions. Source selection is not proof of web feature parity.
2. Use fresh isolated output directories, preserve the previous working app, and fail before publication on import errors, failed rotation/placement checks, cook/package failure, or failed play test. Retain logs and make a retry of the same SHA unambiguous. Builds must not reset the owner's checkout or take keyboard/mouse focus.
3. Run the packaged background movement check plus the current named placement/road/feature checks. Provide a visual-review checkpoint for newly changed layers and an explicit receipt for anything not tested. Engine/cook success alone cannot mark parity complete.
4. Produce a ZIP, checksum, build receipt, coverage/release notes, platform and signing status. Upload as a new prerelease; verify a fresh download against its checksum and extraction/signature checks before advancing a latest-tested-Mac pointer. Failed builds leave the prior release available. Do not overwrite a tag with different bits or move main/production.
5. Demonstrate the command/dispatch against one newer dev snapshot and a failing-input case. Document exact runner setup, invocation, output/release discovery, retention, rollback and who can trigger it. Existing GitHub Releases is the destination; no new paid host is implied. Keep T-1357 source bundles and T-1361 streaming deployment separate. Public Mac notarization remains explicit work, not a claim made by uploading locally signed builds.

**Budget exception:** Owner explicitly requested these four independently verifiable follow-ups in the existing programme; reuse T-1360 for roads rather than duplicate it.

**Owner, 2026-12-01 (Unreal thread):** the Mac and PC preview is downloaded by people let in from a waitlist (T-3956), so the publish destination is the private Google Cloud Storage bucket in chicago-stream with hour-long signed links, not a public GitHub release. Signing: T-3957. PC build: T-3958. Builds come from `renderers/unreal/web_slice/build_slice_app.py` (one walkable slice per year) until the whole-year build (T-3910).

## Progress, 2026-12-27 (PR 3389)

`renderers/unreal/web_slice/build_latest_app.py` picks the newest dev commit whose gate passed, builds it in a checkout of its own, walks it, and leaves the app, ZIP, checksum, receipt and notes. The full run on dev `069294d936ca57d71859278dcff5c6435ede224a` took 50 minutes, 21 of them waiting for other work on the Mac, and passed every step. Before that commit's gate had finished, the command refused it, as it should. ZIP SHA-256 `83f7a85100b205d68a1df6cd7319ba53409c6c644cacd1e4f6cc5d1d1ca21b2c`, 1,532,946,148 bytes, on the owner's Mac.

**Still open**
1. The upload. It was a dry run only: publishing to testers is the owner's decision.
2. Before any upload, `tools/publish_preview.mjs` must send the tested ZIP. Today it zips the app again, so the uploaded file would have a different checksum from the one in the receipt.
3. After an upload: a fresh download, checked against its checksum and opened.
4. A person's look at the changed layers beside the web app; the receipt marks it as required.
5. `test_build_latest_app.py` (22 tests) is not yet in `tools/check.sh`.

## Completion note (PR 3400)

The newest checked version of the 1904 slice was built with one command, walked, and published on 2026-12-27 as Mac preview 0.2.0, after Kevin's "Yes you can publish the app". People who have been let in download it with **Download for Mac** at https://chicago.polecat.live/4d/#early-access.

### Before and after, the same two spots
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2f526ff0cc8b83b56564fec06ac46a0dc494e06b/evidence/unreal-2026-12-26/walk/1904-preview-0.2.0-before-after.jpg?raw=true" width="900" alt="Prairie Avenue and the Glessner stable, in the app of 00:40 and in preview 0.2.0">

### Eight moments of a walk in the published copy, downloaded again
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/2f526ff0cc8b83b56564fec06ac46a0dc494e06b/evidence/unreal-2026-12-26/walk/1904-preview-0.2.0-walk.jpg?raw=true" width="900" alt="Eight moments of the walk in preview 0.2.0">

| The five points that were open | Now |
|---|---|
| The upload | `mac/0.2.0` in the private preview bucket, 1,532,946,148 bytes, from dev `069294d936ca57d71859278dcff5c6435ede224a` |
| Send the tested ZIP | `publish_preview.mjs --zip --zip-sha256` sends it unchanged and refuses a file with another checksum (PR 3400) |
| A fresh download | same checksum `83f7a851…`, signature intact after unpacking, full walk passed: 10 of 10 stops, 10.1 ms a frame on average, 16.5 ms at the 95th percentile, on a Mac busy with other work |
| A person's look | Kevin looked at web and Unreal pictures of this block (T-3907): "They look good!" They were made before this build, not from it |
| `test_build_latest_app.py` in the gate | in `tools/check.sh` since PR 3399 |

**Limits**
- Signed on this Mac only. It is not notarized, so macOS may block the first start (T-3957).
- Not tried on a second Mac.
- Found after publishing: the stone blocks and piles along the lake (544,379 triangles, drawn by the web only within 110 m) are missing, and one of four stretches of ties and rails has only its simple far shape. `export_web_slice.mjs` takes what the web shows from one standing place. The next app comes from the whole-year tiles (T-4675), which are being corrected for this.
- It is one 400 m block of 1904. Whole years as apps are T-4675.
- The failing case shown is a commit whose checks had not finished: the command refused it.
