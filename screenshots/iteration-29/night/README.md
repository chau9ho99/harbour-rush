# Cinematic Night · 29.2.0

[Play Harbour Rush](https://chau9ho99.github.io/harbour-rush/) · [Route and driving tests](../../../Circuit-QA.md)

Iteration 28.3 follows the 29.1 footbridge release. The main game keeps its existing course, traffic, shop geometry, artwork and controls.

[Same camera in 29.1](before.jpg) · [Portrait chase camera](phone.jpg) · [Harbour skyline](skyline.jpg)

![Opening grid on Nathan Road](start.jpg)
![Nathan Road on the return leg](neon.jpg)
![Low view of wet asphalt and vehicle lights](wet.jpg)
![Approach to the Mong Kok Road footbridge](approach.jpg)
![Passing below the deck](under.jpg)
![Gate 11 in the keyboard replay](checkpoint.jpg)

## How the lighting works

- Selected signs dim briefly, then give a smaller second pulse. Their IDs set the phase so adjacent brands keep different rhythms. Reduced motion disables the dips. Coloured pools use the sign locations and the existing baked light field. The pools stay steady while the signs in the mirror follow the flicker.
- The asphalt uses the same three planar reflection samples. It preserves brighter reflected colours on smoother patches, breaks them up across seams and reduces the broad white wash from the taxi headlights. Vehicle halos and reflected beams share the existing instanced draws.
- The lower haze carries warmer light below the cooler layers around the upper floors. The sky shader draws a distant ridge and apartment silhouettes in the gaps between modelled buildings. This is an illustrative skyline.
- The road close-up uses a camera 39 cm above the ground. The other street shots use the game cameras. The screenshots come from the renderer with no external lighting edits.

## Reproduction

Run from the repository root with Node, playwright-core and Chromium.

```sh
node tests/gallery-29.cjs captures start neon wet skyline
node tests/footbridge-29.cjs captures
node tests/menu-23.cjs captures phone
```

## Results

| Scene | Draw calls | Triangles |
| --- | ---: | ---: |
| 29.1 portrait opening, 390 × 844 | 61 | 115,255 |
| 29.2 portrait opening, 390 × 844 | 61 | 115,255 |
| 29.2 landscape touch, 844 × 390 | 78 | 172,303 |
| Driver opening, 1152 × 720, both builds | 88 | 200,154 |
| Footbridge approach, 1152 × 720, both builds | 78 | 180,703 |

Three.js submissions in Chromium with software WebGL. The new shader arithmetic has a cost even though the draw counts are unchanged. Physical phone frame times and thermal throttling remain unmeasured.

The 77-vehicle F1 lap finished in 178.3957 s with a 53 m/s peak and zero contacts or footprint overlaps. The [red-light queue](queue.jpg) run measured 2.20 m minimum clearance while both taxis remained stopped. The F1 never fell below its 31 m/s entry speed. Keyboard and touch replays finished 16 gates in 175.5305 s. The keyboard driver registered four impacts and zero rival contacts.

Passed all ten main-game scripts in tests (including selected gallery bookmarks) and both tools/bus regression scripts. The profile script uses its historical comparison build. The 29.1 portrait and bridge baselines above come from [the previous release](../../../Circuit-QA.md), and the driver opening was recaptured from the pre-change index.
