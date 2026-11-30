---
id: T-3911
title: A Linux x86-64 Unreal build runner for Pixel Streaming on the Stage 2 L4: Google Cloud build VM, engine from source, cooked Linux build staged in chicago-stream
state: blocked-tech
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: null
pr: null
claimed_by: null
blocked_on: Unreal on the owner's Mac only (UE 5.8.2, renderers/unreal/web_slice); worked from the Unreal thread, not by the remote web worker
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

A Linux x86-64 Unreal build runner for Pixel Streaming on the Stage 2 L4: Google Cloud build VM, engine from source, cooked Linux build staged in chicago-stream.

**Acceptance:** (a) A Linux x86-64 build of the Unreal app (an Apple Silicon Mac cannot cross-compile Linux, and an arm64 Linux VM on the Mac does not produce the x86-64 build the L4 machines run): a Google Cloud CPU build VM in chicago-stream (Spot, deleted after each build), engine built from Epic's GitHub source (needs the owner's Epic account linked to GitHub, owner's sign-in). (b) Cooked, staged Linux build with Pixel Streaming uploaded where the Stage 2 starter (T-3794) can start it on an L4. (c) Cost per build recorded; nothing left running. Relates to T-1361 and T-1359.

Plan: "Server, cloud GPU and engine plan" (https://claude.ai/artifact/WVnQ7RSiUkoSNuVZECFqtE), tab "Stage 3 start: Unreal". Owner, 2026-11-30, in the Unreal thread: "1 yes" (file the Stage 3 tickets). Mac/Unreal only: built with renderers/unreal/web_slice (branch claude/unreal-web-slice) on the owner's Mac, UE 5.8.2; a remote web worker cannot do or accept it.
