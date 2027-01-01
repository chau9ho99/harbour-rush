# Mong Kok circuit

[Play on GitHub Pages](https://chau9ho99.github.io/harbour-rush/) · [Numbered route](screenshots/iteration-29/footbridge/map.jpg)

## 29.1.0-footbridge

The first nine gates follow the 29.0 route below. Continue north through Argyle, turn right into Fife Street (gate 10), left up the northern block of Tung Choi Street and left onto Mong Kok Road. Drive west **under the covered footbridge** at gate 11, about 2,057 m into the lap, just before crossing Nathan Road. The remaining turns follow the same West Kowloon, harbourfront, Harbour Bridge, South Pier and Nathan Road return. The road under the pedestrian deck is at ground level. The later Harbour Bridge is the elevated driving section.

The new course measures 5,405.375 m in plan, or 5,405.972 m following the elevation profile. It uses a separate personal-best key. The new span is an artistic interpretation of Mong Kok's covered walkways. Its 28 m deck connects to the existing eastern landing. The teal piers stand on the pavements, with a flat canopy, white railings, yellow handrails and 17 additional pedestrians above the road.

[Approach](screenshots/iteration-29/footbridge/approach.jpg) · [Passing under](screenshots/iteration-29/footbridge/under.jpg) · [Checkpoint 11 in the keyboard replay](screenshots/iteration-29/footbridge/checkpoint.png) · [Red-light queue](screenshots/iteration-29/footbridge/queue.jpg)

Run `node tests/footbridge-29.cjs captures` to reproduce these views. The red-light exercise places two taxis at the stop line and starts the rival 95 m from the crossing at 31 m/s. The actual traffic controller and rival then run at 120 Hz. The test checks that the taxis stay stopped while the F1 steers clear and passes through before the light changes. The full 77-vehicle race in `node tests/rival-27.cjs` runs independently from the starting grid.

The solo rival finished in 178.3957 s with zero track-space contacts and zero overlapping world-space vehicle footprints. The keyboard and touch drivers both finished in 175.5305 s. The player test driver now targets 52 m/s on clear straights and 32 m/s on broad curves. Only the test inputs changed for the player. The rival has a fixed 53 m/s ceiling, up from 49 m/s. Ambient traffic still responds to the lights. The rival uses its vehicle clearance checks instead of the traffic signal speed limit.

In the portrait opening view, the previous and new builds both submitted 61 WebGL draw calls, with 115,191 and 115,255 triangles respectively. The 1152 × 720 approach capture submitted 78 calls and 180,703 triangles. These are Chromium submissions, not measurements of phone FPS.

## 29.0.0-circuit

The 28.2 race turned south at Tung Choi, west at Shantung and north at Sai Yeung Choi. It crossed Nelson without driving along it. Fa Yuen was available in free roam. Soy and Dundas were destinations on signs.

I checked the junctions against the [Hong Kong Streets Timeline centreline dataset](https://github.com/cswbrian/street-naming-map/blob/main/public/data/hk-streets.geojson) and the existing [OpenStreetMap](https://www.openstreetmap.org/copyright) grid. The game keeps the existing northern blocks. In the local coordinate frame, the origin of the street survey is Nathan and Argyle at about 114.16935° E, 22.31933° N. That junction is at (0, −191) in the game. The check rotates the bearings by about 10.8° to align Nathan with the vertical map axis. Positive X runs east and positive Z runs south.

| Junction | Approx. reference X, Z in metres | Game X, Z |
| --- | ---: | ---: |
| Nathan × Argyle | 0, −191 | 0, −191 |
| Argyle × Fa Yuen | 182, −193 | 179, −191 |
| Fa Yuen × Nelson | 181, −82 | 179, −85 |
| Nelson × Tung Choi | 122, −80 | 120, −85 |
| Tung Choi × Soy | 122, 119 | 120, 119 |
| Soy × Yim Po Fong | 403, 119 | 403, 119 |
| Yim Po Fong × Waterloo | 415, 197 | 415, 197 |
| Waterloo × Dundas | 354, 257 | 354, 257 |
| Dundas × Sai Yeung Choi South | 65, 257 | 60, 257 |
| Sai Yeung Choi South × Mong Kok Road | 65, −362 | 60, −363 |

This is a closed racing course. Shop locations, lane widths, traffic directions and the market opening are artistic choices. The short bend in Soy at Sai Yee is straightened. Yim Po Fong and Waterloo retain the diagonal connections on the east. Kwong Wa would cut off both streets and is excluded. The waterfront, cable-stayed bridge and return to Nathan are fictional. The model has no GPS navigation or claim of road legality.

### Race order

The distance is the centreline in plan metres, from the grid to the same line on Nathan Road. Times below are interpolated at the gate from a 120 Hz rival run starting 5.8 m ahead of the player's grid slot. The simulation advances to the first tick at or after the finish.

| Gate | Approach | Distance (m) | F1 elapsed (s) |
| ---: | --- | ---: | ---: |
| 1 | Right onto Argyle, east past Sai Yeung Choi and Tung Choi | 124.99 | 7.1821 |
| 2 | Right down Fa Yuen | 258.08 | 16.0222 |
| 3 | Right onto Nelson | 334.42 | 26.2828 |
| 4 | Left down Tung Choi through the Ladies’ Market, across Shantung | 451.65 | 32.3881 |
| 5 | Left onto Soy, east past Fa Yuen | 698.84 | 41.7299 |
| 6 | Right onto Yim Po Fong | 876.33 | 49.0955 |
| 7 | Bear right on Waterloo, southwest | 957.57 | 53.6267 |
| 8 | Right onto Dundas, west | 1,142.09 | 60.6228 |
| 9 | Right up Sai Yeung Choi Street South, across Soy | 1,461.33 | 75.6325 |
| 10 | Continue north across Shantung, Nelson and Argyle | 1,803.33 | 82.9605 |
| 11 | Left onto Mong Kok Road, west across Nathan | 2,047.32 | 92.4925 |
| 12 | Right onto the West Kowloon link | 2,281.79 | 100.8857 |
| 13 | Right onto the harbourfront, then up the ramp | 2,899.38 | 116.9022 |
| 14 | Right onto Harbour Bridge, south | 3,890.48 | 140.5190 |
| 15 | Right onto South Pier, west down the ramp | 4,532.58 | 157.0128 |
| 16 | Right up Nathan to the original grid line | 5,295.68 | 176.7535 |

[Market](screenshots/iteration-29/circuit/market.jpg) · [Soy](screenshots/iteration-29/circuit/soy.jpg) · [Soy in the keyboard replay](screenshots/iteration-29/circuit/drive.jpg) · [Waterloo](screenshots/iteration-29/circuit/waterloo.jpg) · [Bridge](screenshots/iteration-29/circuit/deck.jpg)

The gallery uses fixed driver positions for comparisons. The keyboard replay uses normal driving inputs. Both render the game in Chromium with SwiftShader. This renderer is useful for inspecting the submitted geometry and checking the shaders. Its frame time does not predict performance on a phone.

### Course checks

* The loop measures 5,295.676 m in plan or 5,296.273 m along the inclined deck. The 252 m approach and exit have a maximum 6.67% grade. The deck rises 11.2 m. Elevation affects scenery, vehicle pose, cameras and reflections. The player driving model still uses horizontal distance, with unchanged acceleration, steering, slip and braking.
* All 31 joins match in position and heading. The quarter-metre sweep took 21,183 samples. The circuit test checks ordered gates, both branches at Argyle, four invalid jumps, repair and the ramp profile. Free roam uses the additional road surfaces too.
* The F1 passed all 16 gates. Its clock reached 176.758 s on the first completed tick. Across 77 vehicles, both the along-course overlap test and the world-space oriented rectangle test recorded zero overlaps. Maximum station step was 0.4084 m. The rival also passed the stopped and blocked lane tests for each vehicle size.
* During the 120-second signal test 9 vehicles stopped at lights, 8 restarted within the sample and 3 minibuses completed a stop at the kerb. All four crossings ran all five phases. The footbridge clearance, local service, bus stops and queues passed their checks.
* The south block of Sai Yeung Choi uses two pavement circuits for its former pedestrian-only section. The walking test sampled 432,897 positions on 32 circuits. Its minimum pedestrian separation was 1.19 m and the minimum umbrella gap was 0.13 m.
* [Phone opening](screenshots/iteration-29/circuit/phone.jpg) measured 61 calls and 115,191 triangles, compared to 58 and 114,491 on the same 390 × 844 CSS pixel preset in 28.2. [Keyboard finish](screenshots/iteration-29/circuit/finish.jpg) shows the two-column split history. Calls and triangles include the reflection and main scene passes. The HUD and postprocessing are separate.
* The keyboard and touch pilots each reached all 16 gates in 176.4666 s with identical splits. The finish panel truncates to 02:56.46. Each recorded four player impacts and zero F1 traffic overlaps. The test driver uses normal controls, a speed cap of 49 m/s and braking targets derived from turn radii. The original 160 s rival time limit was for the shorter course. The 5.30 km regression limit is 200 s, slightly faster per kilometre. The stopped-vehicle and lane-change limits are unchanged.
