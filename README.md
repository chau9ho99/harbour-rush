# 旺角飛車 · Harbour Rush

**29.7.0-wayfinding** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Fife Street, wayfinding and full clearance audit](screenshots/iteration-29/wayfinding/)

**29.6.0-langham** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Langham Place before and after](screenshots/iteration-29/langham/)

**29.5.0-landmarks** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Langham Place, Sneakers Street and Goldfish Street](screenshots/iteration-29/landmarks/)

**29.4.0-argyle** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Argyle Street and Tung Choi Street comparisons](screenshots/iteration-29/argyle/)

**29.3.0-ladies-market** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Tung Choi Street gallery and checks](screenshots/iteration-29/market/)

**29.2.0-cinematic-night** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Night gallery and verification](screenshots/iteration-29/night/)

**29.1.0-footbridge** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Route, screenshots and lap checks](Circuit-QA.md)

**28.2.0-traffic** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Street traffic, screenshots and test notes](screenshots/iteration-28/)

**Iteration 26.3.0-nathan** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Nathan Road gallery](https://chau9ho99.github.io/harbour-rush/screenshots/iteration-26/) · [Bus tools and test notes](tools/bus/)

**Iteration 25.4.1-crown** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Taxi renders and game captures](https://chau9ho99.github.io/harbour-rush/docs/taxi-renders/) · [Blender tools and notes](tools/taxi/)

[Download the taxi gallery and editable model](downloads/Harbour-Rush-25.4.1-taxi.zip) · [Compare all impact stages](docs/taxi-renders/#stages) · [Wet-night Cycles study](docs/taxi-renders/wet.png) · [Editable cab](docs/taxi-renders/HK-1986.blend) · [Render counts and build hash](docs/taxi-renders/r4-metrics.json)

**Iteration 24.4** · [Play](https://chau9ho99.github.io/harbour-rush/) · [Desktop](screenshots/iteration-24/r4-land.jpg) · [Portrait](screenshots/iteration-24/r4-phone.jpg) · [Countdown](screenshots/iteration-24/r4-reference.jpg) · [View comparison](screenshots/iteration-24/r4-comparison.jpg)

Choose **開始比賽** to start the countdown, or **Free Roam** to explore Mong Kok. On a keyboard, Enter starts the countdown and F opens free roam. The opening scene uses a live view of Nathan Road and Argyle Street. Enable reduced motion in your system settings to hold the camera still.

[See the Christmas harbour drive, shop windows, station and pedestrian close-ups](https://chau9ho99.github.io/harbour-rush/screenshots/iteration-24/). Each round includes the first countdown view without the HUD, the dimensions of the render buffer, draw calls and triangle counts. The left-hand comparison is a measured sketch of the supplied photo. You can also compare your original image in the browser without uploading it.

## Earlier releases

**Iteration 22.4** · [Play on GitHub Pages](https://chau9ho99.github.io/harbour-rush/) · [Opening](screenshots/iteration-22/r4-tall.jpg) · [Men Wah](screenshots/iteration-22/r4-menwah.jpg) · [Brand audit](audit/iteration-22/brand-audit.csv) · [Locations](audit/iteration-22/sign-locations.csv)

Start on Nathan Road, south of Argyle Street. The opening camera looks up at the curved, triangular-painted corner from street level. Start the race to swing down behind the taxi. The race keeps the eight checkpoints and the harbour crossing.

The shop register covers both sides of the road and upper signs. The Hong Kong streets are compressed and the businesses come from different eras. [Counting rules and tests](tools/streets22/README.md) · [Segments](audit/iteration-22/street-audit.csv)

**Iteration 20.5 archive** · [Play on GitHub Pages](https://chau9ho99.github.io/harbour-rush/) · [Street review](street-review.html) · [Game and assets](downloads/Harbour-Rush-20.5.zip)

Build `20.5.0-street-fixes` separates the finish screen from driving controls and adds depth to shop windows and corner signs. The sign work from Iteration 20 is partial. Painted faces are canvas approximations. Some storefronts still share flat interiors, and the mix of branches and periods is illustrative.

[Sai Yeung Choi Street South](screenshots/iteration-20.5/shops.jpg) · [Nathan Road](screenshots/iteration-20.5/banks.jpg) · [Fa Yuen Street](screenshots/iteration-20.5/shoes.jpg)

**Iteration 19 archive** · [Play on GitHub Pages](https://chau9ho99.github.io/harbour-rush/) · [Game and assets](downloads/Harbour-Rush-19.zip) · [Screenshot pack](downloads/Harbour-Rush-19-screenshots.zip)

Build `19.0.0-shopfronts` pairs named businesses with their window displays. Look for the jewellery cases and bank counters along Nathan Road, pharmacy shelves on Sai Yeung Choi Street South, illuminated aquariums on Tung Choi Street and trainer displays on Fa Yuen Street. Street name plates have a 1.2 m face centred at 2.5 m above the road. The tourist arms use separate bilingual panels.

[Ground shops](screenshots/iteration-19/sai-yeung-choi.jpg) · [Jewellery and banks](screenshots/iteration-19/nathan.jpg) · [Sneaker Street](screenshots/iteration-19/sneakers.jpg) · [Plate scale](screenshots/iteration-19/street-plate.jpg) · [More views](screenshots/iteration-19)

The storefronts mix eras and use text-only names. Their placement follows the game's street themes. Shops recur, some window displays use flat images, and locations are approximate. Soy and Dundas are signed destinations on this course.

**Iteration 18 archive** · [Game and assets](downloads/Harbour-Rush-18.zip) · [Screenshot pack](downloads/Harbour-Rush-18-screenshots.zip)

Look up at the Nelson Street corner on Sai Yeung Choi Street South for the dim sum billboard, then drive north past the tourist signs, pawnshop and 新之城 tower. Tung Choi Street has another run of projecting lightboxes. Nathan Road keeps the open racing sightline. The shop names are typeset for atmosphere. The layouts, placements and food illustration are original and the shops do not represent a current directory.

[Sign canyon](screenshots/iteration-18/canyon.jpg) · [Tower](screenshots/iteration-18/tower.jpg) · [Billboard](screenshots/iteration-18/billboard.jpg) · [Nathan Road](screenshots/iteration-18/nathan.jpg) · [All views](screenshots/iteration-18)

Build `18.0.0-sign-canyon` uses one embedded 3072² WebP atlas and six spatially culled sign batches. The atlas is 732,392 bytes before base64 and takes about 48 MiB with mipmaps when decoded to RGBA8 on the GPU. Neon spill is baked. The signs share faces across blocks and some are partly obscured from street level.

**Iteration 17 archive** · [Compare the six landmarks](https://chau9ho99.github.io/harbour-rush/street-review.html) · [Race tests and rendering measurements](Street-QA.md#iteration-17-final-checks)

[Download the game and assets](https://chau9ho99.github.io/harbour-rush/downloads/Harbour-Rush-17.zip) · [Download the final screenshots](https://chau9ho99.github.io/harbour-rush/downloads/Harbour-Rush-17-screenshots.zip) · [File list and checksums](downloads/FILES.txt)

[Route](screenshots/iteration-17/r15-map.jpg) · [Street](screenshots/iteration-17/r15-axis.jpg) · [Harbour](screenshots/iteration-17/r15-quay.jpg) · [Bridge](screenshots/iteration-17/r15-crossing.jpg) · [Two fingers](screenshots/iteration-17/r15-two-finger.jpg) · [Finish](screenshots/iteration-17/r15-finish.jpg)

Race a red taxi against an open-wheel rival in the rain. One lap is **5.30 km** with **16 checkpoints including the finish**. Allow about three minutes for a competitive run. The new course has its own split times and best lap.

From Nathan Road (彌敦道) turn east onto Argyle Street (亞皆老街), south down Fa Yuen Street (花園街), west along Nelson Street (奶路臣街) and south through the Ladies’ Market on Tung Choi Street (通菜街). Cross Shantung Street and take Soy Street (豉油街) east. Follow Yim Po Fong Street (染布房街) to Waterloo Road (窩打老道), then turn west on Dundas Street (登打士街).

Take Sai Yeung Choi Street South (西洋菜南街) north across Soy, Shantung, Nelson and Argyle. Turn left onto Mong Kok Road (旺角道). Only then does the race leave the street grid for West Kowloon, the harbour climb, bridge and South Pier. The finish is back on Nathan Road. Press **M** for the [numbered map](screenshots/iteration-29/circuit/map.jpg).

## Mong Kok course

[Langham Place 朗豪坊](screenshots/iteration-17/r15-langham.jpg) · [Argyle Centre 旺角中心](screenshots/iteration-17/r15-argyle.jpg) · [Sincere Podium 先達廣場](screenshots/iteration-17/r15-sincere.jpg) · [CTMA Centre 兆萬中心](screenshots/iteration-17/r15-ctma.jpg) · [Goldfish Street 金魚街](screenshots/iteration-17/r15-fish.jpg) · [Sneaker Street 波鞋街](screenshots/iteration-17/r15-shoes.jpg) · [Ladies’ Market](screenshots/iteration-15/r6-ladies.jpg)

The signage spans different years. These shop names are typeset in the game’s own fonts, with no copied logos or affiliation. Locations are approximate. The directions include places outside the playable grid.

Street order and approximate centreline offsets are based on [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), used under the Open Database License. The simplified grid in `index.html` is available under the same licence. The grid is rotated to align Nathan Road with the screen. Street widths, turn radii, station exits and building lots are approximations. The model covers selected blocks and omits minor roads. [Mong Kok street photographs](https://en.wikipedia.org/wiki/Mong_Kok) informed the scene. The game contains no copied photographs.

The closed course combines real and historical places. The timed route opens a lane through the shopping street. The south block of Sai Yeung Choi now carries traffic in both modes, with walkers on the pavements. The harbour links and return are imagined. They bring the [Iteration 9 waterfront](https://github.com/chau9ho99/harbour-rush/tree/0d7359f) into this course with its ferry, wake, skyline and twin cable towers. Street directions, vehicle access and bridge positions differ from real life.

[Previous chase camera](screenshots/iteration-14/before.jpg) · [Same camera in Mong Kok](screenshots/iteration-14/chase.jpg) · [Fa Yuen Street](screenshots/iteration-14/fa-yuen.jpg) · [Portland Street](screenshots/iteration-14/portland.jpg)

Save **index.html** and open it with a WebGL 2 browser. The game includes Three.js and its MIT licence, generates geometry and textures locally and synthesizes sound with Web Audio. The offline build includes two open-licence font subsets. Serve the folder over HTTP or HTTPS for the optional scanned surfaces and lighting. If iPhone Files shows a document preview, open the HTML as a web page in Safari. Turn the phone sideways for the driving controls.

## Driving

Hold **W** or **↑** through the countdown, steer with **A/D** or **←/→**, and brake or reverse with **S** or **↓**. Hold **Space** to break rear grip, release it and counter-steer to straighten. **R** resets and repairs, **C** changes camera and **F** switches to free roam. **Enter** restarts, **M** opens the map, **V** toggles sound, **P** pauses and **T** toggles touch controls. Backtick shows the frame counters.

On a touchscreen, tap **Tap to race**, then hold **Gas** with one thumb and steer with the other. **Brake / R** brakes and reverses. Hold **Drift** to slide. Pause to enable automatic throttle. Tap **Race again** at the finish.

Beat the rival through all checkpoints. The last checkpoint is the finish. A negative split means you are ahead of your best single lap. Times persist in this browser when local storage is available.

## Verifying this build

The build identifier is in the `harbour-rush-build` meta tag in `index.html`. Archived measurements below are from Iteration 17. The checks in [tests/](tests/) run in Chromium and instrument an in-memory copy. The game itself never loads the tests.

With Node 20 or later, a full Git checkout, Chromium and Playwright Core, run these from the repository root. Set `CHROMIUM_PATH` to the Chromium binary if it is outside `/usr/bin/chromium`. The measurements here used Node 24 and Playwright Core 1.62.1.

```sh
npm install --no-save --no-package-lock playwright-core@1.62.1
node tests/circuit-29.cjs
node tests/rival-27.cjs
node tests/traffic-28.cjs
node tests/street-life-28.cjs
node tests/census24.cjs
node tools/bus/traffic-test.cjs index.html /tmp/stops.json
node tools/bus/bridge-test.cjs index.html /tmp/footbridge.json
node tests/menu-23.cjs /tmp/menu
node tests/gallery-29.cjs /tmp/gallery
BENCH=5 node tests/verify-17.cjs
node tests/profile-17.cjs --landmarks
```

The [input check](tests/iteration-17.json) includes a keyboard-controlled lap, a browser multitouch event sequence and a second lap using synthetic touch pointers. The [WebGL comparison](tests/profile-17.json) records bytes passed to `bufferSubData` after warm-up. The test controller knows the centreline, uses digital inputs and can still hit traffic. Run times are simulation times. Software WebGL timings do not predict phone or laptop GPU performance.

## About this build

This is a procedural Three.js demo built iteratively with AI. Development started with the uploaded Iteration 7 HTML. This local history starts with that file. The [scene QA notes](Scene-QA.md) cover measurements, compromises and the [verification images](screenshots/iteration-8/). The game can run with `index.html` alone. It uses the optional `assets/` directory for the full appearance.

## Rendering assets

The original shop, residential, market and display texture sheets in `assets/shop-bays.webp`, `assets/windows.webp`, `assets/stock.webp` and `assets/places.webp` were generated with AI for this build. They are materials for the recessed windows. The screenshots are direct WebGL captures. No supplied reference photo is bundled. These materials load after the first game frame, and the local procedural bays work without a network.

The four optional sheets and seven scan files total 2,970,514 bytes. The sculpted letters use [Noto Sans CJK HK and Noto Serif CJK HK](https://github.com/notofonts/noto-cjk) under the SIL Open Font License.

## Earlier builds

### Nathan Road at night

Iteration 9 sets the race at night. Look for the red Skyloom Air billboard and seven lightboxes above the double-decker queue. The extra traffic leaves the inner outbound lane open at the start. The original traffic can still merge, so watch for indicators and brake lights.

See the [night verification notes](Night-QA.md) for frame counts, scripted runs and limitations.

[Street-level view](screenshots/iteration-9/street.jpg) · [Chase](screenshots/iteration-9/chase.jpg) · [Harbour](screenshots/iteration-9/harbour.jpg) · [Mobile](screenshots/iteration-9/mobile.jpg)

## Iteration 12

Press **G** or open **Pause → FX** on a touchscreen to switch between Auto, High and Eco. Auto skips multi-scale bloom on phones. Eco skips the post-processing chain. The game retains the adaptive resolution limit in every mode.

The HTML embeds two OFL font subsets, Blender vehicle meshes and all rendering code. The offline build needs no external font, model or image requests. [See the typography comparison, build details and performance measurements](Realism-QA.md).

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
