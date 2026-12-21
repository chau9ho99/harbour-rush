# Nathan Road · Iteration 26

The deployable file stays at the repository root. Run `python3 tools/bus/build.py 1` from a checkout with commit `e24fa9c` available to replay round one. This takes the previous release of the single-file game as input. The PNG ships with the sources. To redraw it, run `python3 tools/bus/paint.py` with Pillow, Noto Sans CJK Bold and DejaVu Sans Condensed Bold installed.

## R1 · Driver-facing road markings

Three 27.44 m bays are centred at z = −121.10 and −308.70 on the northbound side, and −49.50 on the southbound side. The white bars, yellow lines, worn road lettering and lane arrows share the asphalt pass. The shader samples a single mask in local driver coordinates. No new road mesh or transparent overlay is required. Markings approximate the supplied references in the existing night scene. They do not constitute a survey of prescribed bus lane hours or an exact traffic order.

[Game frames](../../screenshots/iteration-26/) include the first chase camera and street-level review views. The measured counts are single WebGL frames. The landscape mobile run uses Chromium touch and viewport emulation on the same software renderer. It cannot establish phone FPS. Existing stops and the old bridge remain visible in round one.

To repeat example captures, install playwright-core and Chromium. From the repository root run `node tools/bus/capture.cjs index.html frames carLane bayHigh south north chase m-chase`. Set CHROMIUM to select an executable and W=1230 to reproduce the desktop viewport. The capture harness substitutes a manual frame step for the animation loop in the browser response only. The shipped page contains no review camera API.

## R2 · Three stopping services

Run `python3 tools/bus/build.py 2` to include the road markings and stops. The 1536 × 1024 WebP produced by `boards.py` supplies both sides of the flags, shelter displays, timetables, and the vehicle LED panels in one shared draw. The red and yellow A21 calls at bay A and a southbound bus at B. A separate service covers C north of the race turn. The existing night lighting and wet road are retained. These are game routes with illustrative times and stops, not a passenger travel guide.

From the root run `node tools/bus/traffic-test.cjs index.html timings.json 100`. This runs the traffic controller for 100 simulated seconds at 120 Hz, holding the player at the grid. It checks the inward movement, zero-speed dwell, return to the running lane, body corner clearance on the approach, the north loop turnaround and reset. The crossing logic is approximate. The minimum calculated side clearance excludes the mirrors. Other traffic can delay a call. Doors stay closed and the waiting people do not board. Bus routes are compressed to fit the game's streets and not all services on each plate are simulated.

To reproduce the three same-camera game frames use `W=1220 node tools/bus/capture.cjs index.html frames arrival_5 arrival_10 arrival_18`. The suffix in each filename gives elapsed traffic time in seconds. The bus transforms come from the game simulation.

## R3 · Mong Kok Road footbridge and taxi rank

Use `python3 tools/bus/build.py 3` for all three rounds. Go straight past Argyle Street in Free Roam and stay in the middle lane. This is on the Nathan Road approach to Mong Kok Road. The racing line turns away earlier. The deck and the split flights use the street batches. Glass and the split escalator use separate meshes. The 39 people on the bridge and stairs reuse the pedestrian batches. The queue shares the game's traffic cab and reflection passes.

Run both `node tools/bus/traffic-test.cjs index.html timings.json 100` and `node tools/bus/bridge-test.cjs index.html bridge.json` from the game root. The north service stays in the outer lane beside the rank. Thirteen test runs accelerate from rest at x = −5.36, z = −293 in Free Roam at different service times. A separate contact check drives directly into the tail of the queue. The pedestrian path sample covers 150 seconds. These are simulation tests, not phone benchmarks. The evidence gallery has the raw measurements and the review cameras. For example, use `W=1060 H=1060 node tools/bus/capture.cjs index.html images nathan stairsRef` for the two square views, and `W=1180 node tools/bus/capture.cjs index.html images drive_2.8 m-drive_2.8` for the chase cameras.

The bridge is an interpretation of the street photograph in the game's condensed night district. Stairs and deck have separate walking loops. Foot placement on individual steps is approximate. The rank is stationary, cabs share a traffic mesh and plate, and there is no boarding or taxi dispatch animation. The shelters and bridge are visual scenery for a driving game. The player cannot get out of the taxi.
