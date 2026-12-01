---
id: T-3957
title: Sign and notarize the Mac preview with the owner's Apple Developer ID, so a downloaded app opens with a normal double-click
state: blocked-owner
epic: PIPELINE
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: null
pr: null
claimed_by: null
blocked_on: The owner's Apple Developer Program membership and Developer ID certificate (his Apple ID)
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Sign and notarize the Mac preview with the owner's Apple Developer ID, so a downloaded app opens with a normal double-click.

**Acceptance:** (a) The owner joins the Apple Developer Program ($99 a year, his Apple ID) and creates a Developer ID Application certificate on his Mac (his sign-in; nothing typed by an agent). (b) The packaged app is signed with the hardened runtime and its entitlements, notarized with `notarytool` (an app-specific password or API key the owner stores in his keychain), stapled, and `spctl --assess` passes on a fresh download. (c) The publish step (T-1472) refuses to mark a Mac build downloadable unless it is notarized, and records the signing status in the build receipt the console shows (T-3956).

Blocked on the owner: the Apple Developer account and certificate.

Plan: the Unreal thread, 2026-11-30 (distribution answer). Owner, 2026-12-01, in the Unreal thread: "Yes add a preview for Mac and pc and let's start all this work, don't forget to update the keepers console with all of this".
