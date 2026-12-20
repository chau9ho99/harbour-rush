# Iteration 8 decisions

- Start local history from the exact uploaded Iteration 7 HTML because the old Git bundle was unavailable.
- Preserve the existing road coordinates, vehicle definitions, physics, controls, shop sign artwork and type stacks.
- Use a separate seeded generator for scene variations so they consume no randomness from the existing game.
- Reuse the existing shop lot boundaries for facade bays, air conditioners, balconies, awnings, shutters, weathering and roof installations.
- Batch small street objects with instanced boxes and planes, query nearby 26 m cells and use a smaller neighbourhood on mobile.
- Keep small facade and street fittings out of the planar reflection pass to reduce duplicate work.
- Bake sign spill and lamp falloff at their world positions into a generated map instead of adding a light per fixture.
- Use directional facade shading and static occlusion for depth without a dynamic shadow-map pass.
- Build mountain slopes from layered geometry behind the entire skyline and use a warm horizon under a cool dusk sky.
- Animate the ferry, wake, water normals, moored boats, pedestrian movement and buoy flashes with the existing game clock.
- Keep the bus stop display and street signs on the built-in system font stacks with Traditional Chinese and English labels.
- Test matched views against the uploaded HTML and distinguish the software renderer from the hardware performance target.

# Iteration 9 decisions

- Use the reference for light, height relationships and traffic spacing. All artwork is generated locally and the photograph is absent from the game.
- Fix the time at night with minimal horizon haze, bright arcade soffits, dark glass and a repeating arch facade on five existing Nathan Road lots.
- Use the existing fonts for a fictional airline campaign, stacked directory signs and a second bus service.
- Keep player, rival and bus geometry. Draw illuminated cabins in glass materials and vary commercial and private sedan liveries on the existing geometry.
- Seed an additional 39 vehicles at reset. Keep the new queues out of the inside outbound lane and retain the existing controller for following distances.
- Pool camera-facing glows and road light cones, project the player beams in road coordinates and reuse the planar reflection pass.
- Limit close traffic cab detail to two on desktop and one on touch or reduced resolution. Use existing lighter wheel geometry on the buses.
- Batch distant bus bodies and omit distant vehicle reflections and high facade trim from the road reflection budget.
- Retain the original route, driving, rival, type stacks, adaptive resolution and input. Test desktop keyboard and emulated multitouch separately.
- Commit only to local history and keep the game playable from one HTML file.

# Iteration 10 decisions

- Build the 16-seat 63V green minibus in Blender 4.3 with bpy, rounded panels, a raked cabin and original canvas artwork for the fictional Bayleaf Transit service to Jade Tide Bay.
- Embed the complete 430,788-byte GLB in index.html, using quantized normals and removing unused UV channels to reduce transfer size.
- Share one body batch and one glass batch across nearby minibuses and use the existing traffic proxy for reflections and distances over 54 m on desktop or 33 m on touch and reduced resolution.
- Reuse the existing lane logic, collision footprint and travel distance. Rotate the wheel vertices by distance divided by tyre radius.
- Compare matched inspection and chase cameras with iteration 9 including both WebGL passes. The visible model adds 11,628 triangles to each of the three tested frames.

## Iteration 11
- Put 榕香大排檔 on the east kerb of Jade Street between Ferry Street and Kowloon Lane, keeping the existing racing surface and vehicle physics.
- Reuse the Blender light bus for a stationary red-roof variant and use the traffic batches for parked cars, keeping the moving fleet intact.
- Draw the new fictional lightboxes, neon tubes and food menus into one canvas atlas and share the existing instanced street batches for both districts.
- Add local spill to the baked light map and grade the existing night shaders without adding a full-screen render pass.
- Merge the kitchen and diners, animate steam on a single quad and draw the stall details only near the player.
- Keep pedestrians at the kerbs of the two marked crossings to preserve the race line.
- Remove the detached fascia panel, clear street furniture from occupied kerb bays and light the crossings after the first camera review.

