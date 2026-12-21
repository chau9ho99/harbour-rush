# Crown Comfort · HK 1986

The player cab is modelled in Blender. Run from this folder with Blender 4.3 and Cycles enabled.

```sh
python lettering.py
blender -b --factory-startup -t 2 --python-exit-code 1 -P crown.py -- --export --views hero side rear --width 720 --samples 8
```

The first command needs Pillow, Noto Sans CJK Bold and DejaVu Sans Bold. The supplied lettering sheet also works without regenerating it. Use the optional --save argument with an absolute .blend path for an editable scene. The game loads the exported geometry and local lettering inline from index.html. The GLB is a mesh interchange file. Its custom _PAINT and _PART attributes supply the game materials and detachable parts. The Blender scene assigns the physical materials, generates the wheel copies and places the studio lights.

## Round 1 · 25.1.0-crown

Target proportions are those of a long-wheelbase Toyota Crown Comfort, about 4.695 × 1.695 × 1.515 m without projecting trim and taxi equipment. The old 2.78 m axle separation was 10 cm too long. Axles now sit at −1.370 and +1.310 m. The tyres span 632 mm with 55 mm of clearance to the body arc. The silver roof peaks at 1.516 m below the roof light. The studio and game use the same sectional body, inset arch returns, glazing, plate lettering, door legends, meter, driver, seating, mirrors, wheel and light assemblies. The driving physics calibration and chase camera are unchanged. Traffic retains its cheaper distant models.

Known issues in this round include square lamp corners, visible junctions at the ends of the bumpers, simplified window rubbers and a low-detail driver. Flush decal planes and flat side glazing simplify the door curves. The 8-sample CPU renders are visibly grainy. This Blender build has no OpenImageDenoise. The dimensions are modelling targets, not a factory survey.

Outstanding at the round 1 checkpoint were the old global wear shader, local collision zones, baked scratch and dent maps, broken glass, smoke, sparks, headlight failures, bumper displacement and wet-night proof. The next change should isolate each contact and replace the shared wear pattern before adding heavy effects.

## Round 2 · 25.2.0-crown

Run these commands from the repository root with Blender 4.3, Python with Pillow, Node with Playwright Core, and Chromium.

```sh
blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/taxi/bake.py
python tools/taxi/fracture.py
blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/taxi/crown.py -- --views scrape dent --width 960 --samples 24
python tools/taxi/gen25.py 2
node tools/taxi/check25.cjs index.html
```

The build script reads the preserved 24.4 boundary from Git. Run it with the round number from the same checkout. The bake casts Cycles rays from a flat receiver onto 131,072 pressed steel quads. The top of panel-bake.png stores tangent normal X and Y with roughness in blue. The lower half stores exposed steel, worn lacquer and compression. The shader samples these in undeformed cab space. Each collision updates its own front, rear, right or left channel. Only the maximum feeds the HUD. Position and normal buffers are rebuilt from the rest shape on a change. Traffic keeps the unmodified mesh. Rounded lighting variations on the road have no role in determining damage.

The studio tests combine bumper and door scrapes for inspection. Browser captures inject one contact at a time through the same collision handler as gameplay. Tests also approach a stationary traffic car in both directions using the game resolver. The recorded travel is the largest vertex displacement in metres within a region. The close side camera pulls back slightly to keep the whole car in frame.

Repeated hits on one panel share a weighted contact centre. A deep dent can visibly stretch the door strip. The printed taxi legend follows the surface in the game. The studio uses simpler applied lettering. Glass fractures are authored branching lines. The shading and geometry approximate damage without a structural crash simulation. Heavy variants and wet night are next.

## Round 3 · 25.3.0-crown

The front and rear now have separate folding zones. A tagged beam detaches at the impacted end with the front plate and fog lamps still attached. Glass projection uses the rest mesh. Steering and wheel animation remain independent. The driver and passengers are never part of the deformation. The travelling cloud uses up to 9 instanced camera-facing patches on mobile and 16 on desktop. The existing transient impact batch carries up to 25 or 44 hot metal fragments respectively.

The lamp code derives two time-dependent voltages from front damage. Those same values gate the lens, halo, fog lights and road illumination. A hard hit to one corner at 75% can leave one beam working. At 100% front damage both fail after the flicker. The side, rear and undamaged checks leave both headlights working.

```sh
blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/taxi/crown.py -- --views crush --width 1000 --samples 24
python tools/taxi/gen25.py 3
node tools/taxi/check25.cjs index.html
node tools/taxi/capture.cjs index.html /tmp/harbour-review front0 front25 front50 front75 front100 flash100 impact100 side100 rear100 m-chase100
```

The game checks include the six-contact sequence, separate traffic strikes from the front and rear, spark expiry, timing of the headlight flashes and minimum bumper clearance in model space. Screenshots at 164 and 234 milliseconds show the transition. Lighting and sparks are time dependent. The game does not require the gallery or Blender files at run time.

