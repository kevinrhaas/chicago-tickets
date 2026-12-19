---
id: T-4438
title: WebGPU look test on the Glessner block: SSGI, TRAA and sky beside Full and Ultra
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-19
pr: 3069
claimed_by: run 12/19/2026, 10:34:48 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-19T21:33:54Z
claimed_run: null
claimed_at: 2026-12-19T16:34:49.442Z
decision: null
decision_answer: null
---

Kevin, 2026-12-19 (project thread "Assess WebGPU first with WebGL fallback"): asked whether
WebGPU first with a WebGL fallback would make things look more awesome; on the assessment
(WebGPU alone draws the same pixels; the gain is three's TSL effects; the main app has ~250
onBeforeCompile patches to rewrite), he picked "Look test on one 1904 block" before deciding
anything bigger.

**Acceptance:** renderers/web-hd/look.html draws the H0 Glessner block on WebGPURenderer
with screen-space GI + AO (SSGINode), TRAA and a physical sky, effects off/on by `?fx=`;
tools/hd_look_shots.mjs shoots it at desktop and phone from three stands that
tools/ultra_shots.mjs also shoots in the main app at Full and Ultra; side-by-sides go to the
owner, evidence to chicago-evidence; the WebGL2 fallback boots the same page with effects.
Nothing in renderers/web changes. The decision on a bigger step stays the owner's.
