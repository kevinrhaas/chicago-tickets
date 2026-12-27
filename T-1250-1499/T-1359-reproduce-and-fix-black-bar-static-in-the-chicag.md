---
id: T-1359
title: Reproduce and fix black-bar static in the Chicago Pixel Streaming preview
state: done
epic: PIPELINE
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: T-1356
opened: 2026-09-18
closed: 2026-12-27
pr: 3384
claimed_by: null
blocked_on: Needs access to the affected Mac, Unreal project, running signalling server, and browser; remote web worker is ineligible
needs_bake: false
closed_at: 2026-12-27T09:46:19Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Owner reports frequent black-bar/static noise while playing the local Chicago Unreal stream. The earlier still-image success is not a fix. Parent: T-1356; [experiment/runbook](../docs/unreal/README.md).

**Executor: AFFECTED LOCAL MAC + UNREAL + BROWSER.** Keep blocked-tech until that environment is available. This can be worked before T-1357/T-1358 using the existing preview. Do not wait on asset export to diagnose a transport/render defect. Request a short owner session only if their reproduction/visual confirmation is needed; preserve their project/server configuration before changes.

## Acceptance — reproduced defect, controlled fix, same-route stability receipt

1. Record exact hardware/OS, engine build, legacy PixelStreaming versus PS2 choice, frontend/server package versions/commit/lockfile, codec, bitrate, resolution/fps and capture mode. Redact credentials and network secrets. Record when bars occur, including motion, resizing, focus and reconnect. Distinguish ordinary letterboxing from dynamic corruption.
2. Capture the same view locally and through the browser to locate the first corrupt stage. Compare the template map and Chicago. The spike used UE5.8.2 while the signalling package declared UE5.7 dependencies and logged unsupported endpointIdConfirm/layerPreference; test a supported matched stack without presuming that mismatch causes the bars.
3. Change one variable per test: matched infrastructure, supported encoder/codec, 720p/30 and 1080p/60, bitrate bounds, browser, on-screen/off-screen capture, and relevant rendering settings. Retain the matrix, before/after moving clips and WebRTC/engine metrics; random simultaneous settings changes are not diagnosis.
4. Fix the identified cause and check in reproducible compatible configuration/launcher guidance. Run the previously failing route continuously for at least 10 minutes at the selected supported preset with normal walking, rapid camera motion, resize and reconnect: no recurring bars/static. Record frame rate, dropped frames, packet loss and latency. Prefer the working measured preset over claiming 1080p60 by command-line flag alone.
5. Do not silently remove major scenery to pass. If the affected Mac remains unsupported/broken, publish the negative evidence and a qualified-GPU-runner successor, keep this held, and state the owner action precisely. Do not mark fixed on a still frame or by switching to an untested host.

**Unblocks:** T-1361's streaming acceptance once genuinely fixed. This ticket changes no historical claims.


## Ticket budget exception

Owner explicitly requested this programme and its execution-separated tickets. One held epic, five bounded initial slices and reused T-0252 avoid a large speculative backlog.

## Completion note (PR 3384)

The black bars and static in the browser stream are reproduced, explained and fixed on the Mac that showed them.

**Cause.** On a Mac, Epic's older Pixel Streaming plugin hands each frame to the video encoder before the graphics chip has finished copying it. Whatever is not copied yet is sent as black strips, speckles and tears.

**Fix.** The launcher `renderers/unreal/streaming/run_stream.py` passes `-PixelStreamingCaptureUseFence`, so each frame waits for its copy. A stream started any other way needs the same switch.

### Before: 15 spoiled frames from the original setup
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ae377ad8cda944a0327de27540390ce63b95a9f1/evidence/unreal-2026-12-26/streaming/before-15-spoiled-frames.png?raw=true" width="800" alt="Fifteen streamed frames with black bars, speckles and tears">

### After: 20 frames of the same kind of walk, with the fix
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ae377ad8cda944a0327de27540390ce63b95a9f1/evidence/unreal-2026-12-26/streaming/after-20-frames-fence-on.png?raw=true" width="800" alt="Twenty clean streamed frames">

### Where it starts: the engine's own frame and the stream at the same moment
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/ae377ad8cda944a0327de27540390ce63b95a9f1/evidence/unreal-2026-12-26/streaming/engine-vs-stream-same-moment.png?raw=true" width="800" alt="The engine's frame is clean while the streamed frame is spoiled">

| | Frames checked | Spoiled |
|---|--:|--:|
| Setup that showed the bars, 7 runs | 22,440 | 177 |
| The same with the fix, 7 runs | 15,888 | 0 |
| 10 minutes at 1080p with a 60 fps cap: walking, fast turns, 52 page resizes, 12 reconnects | 37,084 | 0 |

The 10-minute run held 60 fps (median; 59 at the 5th percentile), with no dropped frame, 0 of 4,813,256 packets lost, a round trip of 1 ms or less, and 38 ms from receiving a frame to having it decoded. One change at a time, the server version, map, frame cap, resolution and bit rate were ruled out as the cause.

**Not tried:** other browsers, a visible game window, a packaged app, and a viewer on another machine. The delay from a key press to the picture is not measured. The full tables, versions and commands are in [docs/unreal/README.md](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/docs/unreal/README.md).
