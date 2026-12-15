# Harbour Rush · Night verification

Iteration 9 builds on local revision `4641513`. The only file needed to play is **index.html** (709,600 bytes). Three.js, procedural models, canvas artwork, lighting, audio synthesis, touch controls and keyboard input all run within the page. The supplied photograph informed composition and exposure. It is absent from the file.

## What changed

The east frontage of the starting straight now has a deep arcade, seven floors of repeating arches, a curtain wall, a stack of seven lightboxes and a 53 m fictional Skyloom Air campaign. The letterforms still use the game's system font stacks. A black sky, faint horizon haze, warm sodium pools, cool shop light and local glare replace the dusk transition. The taxi projects two beams into the road shader. Nearby traffic projects light on the pavement and appears in the existing reflection pass.

Street traffic increased from 32 to 71 vehicles across the circuit. The additional 8 buses and 31 sedans start in fixed queues or farther along the loop. They move and maintain gaps under the existing car-following rules. The new vehicles stay out of the inner outbound lane at the start, while the original traffic retains its lane changes. Some of the new sedans use private liveries on the existing taxi meshes. The road layout and dimensions are unchanged.

## Frames and render cost

| Capture | WebGL buffer | Triangles | Draw calls |
| --- | ---: | ---: | ---: |
| [Street-level queue](screenshots/iteration-9/street.jpg) | 1024 × 1280 | 152,263 | 64 |
| [Nathan Road chase](screenshots/iteration-9/chase.jpg) | 1280 × 800 | 143,469 | 60 |
| [Victoria Harbour](screenshots/iteration-9/harbour.jpg) | 1280 × 800 | 92,101 | 55 |
| [Mobile landscape](screenshots/iteration-9/mobile.jpg) | 1055 × 488 | 118,745 | 55 |

The counts sum Three.js renderer counters for the main and planar reflection cameras. They exclude the separate 2D HUD. These are specific frames at the initial resolution. Counts vary with traffic position, distance and camera direction.

Headless Chromium ran the chase camera with throttle held through the countdown to 2.13 seconds of race time. The mobile capture used 844 × 390 CSS pixels, device scale 3, 47 px side insets and 21 px bottom inset. The street-level portrait uses an inspection camera 1.37 m above the road at the initial queue with the HUD hidden. The harbour shot uses a fixed camera beside the taxi and a staged race position to show the ferry, skyline, road and headlights. The capture harness ran in memory and is absent from index.html. All four images are compressed browser screenshots.

## Red-team review

[Early review](screenshots/iteration-9/review-street.jpg) · [Final re-capture](screenshots/iteration-9/street.jpg)

The portrait was reframed between the first review and the final pass. These three issues were visible together in the queue.

1. **Nearest taxi, bottom centre.** Black slab glass and a featureless nose gave away the distance model. A camera-distance selector now reuses the detailed taxi body, glass and rolling wheels on the nearest cabs. Private paint on selected sedans breaks up the repeated red roofs.
2. **Double-deckers beneath the lightboxes.** Matching blinds, bright identical heads and stacked window strips looked like a single printed surface. The second service uses a separate 39A LED blind. The two decks have different passenger distributions, darker lower saloons and offset front views. Nearby buses retain the existing detailed frames.
3. **Above the lead bus.** A lamp flared across the directory, a repeated directory appeared behind it and the sky had little sodium glow. The competing fitting and duplicate signs were removed. Cantilever lamps now throw orange pools over the road. The airline's large 24 is visible from the low camera.

## Race and controls

A scripted driver used the game's steering, throttle and brake inputs at 120 simulation steps per second. Three speed limits tested whether the race could be won or lost. The 50 m/s run finished first in 70.60 s with zero damage. The rival won at 75.15 s and 79.31 s against the 40 and 29 m/s drivers. No traffic-to-traffic overlaps were detected by a lane-distance check sampled at 20 Hz during these runs. Other player paths and timing can still produce collisions.

A separate smoke test loaded the unmodified HTML into Chromium, rendered the start screen and paused without script errors or external requests. The test browser blocks direct file URLs, so this used the HTML contents.

Keyboard W and touch Gas each reached 52.24 km/h after 300 simulated frames including the countdown. After 12 further frames holding throttle and right together, both produced 57.02 km/h and a 3.12° heading change. Mobile used Chromium touch events at two simultaneous button coordinates.

The vehicle construction, player driving and collision functions, rival controller and HUD/input code were checked against Iteration 8. The wheel detail selector now uses the existing lighter bus wheels. Traffic placement, queue behaviour, scene lighting and material presentation changed.

## Frame budget

**The measured runs missed 60 FPS.** A 60 FPS game has 16.67 ms per frame. This two-core cloud environment used Chromium ANGLE SwiftShader for CPU rendering. Throughput was **0.144 FPS** at 1280 × 800 and **0.299 FPS** at 1055 × 488 with mobile emulation. Each result measures five frames after warm-up at the starting resolution. A synchronous WebGL pixel readback forced completion and stalled the pipeline every frame. Physical laptop GPU and iPhone frame rates remain unverified.

The renderer caps initial scene resolution at 1.25 times CSS resolution per axis and limits pixel count to roughly 0.9 megapixels on touch devices and 1.85 megapixels on desktop. Sustained slow frames reduce resolution. The planar reflection buffer scales from 41% to 33% per axis at low detail. Detailed traffic sedans are limited to two on desktop and one on touch or reduced resolution. Distant buses share one instanced batch. Distant traffic and architectural trim are excluded from the road reflection pass.

## Where the photo is still ahead

- The real queue has more vehicle families and less regular spacing. The game preserves a passing lane. The densest queue is at the opening and disperses as the vehicles move.
- The glass uses a generated passenger layer. Heads do not move independently or show correct parallax. Some route numbers, signs and fictional plates repeat.
- Road beams do not cast moving shadows on people or buildings. Glare uses depth-tested sprites. Lamp spill is baked into a generated map. Wet reflections lose detail in the low-resolution second pass.
- The facade is cleaner and more regular than a real commercial block. Repeated window bays and changes of model detail are visible up close, particularly on mobile.
