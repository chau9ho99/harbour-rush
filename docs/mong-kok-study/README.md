# Harbour Rush • Can real Mong Kok replace the grid?

**Yes, with a hand-tuned driving surface.** Use OpenStreetMap for block shapes, street alignment, parks and the pedestrian network. Keep an authored layer for kerbs, turning radii, collision boundaries, signs, shop interiors and racing lines. Start by proving the Nathan Road crossing at full scale. The biggest unknown is whether a bus and a passing racer actually fit between the shopfronts.

This feasibility study compares against [29.1.0-footbridge](../../Circuit-QA.md) at `3ea08b8`. The playable map, build and handling are unchanged. All new distances below come from the downloaded map. Timing and rendering budgets are estimates.

[Open the full-resolution plan](plan.png) • North is up. The orange course runs from gate 16 towards gate 1. Darker buildings have a height or floor count. Road strokes indicate class, not measured width.

![Mong Kok street and building plan with the proposed closed circuit, 16 checkpoints, parks, pedestrian bridges and a Nathan Road detail](plan.png)

## What the extract contains

I used a **1,288 m east–west × 1,772 m north–south** window, about **2.282 km²**. WGS84 bounds in west, south, east, north order are `114.1640, 22.3130, 114.1765, 22.3290`. This includes the market blocks, stretches west to Tong Mi and Ferry, reaches Waterloo on the east and includes Boundary Street, Flower Market Road and part of Fa Hui Park to the north. Argyle–Dundas alone would omit the covered Nathan Road crossing and most of the fast return.