## Iteration 12
- Embed only the 187 Han characters needed by the two sign families, with both SIL OFL 1.1 notices inside index.html.
- Measure visible ink before sizing characters, remove intersecting font outlines before tracing neon and use the display faces on the destination artwork.
- Generate a 512 × 256 linear HDR city panorama for PMREM and three 256 × 256 material sets locally.
- Bake projected building shadows and shop contact shading into the irradiance texture and reuse a single contact texture for vehicles.
- Use a physical clearcoat pass on the undamaged player body, switching to the custom paint shader for damage and low resolution.
- Rework the previous taxi and double-decker meshes in Blender and keep the original suspension, wheels driven by distance, lighting and distant proxies.
- Export the red minibus separately from the Blender light bus source and redraw both minibus atlases with the subset font.
- Use a reduced-resolution UnrealBloomPass on High and FXAA on mobile Auto, with an Eco bypass and resolution-based fallback.

## Iteration 13
- Use b2b00e2 as the baseline and keep vehicle meshes, driving rules and street layout intact.
- Retain 1024-pixel CC0 material scans and reduce the HDR panorama in linear space before RGBE encoding.
- Schedule scan requests after a rendered frame and select procedural textures for Eco, file URLs and missing assets.
- Reuse the two original surface samplers and PMREM dimensions to avoid extra per-frame draw calls.
- Enlarge Han inscriptions and add deterministic letter variation, retaining both embedded OFL fonts.

## Iteration 14
- Align the simplified nine-street Mong Kok grid to Nathan Road using relative junction offsets from OpenStreetMap contributors under ODbL.
- Run the closed race via Argyle, Tung Choi and Shantung, with fresh local timing records because the distance changed.
- Keep taxis, minibuses and double-deckers in the race area and drop the tram for a Kowloon setting.
- Recreate Sai Yeung Choi Street South during its pedestrian precinct era with bollards and a traffic exclusion zone.
- Use at most one projecting board per frontage and reserve horizontal shop signs for ground level.
- Use repeating window bays on towers and separate the race turn signs from free roam.
- Keep the previous camera, keyboard and touch inputs, font families, graphics settings and lazy CC0 scans.

## Iteration 15
- Round 1 matches the ground and wall light fields to individual emitters, retains distant buildings and uses a packed repair mask for the existing road shader.
- Round 2 recesses original shop interiors behind structural frames, defers their compressed WebP until after first render and retains local canvas shops for Eco and offline use.
- Round 3 uses a second original atlas for residential glazing, keeps the Poly Haven concrete layers and culls bracket, pipe and runoff detail near the camera.
- Round 4 uses separate silhouettes in reflections and cuts out parking bays beyond the race lane, so the moving fleet keeps its existing collision and steering model.
- Round 5 keeps articulated walkers near the camera, renders distant queues with simple silhouettes and uses depth-based optics only on the higher post tier.

## Iteration 16
- Round 6 places a mix of real and historical place names on original text-only boards, adds market stock to the deferred downloads and keeps procedural fallback art.
- Round 7 joins the six-street Mong Kok course to the v9 waterfront on a continuous 4.166 km loop with eight splits, separate best times and yielding at the double passage through Argyle.
- Round 8 uses dormant atlas cells for Nathan Road fittings, keeps boarding paths open and checks people against a spatial index of furniture.

## Iteration 17
- Round 9 gives each Argyle Street mall its own recessed entrance and metal letters using OFL font contours, with a shared optional interior sheet and no reference photo data.
- Round 10 locates the CTMA tower on the Sai Yeung Choi Street South block and turns its illuminated entrance toward the playable Nathan Road return, with the kerb following the existing radius.
- Round 11 places a curved glass tower and illuminated doors at the Shanghai Street block, returning onto Argyle so the landmark can be seen from the unchanged road grid.
- Round 12 compresses the Goldfish Street shop row into the northern Tung Choi block, with per-tank crops, physical bags, filter equipment and an offline aquarium drawing.
- Round 13 converts the south Fa Yuen block to sports retail, with unbranded sneaker illustrations and individually modelled front rows above the boxed stock.
- Round 14 gives the five period names individually painted text, the two cinemas their own lit marquees and counters, and the dairy a north Sai Yeung Choi location.
- Round 15 preserves the six locations and race physics, separates occluded frontage groups and updates only the changed static slots and occupied instance ranges.
- Use the interpolated finish split in every clock and identify the embedded physical material to the renderer after damage and restart.
- Keep the reference photographs private and publish matched WebGL views, a browser comparison page, reproducible input checks and independent game and screenshot downloads.

