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
