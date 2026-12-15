# Harbour Rush • Scene review

The game is a single offline HTML file of 693,004 bytes. The original file was 668,611 bytes. The SHA-256 of the uploaded Iteration 7 baseline was `0738f3c5c6da0f3aa2bb0efd41458042aef7b8f0c112f549a0dd588f4c4c7f39`. A fresh local history begins at `dbaea0e`. The older commits were unavailable.

## What changed on the existing route

- **Nathan Road.** Bay windows, balcony ledges and rails, AC condensers, service pipes, metal shutters, awnings, rooftop tanks, antennae and service rooms give the shop lots depth. Wall tiles, drip stains and floor spacing vary by building. The original shop type and sign artwork remain.
- **Pavements.** Pedestrian rails, bus poles and shelters, boarding areas at selected tram stops, bins, bilingual signs, signals, tactile strips and bamboo scaffolding occupy the existing pavement. Pedestrians use several sizes and colours, with walking and waiting poses, umbrellas and one rolling case.
- **Surface.** Faded lane paint, patched asphalt, stains, drainage covers, studs, kerb joints and variable wetness break up the old mirror effect. Lamp and sign positions drive a baked light map. Directional facade shading and ground occlusion approximate dusk shadows.
- **Harbour and bridge.** A warm horizon, blue cloud layers and receding ridges frame the towers. The ferry, glitter, wake, moored launches and buoys move with game time. The bridge has slimmer stays, collars, bracing, barriers and deck joints.

## Matched capture results

Desktop used 1280 × 800. Mobile used a touch-enabled Chromium viewport of 844 × 390 CSS pixels at device scale factor 3 with 47 px side and 21 px bottom safe areas. The scene buffer was 1055 × 488. Counts sum the WebGL main view and planar reflection pass. The independent 2D HUD is excluded.

| View | V7 triangles | V7 draws | V8 triangles | V8 draws |
| --- | ---: | ---: | ---: | ---: |
| [Nathan Road](screenshots/iteration-8/nathan.jpg) | 91,783 | 44 | 99,613 | 46 |
| [Harbourfront straight](screenshots/iteration-8/harbour.jpg) | 95,235 | 45 | 115,685 | 58 |
| [Bridge](screenshots/iteration-8/bridge.jpg) | 80,931 | 36 | 88,701 | 38 |
| [Street level](screenshots/iteration-8/street.jpg) | 95,709 | 38 | 100,811 | 40 |
| [Ferry](screenshots/iteration-8/ferry.jpg) | 44,761 | 27 | 60,061 | 36 |
| [Mobile Nathan Road](screenshots/iteration-8/m-nathan.jpg) | 94,771 | 48 | 99,083 | 50 |

The captures used an instrumented copy with fixed simulation time, traffic starting positions and camera placement to compare identical views. The street and ferry images use inspection cameras with the HUD hidden. The comparison images are [in the screenshots folder](screenshots/iteration-8/). Test hooks are absent from the playable HTML.

## Frame budget

**The 60 FPS target is unverified on hardware.** The available environment uses two CPU cores and Chromium ANGLE SwiftShader. For a matched workload the test advanced a driving frame and synchronously read back a pixel to force completion, nine times after a warm-up. These are software-rendering throughput measurements at initial resolution. Synchronous readback stalls the pipeline. This method differs from prior animation-frame measurements.

| Viewport | V7 FPS | V8 FPS |
| --- | ---: | ---: |
| Desktop | 0.316 | 0.159 |
| Mobile emulation | 0.522 | 0.506 |

A 60 FPS frame has 16.67 ms for the entire game. Both software runs missed that budget. No physical laptop GPU or iPhone was available. The renderer still adapts resolution. Small street objects skip reflections and use instanced geometry with 26 m spatial cells. Mobile and low-resolution modes inspect a smaller set of nearby cells. Each sign uses the same generated light map. There is no per-sign dynamic light, real-time shadow map or simulated water surface mesh.

## Red-team fixes

1. **Bridge deck and Nathan Road kerbs.** New longitudinal barriers projected into lanes. Swapping the longitudinal and transverse dimensions in the placement helper restored continuous kerbside rails. [Initial](screenshots/iteration-8/review-bridge.jpg) · [Fixed](screenshots/iteration-8/bridge.jpg)
2. **Victoria Harbour.** Near ridges cut off the bottoms of towers. The wave phase also repeated as regular bands. The ridge toes now start beyond the rear tower row, and two travelling noise scales vary the wave phase. [Initial](screenshots/iteration-8/review-ferry.jpg) · [Fixed](screenshots/iteration-8/ferry.jpg)
3. **87X stop and the facade above NIGHT MARKET.** Interpolated surface IDs produced speckling and switched tile variants. The shader now rounds the ID before selecting the tile. [Initial](screenshots/iteration-8/review-street.jpg) · [Fixed](screenshots/iteration-8/street.jpg)

The early review frames document development defects. Their overlay can show the previous capture. Use the matched before and final images for comparison.

## Controls and limits

The road definitions, vehicle block, driving and traffic implementation, sign artwork, system font stacks, HUD, control code and adaptive frame loop were checked against the upload. The corresponding source sections remain byte-identical. With both a keyboard and synthetic multi-touch, 300 simulated frames of gas followed by 12 frames of gas plus right produced the same 57.02 km/h and 3.12° heading in both versions.

At walking distance the people remain angular and their hands can miss props. Upper floors and distant towers repeat. Shadows are static approximations, neon pools stay fixed, and the ferry wake does not interact with other boats. The deck stays level with the unchanged driving surface. Small objects may appear at the detail cutoff, especially on mobile.
