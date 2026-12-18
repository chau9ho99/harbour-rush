# Harbour Rush · Iteration 12

[Before](screenshots/iteration-12/type-before.jpg) and [after](screenshots/iteration-12/type-after.jpg) use the same Jade Street camera position, look target, 42° field of view and 1440 × 900 viewport. The before image uses commit e0b9721. The after image includes the new lighting and post-processing.

[Jade Street](screenshots/iteration-12/jade-street.jpg) · [Nathan Road](screenshots/iteration-12/billboard-canyon.jpg) · [Taxi](screenshots/iteration-12/taxi.jpg) · [Chase](screenshots/iteration-12/chase.jpg) · [Mobile](screenshots/iteration-12/mobile-chase.jpg)

## Assets

The playable HTML occupies 3,483,638 bytes. Fonts and meshes are embedded in base64. The figures below describe the binary payloads before encoding.

| Asset | Bytes | Notes |
|---|---:|---|
| [LXGW WenKai TC](https://github.com/google/fonts/tree/main/ofl/lxgwwenkaitc) | 60,828 | Brush lettering |
| [Noto Serif HK](https://github.com/google/fonts/tree/main/ofl/notoserifhk) | 45,300 | Weight 900 |
| Taxi GLB | 460,124 | 14,709 triangles including four wheels |
| Double-decker GLB | 607,856 | 14,311 including six wheels |
| Red minibus GLB | 425,448 | 12,908 |
| Green minibus GLB | 428,140 | 12,908 |

Both WOFF2 subsets have 187 Han characters. The font sources cover every Han code point found in the original game and the minibus artwork. The font names were changed and both OFL notices travel in the HTML. The HUD retains its system font. The sign boards use measured character bounds and layered canvas strokes. They approximate the calligraphy and glass tubes of the references. Individual shop names are invented.

Blender 4.3 processed the existing taxi and bus geometry, reduced mesh density by surface, and added trim. A custom GLB exporter retained paint and signal attributes for Three.js. The taxi wheels use a revised profile and five lugs. The two minibuses are separate Blender exports from the shared 16-seat design. The live game still uses lightweight traffic and reflection meshes at distance. The GLB figures exclude independent glow effects.

The environment and PBR sets have **zero embedded source-image bytes**. JavaScript generates a floating-point 512 × 256 night panorama and prefilters it with Three.js PMREM. It also synthesizes 256 × 256 albedo, normal and roughness fields for wet asphalt, masonry and paint. The HDR reflection field approximates the neighbourhood. It does not track each local sign. A mirrored camera renders the actual wet-road view. The player taxi uses MeshPhysicalMaterial clearcoat on red panels and switches to the custom wear shader for damage or reduced resolution. Other vehicles retain their custom shading.

The static key shadow is a projected ground mask baked into the street-light texture, not a full three-dimensional shadow map. Shop spill, parked-vehicle occlusion and the kitchen footprint are baked once. Moving vehicles reuse a contact decal. Sampling and drawing the textures still costs GPU time.

## Verification

Counts include the planar reflection and post passes. They change with camera, traffic and quality. Desktop Auto enabled the five-level Three.js r170 UnrealBloomPass and composite FXAA. The 844 × 390 touch viewport rendered internally at 1055 × 488 with FXAA only.

| Camera | Triangles | Draw calls |
|---|---:|---:|
| Type close-up | 83,953 | 45 |
| Jade Street | 88,473 | 48 |
| Billboard canyon | 111,282 | 58 |
| Player taxi | 84,716 | 53 |
| Desktop chase | 125,425 | 73 |
| Mobile chase | 119,599 | 57 |

A separate five-frame synchronized Chromium SwiftShader test held the mobile-sized chase camera still. The test measured Auto at 1,022 ms/frame, Eco at 1,118 ms/frame and High at 1,552 ms/frame. Variation on this software renderer exceeds the small Auto/Eco difference. High added roughly 530 ms over Auto in this run. The GPU workload estimate is one full-screen triangle for Auto and 14 draws for High, including the reduced bloom chain. Eco skips those passes. There is no reliable hardware frame-time extrapolation from this test. The 16.7 ms target for 60 FPS remains unverified on a physical phone or laptop.

An independent multi-touch run held throttle and right steer together for 0.35 simulated seconds. Speed rose from 55.7 to 63.8 km/h, heading changed 9.5°, and steering returned to near zero after release. The WebGL error flag was clear. The uninstrumented HTML also accepted tap-to-start and all three graphics choices.

## Problems found and corrected

1. Jade Street signs had stray internal outline segments and blown-out cyan counters. Unioning overlapping font contours, darkening broad stroke interiors and reducing bloom restored the hollow tubes.
2. Taxi roof lettering, plates and curved panels disappeared in the first Blender reduction. Protecting decal surfaces and reducing simpler details restored the silhouette and artwork.
3. The close taxi wheel had irregular holes after mesh decimation. The revised wheel uses a regular ring, a turned metal centre and a five-lug pattern.

People, shop interiors and distant vehicles still reveal the low polygon budget. The coloured highlights approximate glass tubes, with no individually bent glass or mounting clips. Bright surfaces can also cross the bloom threshold. Street activity remains lighter than in the reference photographs.