## Iteration 18
- Cluster layered two-sided lightboxes on Sai Yeung Choi and Tung Choi, sharing a single sign atlas across commercial blocks, the neon hangers and the Nelson Street corner.
- Use text-only business names, an original shumai illustration, baked spill and separate direction arrows for the back of each tourist sign.

## Iteration 19
- Use 1.20 × 0.327 m street faces at a 2.5 m centre height, with separate smaller-scale tourist fingers and perpendicular cross-street plates.
- Choose names and stock together by street, preserving the route, branches and independently modelled landmark entrances.
- Extend the existing shop texture to 2048 × 4096 so regular shop bays and landmark signs use the same texture binding in all quality modes.

## Iteration 20
- Bake the hand-drawn shop faces from offline canvas commands into two existing atlases so no logo files, requests or new runtime textures are needed.
- Reuse the fascia texture for the sides of the Mannings prescription cube and the four angled TamJai entrance lanterns.
- Keep both shop and blade compositions for the four supplied references, sized for the game's street bays.

## Iteration 20.5
- Retain the partial storefront artwork already drawn before the fixes-only cutoff and defer the remaining brands.
- Keep merchandise in front of the facade backing and give it depth with the surrounding metal returns, thresholds and light strips.
- Cull smaller Nathan Road branch signs in the near-detail pass and reuse the street batches for window trim.
- Draw the result before constructing any driving HUD hitboxes and make hidden mobile driving controls inert.
- Label the older comparison slider and lap records as Iteration 17 and provide current shop views and a 20.5 download.

## Iteration 21
- Use the eight supplied shop references as visual guides and bake independent canvas artwork into the existing sign atlases.
- Fit seven restaurant fascias, their projecting signs and the existing noodle and milk shop entrances with hand-drawn canvas panels.
- Reuse Fa Yuen hanging boards and the cinema marquees for the sports and theatre designs. Keep the older theatre box-office geometry.
- Cut the ground storey back on the three race avenues. Build floors, ceilings, inset entry doors, display cases, shelving, lighting and staff behind a separate reflective window layer. Distance-bin the small fittings and skip them in the road mirror.
- Check the 31 requested fascia tiles plus four retained designs when painting the atlases. Put the large arches above the rain hood, use the pink Sa Sa and yellow Café de Coral variants, and improve the bank emblems and backlit lettering.
- Share one procedurally drawn 1024px goods atlas across the 3D cabinets, products, menu panels and ATMs. Project the opposite storefront into the glazing and batch contact shade with the windows.
- Extend the rooms around street corners. Leave 4.31 m for the last shop on the avenue and trim 10 cm from each side of the shared building line. Use separate ticket halls and lift lobbies in commercial buildings.
- Size the close-range GPU instance buffers to the largest neighbourhood instead of all 580 shops. Cull fittings behind the side walls and skip untouched GPU slots. Three matched street views were pixel-identical after culling.
- Reuse the trainer mesh from the existing shoe district, combine its upper and sole into one instanced draw, and open the sixteen shop entrances behind the original Fa Yuen signs and street ledges.

## 22.1 · Nathan Road at Argyle Street

- The start line moves 154 m around the existing loop. The map, traffic, bend advice and reservation distances use the new origin. Both cars line up in the northbound carriageway. The first camera looks across the junction from the opposite kerb and returns to the taxi during the countdown.
- A curved corner with its own unwrapped wall, fascia, condenser boxes, spandrels and podium replaces two ordinary parcels. The traffic island, crossing and yellow box are world geometry and surface markings. The camera also sees this building when driving.
- The previously staged five historic entrances are retained. Compare the first rendered browser frame with the previous launch in screenshots/iteration-22. The original user photograph is not distributed.

