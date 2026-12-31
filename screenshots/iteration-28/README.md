# Mong Kok traffic · 28.2.0-traffic

[Play Harbour Rush](https://chau9ho99.github.io/harbour-rush/) · [Starting grid](desktop.jpg) · [Phone](phone.jpg)

The circuit has 77 traffic vehicles. Six minibuses carry a red roof and seven carry a green roof. Both use the existing detailed minibus model at close range. The 11 double-deckers, 31 cars, seven panel vans, eight box trucks and seven courier motorcycles share the same car-following simulation. Each new model uses its own length and width for collision checks and passing decisions.

| View | What to look for |
| --- | --- |
| [Nathan Road on green](green.jpg) | The vehicle signals, yellow stripes and stop bars |
| [Pedestrian phase](walk.jpg) | The same view as people cross in both directions |
| [Minibus bay](bay.jpg) | A red-top minibus pulling in beside the queue |
| [Minibuses](fleet.jpg) | Roof colours and relative vehicle sizes |
| [Delivery vehicles](delivery.jpg) | Courier scooter, panel van and box truck |

The crossing and bay pictures use fixed inspection cameras in the running game. The last two pictures use a staged vehicle arrangement for comparing models. The driving captures use the normal game camera.

## Signal operation

Three crossings on Nathan Road and one on Sai Yeung Choi Street South have timed controls. After amber, vehicles already committed can clear the crossing before the walk phase begins. People wait at the opposite kerb before crossing back on a later cycle. The F1 observes the same lights as the other vehicles. The player retains control of braking. Other junctions still use the existing priority rules.

## Reproducing the checks

From the repository root with Chromium and Playwright Core installed, run the following commands. The browser tests instrument an in-memory copy of the page.

```sh
node tests/traffic-28.cjs captures/traffic
node tests/rival-27.cjs
node tests/menu-23.cjs captures/menu desktop touch phone
node tests/census24.cjs
node tests/street-life-28.cjs
node tools/bus/traffic-test.cjs index.html captures/stops.json 100
node tools/bus/bridge-test.cjs index.html captures/bridge.json
node tests/verify-17.cjs captures/race
CAPTURE=captures/profile node tests/profile-17.cjs
```

The rival check steps through a full lap at 120 Hz with the player's taxi at the grid. It tests overlap using track distance, lateral separation and the local lane scale. Separate tests place stationary vehicles in one lane and across all four lanes. The traffic test checks crossing occupancy, signal changes, departures from red lights and minibus docking over two simulated minutes.

## Opening frame comparison

Chromium rendered the same controlled start in both builds. The car, camera, rival position and race time matched within each pair. Counts cover WebGL work in one frame, including the reflection pass. Mobile runs use touch and viewport emulation on the software renderer. They do not measure device FPS.

| View | Draw calls 28.1 → 28.2 | Triangles 28.1 → 28.2 | Triangle change |
| --- | ---: | ---: | ---: |
| [Portrait](phone.jpg) | 55 → 58 | 113,503 → 114,491 | +0.87% |
| [Landscape](touch.jpg) | 72 → 75 | 173,883 → 175,135 | +0.72% |
| [Desktop](desktop.jpg) | 83 → 86 | 172,620 → 175,488 | +1.66% |

## Race and crossing results

The standalone F1 completed 4,166 m in 152.86 s at a peak of 49 m/s with zero measured traffic overlaps. The keyboard and touch replays each finished in 144.86 s. The F1 reached 4,082.90 m at the player's finish with zero traffic overlaps in both replays. This second check catches a queue that could previously strand the rival on Sai Yeung Choi Street South when the player arrived from behind.

In the 120-second race simulation, 11 vehicles stopped for signals and all 11 moved away. Five minibuses came to rest at the kerb. All four crossings cycled through green, amber, red, walk and clearance. The test samples walk-phase vehicle occupancy at 20 Hz.
