---
id: T-3956
title: Mac and PC preview downloads behind a waitlist: request access on the site, approve and track in the console, hour-long download links from a private bucket
state: done
epic: PIPELINE
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: 2026-12-01
pr: 2605
claimed_by: unreal-thread 11/30/2026, 10:48:02 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-01T15:01:00Z
claimed_run: null
claimed_at: 2026-12-01T04:48:04.365Z
decision: null
decision_answer: null
---

Mac and PC preview downloads behind a waitlist: request access on the site, approve and track in the console, hour-long download links from a private bucket.

**Acceptance:**
(a) **Request.** A signed-in visitor without the right sees "Mac and PC preview (beta)" with **Request access** (on the launch page beside cloud play, and in Settings > About). It writes one waitlist row that says which preview they asked for (Mac, PC or both) and their device, beside the cloud play waitlist, under the same rules (their own row only; no email sent from the browser).
(b) **Approve in the console.** A new right, `desktop` ("Mac and PC preview"), beside cloud play in People. The waitlist shows what each person asked for; **Let in** grants `desktop` and removes the row in one commit, written to the audit log like every other change.
(c) **Download.** A holder of `desktop` sees **Download for Mac** / **Download for PC** (only the platforms with a published build). A Cloud Function checks the right and returns a signed link to the build in a private Google Cloud Storage bucket that expires after an hour; each download is recorded (who, which build, when).
(d) **Console Downloads page.** Published builds (platform, version, source SHA, size, checksum, signed or not, date), requests waiting, people with the right, downloads per build and per week, and the bucket's month cost on the existing Cost and keys page.
(e) No build is ever served from the public site or a public URL. Docs: SIGN-IN.md (rules, function, console).

Builds come from T-1472 (publish) and T-3957 (Mac signing), T-3958 (PC). Until a build is published the download buttons say "Not published yet" and the waitlist still works.

Plan: the Unreal thread, 2026-11-30 (distribution answer). Owner, 2026-12-01, in the Unreal thread: "Yes add a preview for Mac and pc and let's start all this work, don't forget to update the keepers console with all of this".
