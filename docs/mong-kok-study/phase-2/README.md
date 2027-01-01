# Nathan Road • Phase 2 street detail

[Drive the prototype](https://chau9ho99.github.io/harbour-rush/prototype.html) · [Play the main game](https://chau9ho99.github.io/harbour-rush/) · [Phase 1 controls and geometry](../prototype/README.md)

Hold **W** or **▲** to drive south to the covered crossing. **L** or **Look up** gives a better view of the deck. The drive starts 113 m before Mong Kok Road.

![Opening view looking south on Nathan Road](opening.jpg)
![Pavement view into recessed retail bays](shops.jpg)
![Traffic and passengers at a Nathan Road stop](buses.jpg)
![Approach to the overhead walkway](approach.jpg)
![Looking up beneath the deck](under.jpg)

[After the crossing](beyond.jpg) · [Pedestrians](crowd.jpg) · [East frontage](east.jpg) · [Portrait start](phone.jpg) · [Portrait approach](mobile-approach.jpg) · [Portrait crossing](mobile-under.jpg)

The opening and bridge sequence use the driving camera. The pavement and traffic close-ups use fixed inspection cameras in the same scene. All images come from the local Chromium test.

## Accuracy and scope

[© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL. See the [source snapshot and licence notes](../README.md). The shop arrays in [frontage.js](../../../prototype/frontage.js) record local southward metres, lettering indices and OSM node IDs. Tenants are fitted to available bays. Unmatched units use representative brands or generic signs. Sign lettering is redrawn with Noto CJK HK. Shop fit-outs, logos, tenant order and occupancy have not been verified against current street photographs.

Nathan Road has cutaway bays 3.65–4.76 m deep, display counters, jambs and ceiling lighting. Existing game textures supply shelf and window detail. Selected blocks with missing height tags have manually estimated floor counts. Setbacks, service balconies, rooftop plant and condensers are illustrative. Side streets retain simpler scenery.

Two traffic streams share six vehicle designs across 24 moving vehicles. The KMB buses pause for four seconds at selected stops. There is no boarding or cross-street traffic simulation. Five stop groups have 35 waiting passengers. Another 87 pedestrians follow pavement loops, with 28 on the bridge. Vehicles share geometry by type. Walkers are instanced and distant details are culled. Block shadows are projected once and the road sheen is a material effect.

## Verification

Run from the repository root with the Phase 1 dependencies.

- `python tools/prototype/audit.py` checks the crossing and road clearance.
- `node tools/prototype/traffic.mjs` exercises two 120-second traffic scenarios at 120 Hz. Minimum same-stream clearance was 2.77 m with the player stationary both outside and inside a stream.
- `node tools/prototype/check.cjs /tmp/prototype` checks keyboard and touch driving, steering, braking, reset, map, bridge passes and WebGL errors. It also saves the views and logs Three.js render counters.
- `python tools/prototype/lettering.py` regenerates the sign sheet with Pillow and the Debian Noto CJK fonts.

### Portrait rendering with traffic and crowds enabled

| 390 × 844 Chromium viewport | Draw calls | Triangles |
| --- | ---: | ---: |
| Opening | 36 | 80,501 |
| Approach | 29 | 66,025 |
| Under the span, looking up | 30 | 66,832 |
| South of the bridge | 30 | 71,360 |
| Main game reference | 61 | ~115,000 |

These are sampled frame counts from Three.js on Chromium with SwiftShader. They do not measure device frame rate, thermal load or texture memory. Check a mid-range handset before expanding beyond the next block.
