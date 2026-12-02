# Reid rear lot browser comparison

[PR #2631](https://github.com/kevinrhaas/chicago/pull/2631) excludes the coach house that the [National Register nomination](https://nara-media.s3.amazonaws.com/electronic-records/rg-079/NPS_IL/03000783.pdf#page=4) dates to 1910. The July 1904 scene uses a reconstructed service yard with a path to the alley.

The published Chromium build used Light detail, the weak-device profile, a four-request boot pool, SwiftShader and shadows off. The baseline uses the original sidecar, collision footprint, GLB and yard data from dev commit `cfa5d26dba`. The corrected run uses PR commit `50efd46707`, including the regenerated yard. Both runs used the same front, oblique, rear and roof camera positions.

| Viewport | Version | Scene ready | GLB transfer | Image transfer | Draw calls | Texture count | Median frame time across views |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop 1280×800 | Before | 62.5 s | 95.9 MB | 164.4 MB | 311–1016 | 2768–3242 | 33–165 ms |
| Desktop 1280×800 | After | 58.6 s | 95.9 MB | 164.2 MB | 309–1016 | 2769–3249 | 45–125 ms |
| Mobile 390×780 | Before | 48.5 s | 95.9 MB | 162.3 MB | 275–609 | 2723–3039 | 46–85 ms |
| Mobile 390×780 | After | 52.2 s | 95.9 MB | 163.0 MB | 275–612 | 2720–3035 | 33–56 ms |

The corrected scene loaded the Reid residence and all 14 other east-alley service buildings. It loaded with zero requests for the garage mesh and zero garage collision footprints. The local Full desktop trial crashed before the scene became ready. Both versions reported an unavailable narration index in the local environment.

## Rear camera at the alley

- Desktop [before](before-desktop-rear.jpg) and [after](after-desktop-rear.jpg)
- Mobile [before](before-mobile-rear.jpg) and [after](after-mobile-rear.jpg)

[Camera positions and all four view readings](measurements.json)