I downloaded the [Hong Kong OSM PBF at a pinned revision](https://github.com/srmaper/osm-valhalla-network-analysis/blob/703d777162fdd9a80d1c92235c81e0714fc6e9ad/data/input/hong-kong-261113.osm.pbf) from a public mirror after the direct OSM and Geofabrik endpoints were unavailable. Its replication timestamp is **2026-11-13 21:22:20 UTC**. It is a snapshot. Refresh and compare it before production.

| Layer | Measured in the window | Design consequence |
|---|---|---|
| Motor-road geometry | 1,092 ways, 60.12 km clipped centreline, including 234 service ways | Counts include parallel carriageways, links and pieces split at junctions. They are not unique streets. |
| Width and lanes | **0** ways with `width` or `est_width`. 829 with `lanes` (75.9%). 36 with `maxspeed`. | Infer a starting envelope from lanes, then verify kerbs. A speed tag is not a width. |
| Direction | 885 explicit `oneway=yes`, 36 explicit `no`, 171 unspecified | Resolve class defaults, restrictions and junctions separately for ambient traffic. |
| Buildings | 2,656 footprint features including 16 relations. 90 with `height`, 1,531 with `building:levels`, 81 with both | **1,540 (58.0%)** have either tag, **1,116 (42.0%)** have neither. There are also 362 building-part features, one of which is also tagged as a building. Avoid double extrusion. |
| Race corridor | 1,489 footprints within 100 m of the line, 983 with height or levels (66.0%) | Review the other 506 near the player first. Tagged levels have a district median of 8, with 10th and 90th percentiles of 3 and 22. |
| Pedestrian bridges | 131 ways totalling 3.46 km, including 30 stair ways. 72 marked covered (2.04 km), 126 with a layer | These are segments of connected structures. Of the covered ways, 54 are not steps. Absence of a cover tag is inconclusive. |
| Parks | 20 `leisure=park` polygons covering 9.25 ha in the window | Includes Fa Hui Park, Cherry Street Park, Mong Kok Road Playground and Sai Yee Street Garden. A park polygon alone does not locate trees or fences. |

**The decisive crossing exists.** [Covered footway 750888924](https://www.openstreetmap.org/way/750888924) is tagged `bridge=yes`, `covered=yes`, `layer=1`. It crosses both sides of Nathan Road beside Mong Kok Road. The proposed southbound lane follows [way 980143698](https://www.openstreetmap.org/way/980143698), tagged primary, one-way, three lanes. Their projected intersection is near **22.320830° N, 114.169108° E**. The road stays at ground level. This is a different approach from the existing westbound game pass. No route way reports `maxheight`. Layer 1 establishes vertical order, not clearance, roof profile, paint colour or pier positions.

## Proposed closed circuit

Start facing west at Nathan × Argyle. Distances follow OSM nodes, measured horizontally in Hong Kong 1980 Grid metres before corner smoothing. Each row ends at the named junction. A dash means continue without a checkpoint. The final column counts metres against explicit one-way directions. Zero does not certify a legal turn.

| Follow | To | Leg m | Total m | Gate | Reverse m |
|---|---|---:|---:|---:|---:|
| Argyle Street W | Shanghai Street | 135.8 | 135.8 | 1 | 0 |
| Shanghai Street N | Bute Street | 305.2 | 441.0 | 2 | 305.2 |
| Bute Street W | Tong Mi Road | 197.8 | 638.9 | 3 | 197.8 |
| Tong Mi Road S | Ferry Street at Nelson | 417.8 | 1,056.6 | – | 0 |
| Ferry Street S | Shantung Street | 92.3 | 1,148.9 | 4 | 0 |
| Shantung Street E | Shanghai Street | 203.7 | 1,352.6 | 5 | 203.7 |
| Shanghai Street S | Hamilton Street | 333.2 | 1,685.8 | 6 | 0 |
| Hamilton Street E | Nathan Road | 134.4 | 1,820.2 | – | 0 |
| Nathan Road N | Dundas Street | 89.7 | 1,909.9 | 7 | 89.7 |
| Dundas Street E | Waterloo Road | 335.9 | 2,245.7 | 8 | 248.1 |
| Waterloo Road NE | Yim Po Fong Street | 106.9 | 2,352.6 | – | 0 |
| Yim Po Fong Street N | Argyle Street | 385.0 | 2,737.6 | 9 | 50.3 |
| Argyle Street W | Fa Yuen Street | 161.0 | 2,898.7 | – | 0 |
| Fa Yuen Street S | Soy Street | 306.6 | 3,205.2 | 10 | 0 |
| Soy Street W | Sai Yeung Choi Street South | 115.1 | 3,320.4 | – | 115.1 |
| Sai Yeung Choi Street South N, including a 9.5 m west jog on Argyle | Fife Street | 428.2 | 3,748.6 | 11 | 217.1 |
| Fife Street E | Tung Choi Street | 58.6 | 3,807.2 | – | 0 |
| Tung Choi Street N | Bute Street | 199.2 | 4,006.4 | 12 | 68.7 |
| Bute Street E | Sai Yee Street | 114.1 | 4,120.5 | – | 114.1 |
| Sai Yee Street N past Flower Market Road | Boundary Street | 468.4 | 4,588.9 | 13 | 0 |
| Boundary Street W | Nathan Road | 241.5 | 4,830.4 | 14 | 241.5 |
| Nathan Road S | **Under the covered span at Mong Kok Road** | 638.5 | 5,468.9 | 15 | 0 |
| Nathan Road S | Argyle Street finish | 171.3 | **5,640.2** | 16 | 0 |

The candidate uses 103 ways and 322 consecutive graph edges. Every join shares a node. The line is closed and simple with no repeated intermediate node or retraced edge. Other covered crossings occur earlier, including on Tung Choi. Gate 15 identifies the specific Nathan Road span. The southern Ladies’ Market segment of Tung Choi is mapped as pedestrian. Keep it visible down the side streets and use northern Tung Choi for driving.

**Race-only restrictions matter.** 1,851.4 m (32.8%) runs against an explicit one-way. The course assumes road closures and temporary traffic management, including on Boundary Street. Block conflicting entries, divert ambient vehicles on those blocks and preserve normal one-ways in free roam. Do not spawn opposing traffic inside a closed lane. Check medians, turn restrictions, barriers, bus sweep and emergency exits by hand. The graph check establishes connectivity, not physical driveability or a public-road itinerary.

## Scale and pace

Keep **one world unit per metre** in all three axes. The current race is 5,405 m in 178.396 s. The raw candidate is 4.3% longer. Rounding turns could bring it to **5.50–5.53 km**. A simple clear-road model gives **183–185 s**. A reasonable first acceptance band with traffic is 180–200 s. These are planning numbers. There is no playable or simulated new-map F1 lap yet.

For that estimate I grouped Tong Mi into one straight and approximated the 21 direction changes, including the finish turn, as quarter circles of 12–16 m radius. Each replaces two tangent lengths with a quarter circumference. Starting from rest, integrate straights every 0.01 s with acceleration `13.6 − 0.081v`, cap 53 m/s and brake to `sqrt(9.85r)` using `v² ≤ 9.85r + 28 × remaining metres`. Add arc time at that speed. The method ignores real turn angles, obstacles, small bends and lane offsets. At 96% horizontal spacing the same estimate is 178–180 s and 5.27–5.31 km. Prefer full scale and adjust the route first. Compressing the whole city also squeezes pavements and turning pockets.

- **Widths.** For a starting cross-section, use 3.0–3.25 m per through lane, 3.25–3.5 m on bus corridors. The three-lane Nathan approach would get 9.75–10.5 m of traffic space on this carriageway alone. Fit parking, kerbs and footpaths separately against surveyed or licensed references. Preserve at least a 2 m provisional walking strip where possible. Flag conflicts rather than moving facades automatically. Only 217 m of the course lacks lane counts, but **888 m is tagged one lane**. Restrict passing there and place overtaking pockets on wider approaches.
- **Heights.** Parse metres and units. Use valid `height` first, then levels × 3.1 m with a 4.5 m retail ground floor replacing the first storey where appropriate. Eight mixed-use levels give about 26.2 m. Fill missing values from same-block buildings of similar use, then district medians, and mark every estimate. Check podiums, `min_height`, roof parts and landmarks manually. Keep eye height, cars, doors, signs and bridge clearance at human scale.

## How it would fit the game

1. **Bake offline.** Resolve OSM relations, snap only true shared junctions, preserve layers and keep stable source IDs. Convert to local X east, Z south, Y up. Quantize positions to 5 cm, store shared vertices and delta-coded rings by 80–100 m tile. Package compact arrays into `index.html` at build time. Keep the existing single-file runtime and texture assets. No live OSM, tile or routing requests during play. Benchmark decoding, peak heap and startup on a phone.
2. **Build the road and race line separately.** Form lane offsets, intersection polygons, stop lines and swept collision corridors. Fit tangent arcs between straights for the existing `fn`, `Ht`, `Pt` and `lane14` model. Index `Bs` by nearby cells and weight route progress to avoid snapping to a parallel street. Replace hard-coded street indices, islands, repair locations and `junction16` conflicts. Regenerate `splits16`, `trace16`, HUD distances and gate normals from the same final line. Version personal bests separately.
3. **Extrude blocks in Three.js.** Clean rings, retain courtyards and triangulate roofs offline. Emit indexed `BufferGeometry` with two triangles per wall edge, no hidden floors. Merge by tile and shader, use facade atlases and instance repeated windows, air conditioners and railings. Within 45 m, replace ground-floor walls with existing 3D shop bays. Between 45 and 180 m use flat lit facades. Beyond that, fade to simplified silhouettes. Cull before submitting, and cap visible tile batches. Reuse the existing wet-road lighting rather than adding another full scene pass.
4. **Keep local identity.** Match street-facing facade segments to pavements and attach existing bilingual shop names via a curated table. Preserve deep interiors behind the glazing. Reject projecting boards that invade bus clearance, crossings or sightlines. OSM cannot recover actual typography, merchandise or tenancy. Map park edges to low-cost planting and seat clusters. Reuse the teal columns, yellow rails and deck walkers along the mapped bridge paths. Connect stairs to ground paths with explicit level transitions. Check column footprints and at least the current 5.48 m design clearance against the 4.34 m bus before accepting the model.
5. **Use separate movement networks.** Place walkers along usable footpaths, crossings and decks, queue passengers in kerb bays and route ambient vehicles by lane in left-hand traffic. Use local signal groups and stop reservations. Replace fixed global dodging offsets in `Fy` and `Oy` with feasible passing intervals for each cross-section. Keep the player controls and F1 tuning. Racers should respond to actual obstructions, ambient traffic to lights. Test blocked red queues, pedestrians, turns and intersecting lane paths using oriented vehicle footprints at 120 Hz. Keep gates ordered even when a real side road offers a shorter link.

### Rendering budget

The measured 29.1 portrait opening at 390 × 844 is **61 calls / 115,255 triangles**. It is one view. The current 1152 × 720 bridge approach already submits 78 calls / 180,703 triangles, so compare identical devices, views and conditions.

| Portrait scenario | Calls per frame | Triangles per frame |
|---|---:|---:|
| Existing opening, measured | 61 | 115,255 |
| Proposed normal street, target | 62–72 | 115k–135k |
| Proposed dense crossing, provisional ceiling | 80 | 155k |

The 2,656 complete intersecting footprints have 26,630 ring vertices. Bare walls plus roofs cost about **74,596 triangles** across the whole area using `3 × vertices − 2 + 2 × holes` per polygon. One mesh per footprint could introduce thousands of submissions. Sampling every 50 m around the lap, a 180 m radius includes a median 179 buildings and maximum 325, about 4,680 and 7,168 shell triangles respectively before frustum culling. This excludes parts, street detail, vegetation and moving objects.

For a first budget, retire the old blocks in the same view. Allow 6–10 opaque tile submissions plus 2–4 extra batches for nearby facade, bridge and planting detail. Reserve roughly 5–8k shell triangles and up to 12k extra for close detail against today's total before crediting removed geometry. Use a shared atlas, impostors for distant pedestrians and a cap on transparent surfaces. Measure worst-case turns, full signal queues and wet-night overdraw on an actual midrange phone. Require a sustained 30 fps minimum target (95th percentile frame time ≤33.3 ms after warmup), no tile-loading stalls and no regression in input response. Calls and triangles alone cannot predict that result.

## Risks, trade-offs and staged effort

The main cost is turning map lines into fair corners, especially at the 59 m Fife link, the offset Argyle junction and around medians. Map age, inconsistent tagging, imported podiums, missing clearance measurements and vendor-specific textures all call for human review. Real blocks leave less room for four-wide dodges, and buildings can hide upcoming turns. The proposed local circuit **loses the fictional Harbour Bridge climb, South Pier and waterfront straight**. Keep 29.1 as a selectable legacy course during development. A real harbour extension requires a separate footprint and pace study.

| Round | Deliverable and decision | Estimate |
|---|---|---:|
| 1 | Offline extract and a roughly 350 × 400 m greybox centred on Nathan × Mong Kok Road, extending south through Argyle and east to the market streets. Check kerbs, footage references, sightlines, bus clearance and bridge supports. Stop if the road needs major block distortion. | 2–3 days |
| 2 | Dress that district with 3D shops, bridge pedestrians and a working queue. Compare driver views, memory, cold load and phone frame times against 29.1. Decide whether to proceed. | 3–5 days |
| 3 | Bake the full street graph and course. Inspect all contraflow closures, smooth corners, eliminate shortcut projections and test all 16 gates in both input modes. | 3–5 days |
| 4 | Integrate left-hand traffic, stops, crossings, parks, crowds and variable-width rival passing. Run multiple traffic seeds and starting signal phases. Require zero rival overlaps and no invalid repairs or skipped checkpoints. | 4–7 days |
| 5 | Curate landmark heights, bilingual frontage and market detail. Profile low-end and midrange devices, validate data notices, finish and restart, then decide on release. | 3–5 days |

Allow **15–25 developer-days** for a first playable conversion by one developer familiar with the game, excluding field surveys and rights clearance. I recommend starting with rounds 1–2. No migration work is included in this study.

## Audit trail and rights

**© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)**. Source data is available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Keep attribution on the image and clearly visible near the in-game map, with a link to copyright and licence information and an accessible offline equivalent. Treat a publicly distributed adapted map database separately from game code and artwork. Offer the ODbL database or a compliant machine-readable change set and instructions to recipients when required, including when publishing works from a derivative database. Provide an unrestricted download alongside any packed runtime copy. Check [OSMF attribution guidance](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines) before release. Separately clear shop artwork, imagery, survey data and any external height layers. This study publishes a rendered map and measurements, with no raw extract bundled.

**Reproduction.** Source SHA-256 `ca3ed60dedaccbd87cf703b13d560719ed76a665a59d623b9e3566680564e7d0`. Assemble closed ways and multipolygons with libosmium, transform WGS84 to EPSG:2326 with PROJ, intersect with the projected window and clip lengths and park areas. Count shared ways once per OSM ID, with relations and ways in separate namespaces. Include non-area motorway, trunk, primary, secondary, tertiary and link classes, residential, unclassified, living street and service. Exclude footways from the car graph. For bridge counts use footway, pedestrian, path or steps with a `bridge` tag other than `no`. Use non-`no` building features for shells. Heights and levels are tag presence, not survey validation.

For the closed-event distance calculation, connect consecutive nodes of each road way in an undirected graph, retaining way direction for the reverse audit. Join these successive OSM node IDs by minimum projected edge length, including the intermediate Tong Mi anchor. Measure the final overhead crossing by geometric intersection, without connecting roads to the upper deck.

```text
308473424 → 308473191 → 332251254 → 332251094 → 332243003 → 332252247
→ 308473183 → 1151084845 → 1636685663 → 308473419 → 1151084896
→ 1636641367 → 1162875766 → 804107241 → 332253329 → 6705233167
→ 1168183751 → 1168183674 → 332251257 → 275945763 → 6610136594
→ 1152803593 → 308473424
```
