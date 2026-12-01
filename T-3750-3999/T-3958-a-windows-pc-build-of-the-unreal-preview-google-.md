---
id: T-3958
title: A Windows PC build of the Unreal preview: Google Cloud Windows build VM, cooked Win64 package, zipped and uploaded beside the Mac build
state: blocked-tech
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
blocked_on: Unreal on Windows: the owner's Epic account linked to GitHub (EpicGames org invite) or his Epic launcher sign-in on the build VM; Mac/Unreal thread
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

A Windows PC build of the Unreal preview: Google Cloud Windows build VM, cooked Win64 package, zipped and uploaded beside the Mac build.

**Acceptance:** (a) An Apple Silicon Mac cannot package for Windows, so a Google Cloud Windows Server CPU VM in chicago-stream (Spot, deleted after each build) with Visual Studio Build Tools and Unreal 5.8 (from Epic's GitHub source, as T-3911 needs, or the Epic launcher with the owner's sign-in) builds the native project (`renderers/unreal`, the web-slice import and walker) for Win64. (b) The packaged build passes `-ChicagoWalkTest` on the VM (software or GPU), is zipped with a checksum and build receipt, and goes to the same private bucket as the Mac build (T-3956), marked "unsigned preview" until an Authenticode certificate is decided (Windows SmartScreen asks once: More info > Run anyway). (c) Cost per build recorded; nothing left running.

Blocked on tech: Unreal on Windows needs the owner's Epic account linked to GitHub (the EpicGames org invite accepted) or his Epic launcher sign-in on the VM. Shares the build VM work with T-3911.

Plan: the Unreal thread, 2026-11-30 (distribution answer). Owner, 2026-12-01, in the Unreal thread: "Yes add a preview for Mac and pc and let's start all this work, don't forget to update the keepers console with all of this".