Remaining issues include the overly smooth crushed metal and stretching in the painted crease. The bumper end sags in place without swinging. The lamps and glass keep their original geometry under the fractured surfaces. The studio plume is a Cycles volume while the real-time plume is a small set of overlapping sprites. Smoke can look too soft at some angles. The minimum clearance measurement does not include suspension dive. Wet-night proof and final material polish remain.

## Round 4 · 25.4.0-crown

[Open the comparison gallery](https://chau9ho99.github.io/harbour-rush/docs/taxi-renders/) · [Editable Blender scene](../../docs/taxi-renders/HK-1986.blend) · [Wet set render](../../docs/taxi-renders/wet.png) · [Measurements](../../docs/taxi-renders/r4-metrics.json)

The wet exposure uses Cycles CPU at 1,200 × 720 and 80 samples. It places the car on the game’s asphalt material with variable roughness and shallow puddles, with 1,776 individually modelled drops, practical lamps, kerb and railing geometry, shop cards from the game atlas, separate fill lights and optical glow. This set stays in Blender. The editable file contains the undamaged cab in the studio with the lettering sheet packed. The GLB supplies the three runtime meshes and their custom material and section IDs. Use the Blender file to inspect the paint and lighting.

The final mesh wraps the lens and plastic returns around the corners and adds rolled wheel openings. Its body has 11,052 triangles, the glass has 300 and each wheel has 1,872, or 18,840 for one assembled car before any other game geometry. Four explicit glass section IDs keep contact cracks on the correct side of the pillars. Both rear lamp glows now track the struck end. The door beam, sill and mirror bend further during severe side hits. A new Cycles bake models tapered cuts and chipped islands in the high-poly panel. Historical images in rounds 1–3 document the meshes at those commits.

Run from the repository root with the same dependencies as above. Render the wet set separately, since it replaces the studio lights. Generate the editable file before the studio objects are modified.

```sh
blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/taxi/bake.py
blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/taxi/crown.py -- --export --save "$PWD/docs/taxi-renders/HK-1986.blend" --width 1200 --samples 48
blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/taxi/crown.py -- --views wet --width 1200 --samples 80
python tools/taxi/gen25.py 4
node tools/taxi/check25.cjs index.html
MOBILE=1 node tools/taxi/check25.cjs index.html
node tools/taxi/capture.cjs index.html /tmp/hk-1986 {,m-}{front,side,rear}{0,25,50,75,100} {,m-}{chase0,chase100,impact100,flash100} bonnet100 door100 rside100
python tools/taxi/gallery.py --import-shots /tmp/hk-1986
```

Run the capture command in Bash for brace expansion. Rebuilding the game reads commit 6ae187c, so a shallow clone must include that commit. Use the committed captures to rebuild just the gallery with `python tools/taxi/gallery.py`. The script checks the direction of every impact, the HUD peak, settled light outputs, spark limits, camera match to the 24.4 baseline and WebGL errors. Screenshots use the real game renderer with the clock and the test contact controlled in a separate browser response. The test harness is absent from the deployed game.

[Desktop contact tests](../../docs/taxi-renders/collision-tests.json) and [touch emulation](../../docs/taxi-renders/collision-mobile.json) include impacts through the traffic solver on all four sides. After six rotated contacts, the peak and the four zones must coexist at 100% and [100, 50, 75, 50] respectively. A repair must restore all positions. Opposite front strikes at 75% must extinguish opposite headlights. The test also tracks a full front impact for 48 ticks, measuring the transient burst and lamp recovery after reset.

| Full frame | 24.4 pristine | 25.4 pristine | 25.4 front 100% after spark expiry |
| --- | --- | --- | --- |
| Desktop chase | 77 / 132,147 | 76 / 135,750 | 77 / 135,782 |
| Mobile chase | 55 / 112,559 | 54 / 116,162 | 55 / 116,180 |

Values are draw calls / triangles including mirrored road and post-processing. The 844 × 390 touch viewport renders to a 1,055 × 488 buffer. SwiftShader emulation checks rendering and costs. Physical phone FPS, thermal behaviour and GPU memory remain unmeasured.

Remaining defects include simplified pillars, driver and lighting housings, a visible seam where the bumper returns meet the wings and some crunchy highlights on the wheel vents. The bonnet and boot have a recognisable repeated fold shape. The door legend stretches in a deep crease. Repeated strikes on one side share one weighted centre. The detached bumper end stays at its displaced position, the glass is a cracked continuous surface, and steam uses camera-facing patches. The next useful validation is a sustained physical-phone drive, followed by a pass over how the bumper clears the asphalt under full suspension travel.

## 25.4.1 · GLB interoperability

Run the build command with `python tools/taxi/gen25.py 4.1` for the patched build. The model now uses aligned section IDs, normalized 16-bit UVs and vertex colours. The game explicitly decodes the atlas coordinates. The Khronos validation report in [mesh-check.json](../../docs/taxi-renders/mesh-check.json) shows zero errors and warnings. Three informational UV notices remain because the game applies the trim texture at runtime. To regenerate the downloadable gallery with the corresponding screenshots, pass `--pack` to gallery.py. The paired 25.4.1 renders and the editable model are in the [ZIP](../../downloads/Harbour-Rush-25.4.1-taxi.zip).
