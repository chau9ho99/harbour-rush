# Harbour Rush

[Iterations 15–16 · Rendering comparisons and performance](Street-QA.md)

[Play Harbour Rush](https://chau9ho99.github.io/harbour-rush/) · [Nathan Road](screenshots/iteration-14/nathan.jpg) · [Sai Yeung Choi Street South](screenshots/iteration-14/sai-yeung-choi.jpg) · [Tung Choi Street](screenshots/iteration-14/tung-choi.jpg) · [Mobile](screenshots/iteration-14/mobile.jpg)

Race a red taxi north on Nathan Road, turn right onto Argyle Street, then right onto Tung Choi Street. Turn right at Shantung Street and return to Nathan Road. The yellow route is about 626 metres long. The first two checkpoints are at the Argyle turns. The finish is just north of Shantung Street. Free roam opens the roads beyond the race, including Portland Street and Fa Yuen Street.

## Mong Kok course

[Langham Place and Newport Theatre](screenshots/iteration-15/r6-names.jpg) · [Ladies’ Market](screenshots/iteration-15/r6-ladies.jpg) · [Argyle Centre](screenshots/iteration-15/r6-centre.jpg)

The signage spans different years. These shop names are typeset in the game’s own fonts, with no copied logos or affiliation. Locations are approximate. The directions include places outside the playable grid.

Street order and approximate centreline offsets are based on [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), used under the Open Database License. The simplified grid in index.html is available under the same licence. The grid is rotated to align Nathan Road with the screen. Street widths, turn radii, station exits and building lots are approximations. The model covers selected blocks and omits minor roads. [Mong Kok street photographs](https://en.wikipedia.org/wiki/Mong_Kok) informed the scene. The game contains no copied photographs.

This is a closed course with real and historical Mong Kok names, historical pedestrianisation on Sai Yeung Choi Street South and race traffic through the market. Traffic directions and vehicle access differ from real streets. The earlier waterfront course is available in the [previous version](https://github.com/chau9ho99/harbour-rush/tree/ff297a9).

[Previous chase camera](screenshots/iteration-14/before.jpg) · [Same camera in Mong Kok](screenshots/iteration-14/chase.jpg) · [Fa Yuen Street](screenshots/iteration-14/fa-yuen.jpg) · [Portland Street](screenshots/iteration-14/portland.jpg)

Save **index.html** and open it with a WebGL 2 browser. The game includes Three.js and its MIT licence, generates geometry and textures locally and synthesizes sound with Web Audio. The offline build includes two open-licence font subsets. Serve the folder over HTTP or HTTPS for the optional scanned surfaces and lighting. If iPhone Files shows a document preview, open the HTML as a web page in Safari. Turn the phone sideways for the driving controls.

## Driving

Hold **W** or **↑** through the countdown, steer with **A/D** or **←/→**, and brake or reverse with **S** or **↓**. Hold **Space** to break rear grip, release it and counter-steer to straighten. **R** resets and repairs, **C** changes camera and **F** switches to free roam. **Enter** restarts, **M** opens the map, **V** toggles sound, **P** pauses and **T** toggles touch controls. Backtick shows the frame counters.

On a touchscreen, tap **Tap to race**, then hold **Gas** with one thumb and steer with the other. **Brake / R** brakes and reverses. Hold **Drift** to slide. Pause to enable automatic throttle. Tap **Race again** at the finish.

Beat the rival through all checkpoints. The last checkpoint is the finish. A negative split means you are ahead of your best single lap. Times persist in this browser when local storage is available.

## About this build

This is a procedural Three.js demo built iteratively with AI. Development started with the uploaded Iteration 7 HTML. This local history starts with that file. The [scene QA notes](Scene-QA.md) cover measurements, compromises and the [verification images](screenshots/iteration-8/). The game only needs index.html.

## Rendering assets

The original shop, residential and market texture sheets in `assets/shop-bays.webp`, `assets/windows.webp` and `assets/stock.webp` were generated with AI for this build. They are materials for the recessed windows. The screenshots are direct WebGL captures. No supplied reference photo is bundled. These materials load after the first game frame, and the local procedural bays work without a network.

## Earlier builds

### Nathan Road at night

Iteration 9 sets the race at night. Look for the red Skyloom Air billboard and seven lightboxes above the double-decker queue. The extra traffic leaves the inner outbound lane open at the start. The original traffic can still merge, so watch for indicators and brake lights.

See the [night verification notes](Night-QA.md) for frame counts, scripted runs and limitations.

[Street-level view](screenshots/iteration-9/street.jpg) · [Chase](screenshots/iteration-9/chase.jpg) · [Harbour](screenshots/iteration-9/harbour.jpg) · [Mobile](screenshots/iteration-9/mobile.jpg)

## Iteration 12

Press **G** or open **Pause → FX** on a touchscreen to switch between Auto, High and Eco. Auto skips multi-scale bloom on phones. Eco skips the post-processing chain. The game retains the adaptive resolution limit in every mode.

The HTML embeds two OFL font subsets, Blender vehicle meshes and all rendering code. No external font, model or image requests are needed. [See the typography comparison, build details and performance measurements](Realism-QA.md).

## Iteration 13

[Before](screenshots/iteration-13/before.jpg) · [After](screenshots/iteration-13/after.jpg) · [Chase](screenshots/iteration-13/chase.jpg) · [Mobile](screenshots/iteration-13/mobile.jpg)

For the full build, serve index.html and assets/ together. The game schedules the optional files after rendering its first frame. Auto and High share the same scans. Eco and local file URLs use the original generated materials. Failed requests leave the corresponding procedural surface in place.

The seven scan files derive from [Poly Haven CC0](https://polyhaven.com/license) assets. Downloaded from the Poly Haven files API with a project User-Agent and verified against its MD5 values.

| Source | Processing | Lazy bytes |
|---|---|---:|
| [Clean Asphalt](https://polyhaven.com/a/clean_asphalt) | 1K diffuse, OpenGL normal and roughness converted to WebP | 425,276 |
| [Concrete Block Wall](https://polyhaven.com/a/concrete_block_wall) | 1K diffuse, OpenGL normal and roughness converted to WebP | 564,930 |
| [Modern Buildings Night](https://polyhaven.com/a/modern_buildings_night) | 1K HDR reduced in linear light to 512 × 256, raw interleaved RGBE | 524,288 |

The three maps per surface use two texture units after packing roughness into normal alpha. The environment is prefiltered once with PMREM. The existing wet-road mirror, local shop lights and reflection camera remain active. The static panorama approximates a city at night and does not precisely reproduce moving traffic or the local signs. The first texture upload and PMREM conversion may briefly affect frame time.
