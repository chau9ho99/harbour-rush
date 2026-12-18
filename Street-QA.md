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

## 2 · Storefronts and kitchens

| What stood out after round 1 | Change |
|---|---|
| Every shop displayed the same coloured bars | Mapped 12 new interior textures to individual businesses, including food, clothing and electronics. |
| The street-facing glass looked opaque and flush | Recessed the windows behind actual rails, metal thresholds, door tracks and projecting lintels. Added angle-dependent reflection and edge occlusion. |
| The ground signs stretched the lettering to fit | Set narrower lettering, original shop emblems, smaller English subtitles, varied fascia heights and occasional shuttered bays. |
| The same three neon boards repeated at even heights | Used eight inscriptions, three accent colours, steel edge frames and diagonal stays. Moved lamp arms away from the lettering. |
| The food stand had a flat brown back wall and an orange wash | Added a cooked-food bay behind a stainless counter, cooler work lights, lanterns and a darker awning. |

The first photograph has irregular interiors, small specular highlights and dark gaps. The new windows bring some of that contrast to the street. The back of each shop is still a textured surface, so perspective at a shallow angle is approximate.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r2-lane.jpg) | 59,241 | 47 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r2-axis.jpg) | 98,172 | 53 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r2-drive.jpg) | 114,827 | 65 | 1280 × 800 |
| [Kitchen](screenshots/iteration-15/r2-shops.jpg) | 75,103 | 53 | 1280 × 800 |
| [Pavement](screenshots/iteration-15/r2-pavement.jpg) | 71,316 | 47 | 1280 × 800 |

## 3 · Upper floors and building services

| What stood out after round 2 | Change |
|---|---|
| Amber rectangles stood in for flats | Randomized 16 window finishes, curtain types, glass, shadows, mixed fluorescent and tungsten interiors. |
| Flat wall colour made entire blocks read as one material | Mixed the existing concrete scan with runoff, grout, weathering, staining and wall-specific tint. |
| Air conditioners floated or repeated at fixed intervals | Added individual brackets, coolant lines, fins, contact grime and rust drips aligned to the units. |
| Balconies and wires were missing from the sightline | Added projecting bays, clothes on balconies, drain pipes and sagging wire runs above the shops. |
| The roofline and commercial towers had a uniform grid | Added rooftop plant, tanks and aerials, grouped office lighting and tinted glass reflections. |

The first trial also exposed sparkling metal door frames. Fractional interpolation between material indices selected the shop image on scattered pixels. The revised half-integer cutoffs remove those speckles. Compared with the references the extra depth reads best at oblique angles, but the pavements and road edges remain bare.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r3-lane.jpg) | 61,339 | 48 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r3-axis.jpg) | 97,212 | 54 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r3-drive.jpg) | 113,729 | 66 | 1280 × 800 |
| [Street level](screenshots/iteration-15/r3-arch.jpg) | 88,571 | 53 | 1280 × 800 |
| [Pavement](screenshots/iteration-15/r3-pavement.jpg) | 70,562 | 48 | 1280 × 800 |
