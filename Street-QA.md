# Mong Kok after dark · Iteration 15

[Play on GitHub Pages](https://chau9ho99.github.io/harbour-rush/)

These are WebGL renders. A test harness selects the camera and steps the simulation in memory. It never replaces the scene with a photograph. The two supplied photographs remain private. The comparisons below refer to the warm and cyan light on the small street in the first photograph and the high view along the bus corridor in the second.

The same three cameras are used throughout at 1280 × 800. The first looks along Portland Street at 1.49 m, the second looks down Nathan Road at 9.56 m and the last is the in-game chase camera 2.13 seconds after the start. The player is outside the two observation shots, so its body and headlight pool are hidden together. Geometry counts include the reflection and post passes. Captures use Chromium with SwiftShader and HTTP textures on desktop Auto. These are workload counts, not hardware frame rates.

## Starting point · 82a3a8c

The closed Mong Kok grid, the shop typefaces, the three-neon-colour limit and the controls are the baseline. The biggest visual differences are the uniform light per bay, empty kerbs and clean shapes.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r0-lane.jpg) | 41,635 | 48 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r0-axis.jpg) | 83,028 | 52 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r0-drive.jpg) | 95,587 | 66 | 1280 × 800 |

## 1 · Street lighting and ground

| What stood out in the baseline | Change |
|---|---|
| Nathan Road ended in a black slot above the pavement | Kept large buildings past the short detail cutoff and added warm near-ground haze. |
| The street signs and their walls looked unrelated | Baked a second, height-dependent light field from each board's position and hue. |
| The pools of white light were identical and some glare had no source | Linked glow to existing fixtures, varied LED and sodium output, removed obsolete billboard flares. |
| The reflections looked like rippled mirrors | Used local roughness, aggregate normal, oil, wetness and viewing angle to scatter the reflection. |
| Road paint and asphalt looked new | Added broken repair seams, tar fills, oil marks, worn paint and differential wheel-track wear. |

The street now holds together beyond the first blocks. The shop interiors and the bare kerbs still make the first view look like a model.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r1-lane.jpg) | 46,457 | 47 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r1-axis.jpg) | 87,346 | 53 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r1-drive.jpg) | 100,365 | 65 | 1280 × 800 |