## 22.2 · Sightlines and the pedestrian refuge

- Step down the side blocks and trim their mullions. The corner now has a taller dark neighbour, vents and a recessed wing. Vary the painted pattern and add lower soffits, platform lights and a bus queue. Widen and wear the yellow crossing with expansion joints cut through its paint.
- First portrait render at 900 × 1200 submitted 79,366 triangles in 57 calls. In 22.1 the new grid passed the eight-gate steering simulation in 144.86 seconds, with no contact event or discontinuity. The original 4,166.37 m route remains closed.

## 22.3 · The far pavement

- Recess the podium behind the bank fascia. Street-level units have counters, teller machines, lights, a news kiosk and openings in the cantilever. Model the green station entrance and its pylon, red pedestrian indicator, downlights and the railing between gaps.
- Apply atmospheric lift to the local sky and raise the recessed rooftop. Make the start prompt a desktop pointer target as well as retaining W and mobile controls. Portrait Auto submitted 82,726 triangles in 57 calls. Poster art, people and the east side are still simplified.

## 22.4 · Address-based shop and sign register

- Retire cyclic allocation across the two pavements, junction returns, overhead blades, arcade walls and shoe shops. Names recur only on different streets, with a minimum observed separation of 158.11 m. Preserve the old handmade fascia designs and use a shared baked lettering atlas for the new addresses. The mix is artistic, not a tenancy survey.
- Remove the six redundant branch signs over Nathan Road and an older pasted window behind the western return at Argyle Centre. Check both the fascia and the room assignment. The fitted room count is 605. Inspect the pre-culling scene inventory with tools/streets22.
- The original 21.9 layout had 333 conflicting brand/segment pairs. The updated build has 0 across 63 sections and 1,176 locations. The 69 Men Wah installations become one shop on Sai Yeung Choi Street South. Doubled faces, landmark components and wayfinding have explicit counting rules in the tool notes.

## Archived 22.4 captures

The last 22.4 HTML is in downloads/Harbour-Rush-22.4-index.zip and bundled with its assets in downloads/Harbour-Rush-22.4.zip. The Pages response matched commit b5a97ef and SHA-256 0979e259c36cbc7919b22db0d4533e8eeb55ab23969575ed256bfcd0ed56cbe0 for all three capture sizes. In screenshots/iteration-22, exact-opening.png, opening-wide.png and opening-mobile.png are browser captures. The left panel in side-by-side.png is a drawing of the visible reference composition. The reference JPG was unavailable in the workspace. before-after.png shows the two actual game openings.

### 23.1 · 旺角飛車

The menu orbits the rendered red taxi while the simulation waits at the original grid. Both title controls share the existing race and free-roam transitions. The first three seconds of the race still include the street-level view of the curved corner. The title lettering uses original vector paths. Portrait controls now fit the usable width. Run `node tests/menu-23.cjs` with Chromium and playwright-core for desktop and emulated phone checks, including steering while accelerating.

### 23.2 · Depth along Argyle Street

Replaced the slab at the end of each shopping street with staggered residential and office volumes, stair enclosures, set-back crowns, tanks and aerials. A four-panel original generated wall atlas (417,054 bytes of WebP embedded in the HTML) supplies five rows of windows, grime and exterior services. A shader distributes them across the existing instance batches. The road extension beyond each existing barrier is decorative. Nothing moves the barriers or changes the route. Adjusted the portrait title camera after a narrow phone test showed the start button over the front wheel.

The old and new chase captures at x=44 use the same simulation state. The 944 × 590 desktop check changed from 136,035 to 141,795 submitted triangles, with 80 draw calls both times. These figures include the road mirror, main view and post-processing. The high street still needs more relief on the cross-street elevations.

### 23.3 · Upper storeys and mechanical plant

