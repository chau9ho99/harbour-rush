# Nathan Road • Phase 1 driving test

[Drive the prototype](https://chau9ho99.github.io/harbour-rush/prototype.html) · [Original game](https://chau9ho99.github.io/harbour-rush/) · [Feasibility study and source snapshot](../README.md)

Start 113 m north of the crossing, facing south. Hold **W**, **↑** or the right-hand **▲**. Use **A/D** or left/right to steer, **S** or **↓** to brake and reverse, **Space** for the handbrake, **R** to restart. **Look up** (L) tilts the camera to inspect the canopy. **Map** (M) pauses the drive and compares the source geometry with the actual 3D scene from above. Both views are aligned with Nathan Road, with the northbound direction up. Coral marks the driver's position. The teal ring marks the crossing.

[Opening](opening.jpg) · [Approach](approach.jpg) · [Looking up under the deck](under.jpg) · [South of the span](beyond.jpg) · [Portrait](mobile-approach.jpg)

![OSM plan compared with the overhead 3D model](plan.png)

## What the drive proves

The 350 × 400 m playable area has a 65 m scenery margin. The origin is 22.320830° N, 114.169108° E. Local metres come from EPSG:2326, rotated 10.8° with Z positive south along Nathan. The 100 core motor-road segments include 99 with lane counts. Widths are estimates of 3.25 m per through lane on primary and trunk roads, 3.05 m elsewhere, with a 3.6 m minimum road width. The map uses these same inferred widths on the left, with thin strokes indicating the original OSM lines. The right view renders the resulting road surfaces, extruded blocks and elevated deck.

[Footway 750888924](https://www.openstreetmap.org/way/750888924) crosses both carriageways. The projected southbound intersection is within 0.06 m of the requested coordinate. That reflects consistency with OSM, not surveying precision. The teal frames, 6.26 m deck, approximately 5.48 m minimum clearance, rails, roof, stair details and 28 walking figures are authored. The prototype models the covered spine and selected branches, not the entire pedestrian network. Nearby bridge connections, stair landings and pier placement need field verification.

There are 281 building polygons intersecting the core and 500 including the perimeter scenery. Two core heights use explicit metres. Another 207 use floor counts at 3.1 m per storey plus 1.4 m for the taller ground floor. The remaining 72 use the median of seven nearby tagged buildings. Facades, shop names, signal states and road paint are illustrative. Shops use textured fronts, without the game’s deep interiors. The surface is flat. No traffic, rival, interactive junctions or race timing are loaded.

## Implementation and verification

The game page is unchanged. The separate module copies the production 120 Hz vehicle update verbatim, including acceleration, steering, slip, drift and braking. Kerb response is simplified. A 1.04 m inset constrains the car centre and allows sliding along a boundary. There is no body damage, full vehicle collision hull or collision simulation for individual street props.

Static geometry is merged by material and district cell. Three.js frustum culling and a shorter range for shop details avoid drawing the entire district. The procedural texture atlas is shared. The ground shadow mask is generated once, and deck pedestrians use a single instanced draw. Three.js 0.180.0 is served locally under its [MIT licence](../../../prototype/THREE-LICENSE.txt).

| 390 × 844 viewport | Calls | Triangles |
|---|---:|---:|
| 29.1 opening from the previous benchmark | 61 | 115,255 |
| [Prototype opening](phone.jpg) | 20 | 47,251 |
| Approach, 27 m away | 17 | 46,744 |
| [Under the deck with Look up](mobile-under.jpg) | 16 | 46,770 |
| 20 m beyond | 16 | 48,533 |

These are Chromium WebGL submissions for the 3D scene, excluding HTML controls. They do not establish sustained device FPS. This prototype has much less content than a race. Prove a full block with actual shop interiors, buses, market crowds and real phone profiling before committing to the full conversion.

Run from the repository root with Chromium and playwright-core available. The screenshot harness pauses only the animation scheduler in the test response and advances production physics using keyboard and touch input. It verifies the handling function against the game file, straight passes, brakes, steering and GL status. The geometry audit checks the crossing, corridor and primary piers.

```sh
python tools/prototype/audit.py
node tools/prototype/check.cjs /tmp/harbour-prototype
```

## Data and reproduction

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The [adapted district database](../../../prototype/district.json) is available under ODbL 1.0. The [bake script](../../../tools/prototype/bake.py) converts the [pinned 2026-11-13 PBF](https://github.com/srmaper/osm-valhalla-network-analysis/blob/703d777162fdd9a80d1c92235c81e0714fc6e9ad/data/input/hong-kong-261113.osm.pbf) with osmium 4.4.0, pyproj 3.8.0 and Shapely 2.2.0. No OSM server or third-party map API is contacted during play.

```sh
python tools/prototype/bake.py /path/to/hong-kong-261113.osm.pbf
```

Coordinates are local [x,z] in metres. Road records carry the OSM way ID, name, lane count (0 if missing), inferred width and points. Bridges give ID, class, cover flag and points. Buildings give way or relation ID, modelled height, height source, oriented rings and core membership. Pavement and drive contain polygon rings with holes.