Added physical window hoods, brick balcony side walls, pipe drops, AC brackets and casings to the cross-street elevations. New short-distance details are culled with the street furniture. Railings, condenser fans, rack grilles and lease boards use a small procedurally drawn atlas. The Argyle Centre return has a horizontal office window band and outside plant above the mosaic. Rooftop parapets, aerials, ladders, mechanical cabinets and cylindrical water tanks break the skyline. The Western Argyle view also has a staggered background.

The sign audit now distinguishes the window and hardware materials from the lettering register, and keeps both hotel and bank anchors on v23. It recorded 1,176 sites, no conflicting street segments, one Men Wah and 605 matched fitted rooms. The rendering counters include reflection and post-processing. The upper-storey material still repeats and some of the distant pink walls take too much light.

### 23.4 · Nathan Road crossing

Use separate paint masks for the refuge and the outside crossing approaches. Integrate the width of each stripe, diagonal and construction joint over the projected pixel. The old thin diagonals shimmered and broke into dots. The racing arrows appear as the countdown camera reaches chase height. The opening intersection now has a smaller island, a raised bus shelter, clearer station signage, a second row of corner tiles and an extended skyline behind the old building.

For repeatability, the reference view uses the real first countdown camera (10.42, 1.63, −171.90), FOV 74.02°, with just the interface hidden. The title screen uses a separate live orbit so the taxi can be seen. The comparison guide derives from visual landmarks in the inline photo. The original JPEG was unavailable as a file.

### 24.1 · Exit E and the north wing

Remove the generic station at the northwest corner. A single entrance now owns its overhead fascia, white ceiling panels, stainless rails, wayfinding panels, map, steps and green cladding. The final stairwell recedes to an illustrated end panel. The interior is scenery. The projecting north wing wraps a strip of eleven storeys around the old blank corner with windows, metal sills, condenser brackets, external downpipes and the mezzanine directory. These details share the existing two corner batches. The release includes a front, side and oblique check of the exit, as well as the previous corner.

### 24.2 · Victoria Harbour at Christmas

Replace the low waterfront box strip with four banks of glazed podiums and setback towers. An original 4 × 3 atlas contains wire-light trees, leaping reindeer, snowflakes, stars, ornaments and bells. Bake it with `node tools/paint-harbour24.cjs` in a temporary directory using Playwright Core and Chromium. Each face carries its window grid and illumination together. A single combined mesh renders in the main and reflected cameras, independent of the short-range road reflection cut-off. The bridge pylon lights and the strands on the outer stays use the same batch. The water samples the mirror again with a shorter displacement for rippled highlights. No real-time point lights were added.

The quay is stylised. Its repeating decorative motifs and simulated window interiors are designed for reading from a moving car. This version keeps the same course, barriers and checkpoints. The close-up cameras are separate from the normal chase captures.

### 24.3 · Crossing and shopping crowds

Small groups leave gaps beside the refuge and along the bank. People move in both directions behind them. The same four close rigs plus a simplified distant rig share the wardrobe shader. Separate values govern clothes, gait, pace and proportions. Soft turns replace direction snaps. Phone, umbrella, scarf, coat, jacket, striped shirt, handbag and shopping bag variations have explicit attachment points. The opening street now has several different standing and conversation poses.

These remain lightweight crowd characters with a limited vocabulary of faces and hairstyles. They follow short pavement paths and do not plan routes through a moving crowd. The finite-state check in `tests/census24.cjs` covers the crossing, station neighbourhood, retail streets and empty bridge.

### 24.4 · Christmas on the high street

Wreaths hang on the recessed door leaves. The strings follow the soffits below the illuminated names. The little trees sit on individual shop fittings and have three tapered tiers, a planter, ornaments and a star. A seeded 768 × 512 canvas shared by all shops contains the evergreen sprigs, lights, ribbon and star. The lights use no per-bulb meshes or point lights. The same glass batch draws warm threshold pools. All additions obey the existing room distance and sightline checks.

The shop lighting is an approximation. Tint and intensity are fixed by shop type. Pedestrians don't cast moving shadows across these pools. A close profile can reveal that a wreath is a thin cutout. The trees and baubles have physical depth.
